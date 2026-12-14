// Lecteur commun (MAD-009) : une seule façon de faire entendre l'arabe, partout (simple, lent, ×3, dictée, dialogue).
// Source : le fichier intégré (app/sons, modèle sonore) d'abord, sinon la voix arabe de l'appareil.
// Chaque lecture a son propre état : en-cours, finie (preuve qu'un son a été émis jusqu'au bout), interrompue, echec.
// Une lecture remplacée par une autre est interrompue ; ses événements tardifs sont ignorés (F1).

// Clé d'un texte : signes gardés (حَ ≠ حِ), ponctuation et espaces multiples retirés.
export const cle = (t) => String(t || '').normalize('NFC').replace(/[؟?.!،,:;«»"“”]/g, '').replace(/\s+/g, ' ').trim();

// creerAudio(url) → élément audio ; synthese = window.speechSynthesis ; Utterance = SpeechSynthesisUtterance ;
// voix() → voix arabe choisie (ou null) ; vitesseVoix() → débit de la voix de l'appareil (0,8 par défaut).
export function creerLecteur({ creerAudio, synthese = null, Utterance = null, voix = () => null, vitesseVoix = () => 0.8, delai = 5000, pause = 600 } = {}) {
  const fichiers = new Map(); // clé → { fichier, statut, source }
  let courante = null;
  // Départs en attente (pause entre deux répliques, lecture automatique d'un écran) : annulés par tout arrêt ou nouveau son (contre-audit MAD-009, C).
  const differes = new Set();
  const plusTard = (f, ms) => { const t = setTimeout(() => { differes.delete(t); f(); }, ms); differes.add(t); };

  const fichierDe = (t) => fichiers.get(cle(t)) || null;
  const disponible = (t) => !!fichierDe(t) || !!voix();
  const charger = (catalogue) => { fichiers.clear(); for (const s of Object.values(catalogue?.sons || {})) if (s?.ar && s.fichier) fichiers.set(cle(s.ar), s); };

  function arreter() {
    differes.forEach(clearTimeout); differes.clear();
    const c = courante; courante = null;
    if (c && ['attente', 'en-cours'].includes(c.etat)) { c.etat = 'interrompue'; c.couper(); c.o.onInterrompu?.(); }
    try { synthese?.cancel(); } catch { /* */ }
  }

  // o : { vitesse (1 = normal, 0,75 = lent), repetitions, voixSeule, onDebut, onFin, onEchec(raison), onInterrompu }
  // raisons d'échec : 'absent' (ni fichier ni voix), 'muet' (rien n'a démarré à temps), 'erreur' (moteur), 'illisible' (fichier)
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
    const f = o.voixSeule ? null : fichierDe(texte);

    function parVoix(raisonFichier) {
      if (!voix() || !synthese || !Utterance) return finir('echec', raisonFichier || 'absent');
      l.source = 'voix';
      const u = new Utterance(texte), v = voix();
      u.voice = v; u.lang = v.lang; u.rate = (vitesseVoix() || 0.8) * (o.vitesse || 1);
      let parti = false;
      const veille = setTimeout(() => { if (!parti) finir('echec', 'muet'); }, delai);
      l.couper = () => { clearTimeout(veille); try { synthese.cancel(); } catch { /* */ } };
      u.onstart = () => { if (courante !== l) return; parti = true; clearTimeout(veille); debut(); };
      u.onend = () => { if (courante !== l || !parti) return; parti = false; fini(); };
      u.onerror = (e) => { if (courante !== l) return; clearTimeout(veille); if (!['interrupted', 'canceled'].includes(e?.error)) finir('echec', 'erreur'); };
      try { synthese.speak(u); } catch { finir('echec', 'erreur'); }
    }
    function parFichier() {
      l.source = 'fichier';
      const a = creerAudio(f.fichier);
      a.preservesPitch = true; a.playbackRate = o.vitesse || 1;
      let parti = false;
      // Fichier illisible, absent ou bloqué : avant toute lecture, on passe à la voix ; pendant la lecture, c'est un échec.
      const echoue = () => { if (courante !== l) return; clearTimeout(veille); a.onerror = a.onplaying = a.onended = null; try { a.pause(); } catch { /* */ }
        if (parti) finir('echec', 'illisible'); else parVoix('illisible'); };
      const veille = setTimeout(echoue, delai);
      l.couper = () => { clearTimeout(veille); try { a.pause(); } catch { /* */ } };
      a.onplaying = () => { if (courante !== l) return; parti = true; clearTimeout(veille); debut(); };
      a.onended = () => { if (courante !== l || !parti) return; parti = false; fini(); };
      a.onerror = echoue;
      try { const p = a.play(); p?.catch?.((e) => { if (e?.name !== 'AbortError') echoue(); }); } catch { echoue(); }
    }
    const lancer = () => (f && l.source !== 'voix' ? parFichier() : parVoix());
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
