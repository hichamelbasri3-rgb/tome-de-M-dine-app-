// Lecteur commun (MAD-009, MAD-011) : une seule façon de faire entendre l'arabe, partout (simple, lent, ×3, dictée, dialogue).
// Source unique : le fichier intégré (app/sons, une seule voix préproduite, en cache hors ligne). Jamais la voix de l'appareil,
// même en secours (MAD-011) : un texte sans fichier est indisponible, et une panne est dite telle quelle.
// Chaque lecture a son propre état : en-cours, finie (preuve qu'un son a été émis jusqu'au bout), interrompue, echec.
// Une lecture remplacée par une autre est interrompue ; ses événements tardifs sont ignorés (F1).

// Clé d'un texte : signes gardés (حَ ≠ حِ), ponctuation, marque ✎, chiffres arabes et espaces multiples retirés (même clé que scripts/sons.py).
export const cle = (t) => String(t || '').normalize('NFC').replace(/[؟?.!،,:;«»"“”✎٠-٩]/g, '').replace(/\s+/g, ' ').trim();

// creerAudio(url) → élément audio ; vitesse() → facteur de lecture choisi dans les réglages (1 par défaut).
export function creerLecteur({ creerAudio, vitesse = () => 1, delai = 5000, pause = 600 } = {}) {
  const fichiers = new Map(); // clé → { fichier, statut, source }
  let courante = null;
  // Départs en attente (pause entre deux répliques, lecture automatique d'un écran) : annulés par tout arrêt ou nouveau son (contre-audit MAD-009, C).
  const differes = new Set();
  const plusTard = (f, ms) => { const t = setTimeout(() => { differes.delete(t); f(); }, ms); differes.add(t); };

  const fichierDe = (t) => fichiers.get(cle(t)) || null;
  const disponible = (t) => !!fichierDe(t);
  const charger = (catalogue) => { fichiers.clear(); for (const s of Object.values(catalogue?.sons || {})) if (s?.ar && s.fichier) fichiers.set(cle(s.ar), s); };

  function arreter() {
    differes.forEach(clearTimeout); differes.clear();
    const c = courante; courante = null;
    if (c && ['attente', 'en-cours'].includes(c.etat)) { c.etat = 'interrompue'; c.couper(); c.o.onInterrompu?.(); }
  }

  // o : { vitesse (1 = normal, 0,75 = lent), repetitions, onDebut, onFin, onEchec(raison), onInterrompu }
  // raisons d'échec : 'absent' (pas de fichier pour ce texte), 'illisible' (fichier manquant, bloqué ou illisible, ou rien à temps)
  function jouer(texte, o = {}) {
    arreter();
    const l = { texte, o, etat: 'attente', source: null, couper: () => {}, tour: 0 };
    courante = l;
    const vivante = () => courante === l && (l.etat === 'attente' || l.etat === 'en-cours');
    const finir = (etat, raison) => { if (!vivante()) return; l.etat = etat; l.couper(); courante = null;
      if (etat === 'finie') o.onFin?.(l); else o.onEchec?.(raison, l); };
    const debut = () => { if (!vivante()) return; if (l.etat === 'attente') { l.etat = 'en-cours'; o.onDebut?.(l); } };
    const fini = () => { if (!vivante() || l.etat !== 'en-cours') return; // une fin sans début ne prouve rien
      if (++l.tour < (o.repetitions || 1)) { const t = setTimeout(() => vivante() && lancer(), pause); l.couper = () => clearTimeout(t); return; }
      finir('finie'); };
    const f = fichierDe(texte);

    function lancer() {
      if (!f) return finir('echec', 'absent');
      l.source = 'fichier';
      const a = creerAudio(f.fichier);
      a.preservesPitch = true; a.playbackRate = (vitesse() || 1) * (o.vitesse || 1); // lent : même timbre, même hauteur
      // Fichier illisible, absent, bloqué ou muet au-delà du délai : échec dit tel quel (aucun repli sur une autre voix).
      const echoue = () => { if (courante !== l) return; clearTimeout(veille); a.onerror = a.onplaying = a.onended = null; try { a.pause(); } catch { /* */ }
        finir('echec', 'illisible'); };
      const veille = setTimeout(echoue, delai);
      l.couper = () => { clearTimeout(veille); try { a.pause(); } catch { /* */ } };
      a.onplaying = () => { if (courante !== l) return; clearTimeout(veille); debut(); };
      a.onended = () => { if (courante !== l) return; fini(); };
      a.onerror = echoue;
      try { const p = a.play(); p?.catch?.((e) => { if (e?.name !== 'AbortError') echoue(); }); } catch { echoue(); }
    }
    lancer();
    return l;
  }

  // Suite de textes (dialogue) : chacun après la fin du précédent ; onLigne(i) au début de chacun.
  function suite(textes, o = {}) {
    let i = 0, l = null;
    const un = () => {
      if (i >= textes.length) return o.onFin?.();
      const k = i;
      l = jouer(textes[k], { vitesse: o.vitesse, onDebut: () => o.onLigne?.(k), onFin: () => { i++; plusTard(un, 300); }, onEchec: (r) => o.onEchec?.(r, k), onInterrompu: o.onInterrompu });
    };
    un();
    return { arreter: () => { i = textes.length; arreter(); } };
  }

  return { charger, jouer, suite, arreter, plusTard, disponible, fichierDe, nombre: () => fichiers.size, courante: () => courante };
}
