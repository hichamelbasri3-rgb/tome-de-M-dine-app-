# Suite du cahier : A-003 à A-015, une difficulté par vérification, compétences séparées (lettres vues, écoute, signe, nombres).
# Rejouable. Lancer : python3 -I work/cahier/lot7_alphabet.py
# À RELIRE par un arabophone : les consignes de prononciation ajoutées ou changées (A-006 ر, A-009 ض/ظ, A-010 غ).
import json, re

def lire(sid):
    s = json.load(open(f'app/content/fr/seances/{sid}.json', encoding='utf-8'))
    s['contenu'] = [b for b in s['contenu'] if not str(b.get('id', '')).startswith(sid + '.v')]  # rejouable : vérifications refaites
    return s
def ecrire(sid, s):
    with open(f'app/content/fr/seances/{sid}.json', 'w', encoding='utf-8') as f:
        json.dump(s, f, ensure_ascii=False, indent=2); f.write('\n')
def trouve(s, cle):
    """Index du premier bloc dont ar, fr ou nom commence par cle."""
    return next(k for k, b in enumerate(s['contenu']) if any(str(b.get(c, '')).startswith(cle) for c in ('ar', 'fr', 'nom', 'consigne')))
def apres(s, cle, bloc):
    if any(b.get('id') == bloc.get('id') and bloc.get('id') for b in s['contenu']) or bloc in s['contenu']: return
    s['contenu'].insert(trouve(s, cle) + 1, bloc)
def texte(s, cle, nouveau):
    try: s['contenu'][trouve(s, cle)]['fr'] = nouveau
    except StopIteration: pass  # déjà réécrit
def v(sid, n, comp, **k): return {'t': 'verif', 'id': f'{sid}.v{n}', 'comp': f"{sid.replace('-', '')}.{comp}", **k}
def groupe(s, forme, consigne, items):
    if any(e['consigne'] == consigne for e in s['exercices']): return
    g = len(s['exercices'])
    s['exercices'].append({'forme': forme, 'consigne': consigne, 'items': [{'id': f"{s['id']}.e{g}.{k}", **it} for k, it in enumerate(items, 1)]})

SIGNE = {  # le signe ou la notion propre à chaque séance (troisième compétence)
    'A-003': 'Le soukoun', 'A-004': 'Le tanwine', 'A-005': 'La chadda', 'A-011': 'L’article الْ et la perte du tanwine',
    'A-012': 'Lettres lunaires et solaires', 'A-013': 'Le son ā final : ا ou ى', 'A-014': 'La hamza',
    'A-015': 'و et ي consonnes, ay et aw, ة',
}
NOMBRES = {'A-003', 'A-007'}
MOTS_SIGNE = re.compile(r'soukoun|tanwine|chadda|article|lām|lunaire|solaire|maqṣūra|hamza|marbūṭa|ـٌ|ـٍ|ـً|ـْ|doublé|diphtongue|la fin de|alif final|consonne|l\'alif|الْ')

def competences(s):
    sid, c = s['id'], s['id'].replace('-', '')
    s['competence'] = f'{c}.lettres'
    s['competences'] = {f'{c}.lettres': 'Reconnaître les lettres de la séance à leur forme', f'{c}.ecoute': 'Distinguer les lettres à l’oreille'}
    if sid in SIGNE: s['competences'][f'{c}.signe'] = SIGNE[sid]
    if sid in NOMBRES: s['competences'][f'{c}.nombres'] = 'Les nombres (à part : un oubli ne change pas le résultat de lecture)'
    nombres = {m['ar'] for m in s['mots'] if m.get('cat') == 'nombre' or m['ar'] in ('وَاحِدٌ', 'اثْنَانِ', 'ثَلَاثَةٌ', 'أَرْبَعَةٌ', 'خَمْسَةٌ', 'سِتَّةٌ', 'سَبْعَةٌ', 'ثَمَانِيَةٌ', 'تِسْعَةٌ', 'عَشَرَةٌ')}
    items = [*[dict(it, _f=e['forme']) for e in s['exercices'] for it in e['items']], *s['quiz'], *[b for b in s['contenu'] if b.get('t') == 'verif']]
    reel = {it['id']: it for it in [*[it for e in s['exercices'] for it in e['items']], *s['quiz'], *[b for b in s['contenu'] if b.get('t') == 'verif']]}
    for it in items:
        if str(it.get('comp', '')).startswith(c + '.'): continue
        forme = it.get('forme') or it.get('_f')
        txt = ' '.join(str(it.get(k, '')) for k in ('consigne', 'corrige'))
        vus = {it.get('mot'), it.get('ar'), it.get('audio'), *(it.get('choix') or []), *[p[0] for p in it.get('paires', [])]}
        if sid in NOMBRES and (vus & nombres or re.search(r'nombre|chiffre', txt)): comp = 'nombres'
        elif sid in SIGNE and MOTS_SIGNE.search(txt): comp = 'signe'
        elif forme == 'ecoute' or it.get('audio'): comp = 'ecoute'
        else: comp = 'lettres'
        reel[it['id']]['comp'] = f'{c}.{comp}'

# ---------- A-003 ----------
s = lire('A-003')
s['contenu'][trouve(s, 'بَيْتٌ')]['fr'] = "« une maison » (ب au début, ت à la fin). Écoutez d'abord : on dit « bay-tun ». Le ي se lit y, collé au a ; vous verrez pourquoi plus bas."
apres(s, 'ثَوْبٌ', v('A-003', 1, 'lettres', forme='qcm', consigne='Vérifiez : dans كِتَابٌ, quelle lettre à points est au milieu ?', ar='كِتَابٌ',
      choix=['ت', 'ث', 'ب'], rep=0, corrige='ت : deux points dessus. ث en a trois, ب un seul, dessous. Dans كِتَابٌ, ب est à la fin.'))
apres(s, 'مَكْتَبٌ', v('A-003', 2, 'signe', forme='qcm', consigne='Vérifiez : dans مَكْتَبٌ, quelle lettre se prononce sans voyelle ?', ar='مَكْتَبٌ',
      choix=['ك', 'م', 'ت'], rep=0, corrige='Le petit rond (soukoun) est sur ك : mak-ta-bun.'))
apres(s, 'أَرْبَعَةٌ، خَمْسَةٌ، سِتَّةٌ', v('A-003', 3, 'nombres', forme='qcm', consigne='Vérifiez : que veut dire ثَلَاثَةٌ ?', choix=['trois (٣)', 'six (٦)', 'deux (٢)'], rep=0,
      corrige='ثَلَاثَةٌ = trois (٣).', mot='ثَلَاثَةٌ'))
competences(s); ecrire('A-003', s)

# ---------- A-004 ----------
s = lire('A-004')
apres(s, "khā'", {'t': 'exemple', 'ar': 'جَ حَ خَ', 'fr': 'ja, ḥa, kha : la même voyelle a ; seul le point change (dedans, aucun, dessus).'})
apres(s, 'جَ حَ خَ', v('A-004', 1, 'lettres', forme='qcm', consigne='Vérifiez : laquelle se lit « kha » ?', choix=['خَ', 'حَ', 'جَ'], rep=0,
      corrige='خَ : le point est au-dessus. جَ a son point à l’intérieur de la courbe ; حَ n’en a pas.'))
apres(s, 'شُكْرًا', v('A-004', 2, 'signe', forme='qcm', consigne='Vérifiez : comment se lit la fin de خُبْزٌ ?', ar='خُبْزٌ', choix=['-un', '-in', '-an'], rep=0,
      corrige='ـٌ (la damma doublée) se lit -un : khubzun.'))
POINTS = {'ج': 'ج : un point à l’intérieur de la courbe.', 'ح': 'ح : aucun point.', 'خ': 'خ : un point au-dessus de la courbe.'}
for it in [*s['quiz'][:2], *s['exercices'][0]['items'][:3]]:
    bonne = it['choix'][it['rep']]
    it['corrige'] = POINTS[bonne] + ' Ne confondez pas : ' + ' ; '.join(POINTS[x] for x in it['choix'] if x != bonne)
competences(s); ecrire('A-004', s)

# ---------- A-005 ----------
s = lire('A-005')
apres(s, 'أُذُنٌ', v('A-005', 1, 'lettres', forme='qcm', consigne='Vérifiez : د s’attache-t-il à la lettre qui le suit ?', choix=['non, jamais', 'oui, toujours', 'seulement au début du mot'], rep=0,
      corrige='د et ذ, comme ا, ne s’attachent jamais à la lettre suivante. Cela ne change rien à la durée du son.'))
apres(s, 'مَدْرَسَةٌ', v('A-005', 2, 'signe', forme='qcm', consigne='Vérifiez : dans سُكَّرٌ, quelle lettre se prononce deux fois ?', ar='سُكَّرٌ', choix=['ك', 'س', 'ر'], rep=0,
      corrige='La chadda est sur ك : suk-ka-run.'))
groupe(s, 'libre', 'Écrivez le mot avec tous ses signes, chadda comprise : touchez les signes sous le champ si votre clavier ne les a pas.',
       [{'audio': 'سُكَّرٌ', 'fr': 'indice : du sucre', 'modele': 'سُكَّرٌ', 'mode': 'vocalisation', 'comp': 'A005.signe'}])
competences(s); ecrire('A-005', s)

# ---------- A-006 ----------
s = lire('A-006')
r = s['contenu'][trouve(s, "rā'")]
r['fr'] = 'r roulé : la pointe de la langue frappe vite, juste derrière les dents du haut (comme en espagnol ou en italien) ; pas de point'
apres(s, 'مَنْزِلٌ', v('A-006', 1, 'lettres', forme='qcm', consigne='Vérifiez à l’œil : quelle est la première lettre de ce mot ?', ar='زَهْرَةٌ', choix=['ز', 'ر', 'ذ'], rep=0,
      corrige='ز : un point dessus, et il descend sous la ligne. ر n’a pas de point ; ذ a un point mais reste posé sur la ligne.'))
apres(s, 'زَمِيلٌ — تِلْمِيذٌ', v('A-006', 2, 'ecoute', forme='ecoute', consigne='Vérifiez à l’oreille : quelle lettre entendez-vous à la fin ?', audio='تِلْمِيذٌ', choix=['ذ', 'ز'], rep=0,
      corrige='تِلْمِيذٌ (tilmīdhun) : la langue entre les dents, donc ذ.'))
competences(s); ecrire('A-006', s)

# ---------- A-007 ----------
s = lire('A-007')
apres(s, 'الشَّمْسُ', v('A-007', 1, 'lettres', forme='qcm', consigne='Vérifiez : quelle est la première lettre de ce mot ?', ar='شَجَرَةٌ', choix=['ش', 'س', 'ث'], rep=0,
      corrige='ش : trois dents et trois points dessus. س a les mêmes dents sans point ; ث a trois points mais un corps plat.'))
apres(s, 'س est un s ordinaire', v('A-007', 2, 'ecoute', forme='ecoute', consigne='Vérifiez à l’oreille : s ordinaire ou th ?', audio='دَرْسٌ', choix=['س', 'ث'], rep=0,
      corrige='دَرْسٌ (darsun) : un s ordinaire, donc س.'))
apres(s, 'تِسْعَةٌ، عَشَرَةٌ', v('A-007', 3, 'nombres', forme='qcm', consigne='Vérifiez : que veut dire تِسْعَةٌ ?', choix=['neuf (٩)', 'sept (٧)', 'dix (١٠)'], rep=0,
      corrige='تِسْعَةٌ = neuf (٩).', mot='تِسْعَةٌ'))
competences(s); ecrire('A-007', s)

# ---------- A-008 : deux essais à l'oreille sans image, puis une lecture comparée au modèle ----------
s = lire('A-008')
apres(s, 'س / ص', v('A-008', 1, 'ecoute', forme='ecoute', consigne='Vérifiez à l’oreille : s léger ou s épais ?', audio='صَدِيقٌ', choix=['ص', 'س'], rep=0,
      corrige='صَدِيقٌ (ṣadīqun) : un s épais, donc ص. Réécoutez seulement cette paire si vous hésitez.'))
apres(s, 'Vérifiez à l’oreille : s léger', v('A-008', 2, 'ecoute', forme='ecoute', consigne='Vérifiez à l’oreille : d léger ou d épais ?', audio='مَرِيضٌ', choix=['ض', 'د'], rep=0,
      corrige='مَرِيضٌ (marīḍun) : un d épais, donc ض.'))
groupe(s, 'oral', 'Lisez à voix haute, enregistrez-vous, puis comparez avec le modèle.',
       [{'fr': 'Lisez la paire : « la classe » — « le mérite ».', 'modele': 'الْفَصْلُ — الْفَضْلُ', 'comp': 'A008.ecoute'}])
competences(s); ecrire('A-008', s)

# ---------- A-009 ----------
s = lire('A-009')
texte(s, 'ت / ط', "D'abord ت / ط : un t léger contre un t épais. Puis ذ / ظ : un dh léger contre un dh épais, la langue entre les dents dans les deux cas. "
      "Ensuite seulement, ض / ظ : deux sons épais ; ض est un d (langue derrière les dents), ظ un dh (langue entre les dents).")
apres(s, "D'abord", v('A-009', 1, 'ecoute', forme='ecoute', consigne='Vérifiez à l’oreille, première paire : t léger ou t épais ?', audio='طَبِيبٌ', choix=['ط', 'ت'], rep=0,
      corrige='طَبِيبٌ (ṭabībun) : un t épais, donc ط. Réécoutez seulement la paire ت / ط.'))
apres(s, 'Vérifiez à l’oreille, première', v('A-009', 2, 'ecoute', forme='ecoute', consigne='Vérifiez à l’oreille, deuxième paire : dh léger ou dh épais ?', audio='نَظِيفٌ', choix=['ظ', 'ذ'], rep=0,
      corrige='نَظِيفٌ (naẓīfun) : un dh épais, donc ظ. Réécoutez seulement la paire ذ / ظ.'))
competences(s); ecrire('A-009', s)

# ---------- A-010 ----------
s = lire('A-010')
s['contenu'][trouve(s, 'ghayn')]['fr'] = 'son raclé et sonore au fond de la gorge ; proche du r grasseyé de beaucoup de Français (« Paris »), mais ce n’est qu’une approximation, qui varie selon les personnes ; un point dessus'
texte(s, 'خ (kh)', 'خ (kh) est un raclement sourd, soufflé. غ (gh) est le même geste avec la voix ; le r grasseyé français en donne une idée, sans être exactement le même son.')
apres(s, 'صَغِيرٌ', v('A-010', 1, 'lettres', forme='qcm', consigne='Vérifiez : quelle lettre est au milieu de ce mot ? (forme du milieu, fermée en boucle)', ar='سَاعَةٌ', choix=['ع', 'غ', 'ف'], rep=0,
      corrige='ع au milieu : une boucle fermée, sans point. غ a un point dessus ; ف est rond, avec un point, et ne descend pas.'))
apres(s, 'خَالٌ — غَالٍ', v('A-010', 2, 'ecoute', forme='ecoute', consigne='Vérifiez à l’oreille, à part : gh sonore ou kh soufflé ?', audio='غُرْفَةٌ', choix=['غ', 'خ'], rep=0,
      corrige='غُرْفَةٌ (ghurfatun) : son raclé avec la voix, donc غ.'))
competences(s); ecrire('A-010', s)

# ---------- A-011 ----------
s = lire('A-011')
texte(s, 'Pour dire « le »', 'Pour dire « le » ou « la », on colle الْ devant le nom. Le nom perd alors son tanwine : il ne garde qu’une seule voyelle finale. '
      'Dans les exemples ici, le nom est seul ou sujet : il finit par -u. Ailleurs dans la phrase, cette voyelle peut changer : ce sera vu plus tard.')
apres(s, 'فَقِيرٌ', v('A-011', 1, 'lettres', forme='qcm', consigne='Vérifiez : quelle est la deuxième lettre de ce mot ?', ar='فَقِيرٌ', choix=['ق', 'ف', 'ك'], rep=0,
      corrige='ق : deux points dessus. ف n’en a qu’un.'))
apres(s, 'L\'article n\'est jamais', v('A-011', 2, 'signe', forme='qcm', consigne='Vérifiez : « une chemise » se dit قَمِيصٌ. Comment dit-on « la chemise » ?',
      choix=['الْقَمِيصُ', 'الْقَمِيصٌ', 'قَمِيصُ'], rep=0, corrige='On ajoute الْ et le tanwine disparaît : قَمِيصٌ → الْقَمِيصُ.', mot='قَمِيصٌ'))
competences(s); ecrire('A-011', s)

# ---------- A-012 : deux exemples de chaque sorte d'abord, la liste complète en référence ----------
s = lire('A-012')
LUN, SOL = 'ء ب ج ح خ ع غ ف ق ك م ه و ي', 'ت ث د ذ ر ز س ش ص ض ط ظ ل ن'
texte(s, 'Devant 14 lettres', 'Devant certaines lettres, dites « lunaires », le lām de l’article se prononce : il porte un soukoun.')
texte(s, 'Devant les 14 autres', 'Devant les autres, dites « solaires », le lām s’efface : on ne le prononce pas, et la lettre suivante est doublée (chadda).')
apres(s, 'Astuce', {'t': 'texte', 'fr': f'Pour référence (inutile de l’apprendre par cœur) : lettres lunaires : {LUN}. Lettres solaires : {SOL}.'})
apres(s, 'الْقَمَرُ، الْكِتَابُ', v('A-012', 1, 'signe', forme='qcm', consigne='Vérifiez avec un mot nouveau : comment se lit الْبَابُ ?', ar='الْبَابُ', choix=['al-bābu', 'ab-bābu', 'a-bābu'], rep=0,
      corrige='ب est lunaire : le lām se prononce, al-bābu.'))
apres(s, 'Astuce', v('A-012', 2, 'signe', forme='qcm', consigne='Vérifiez avec un mot nouveau : comment se lit النَّجْمُ ?', ar='النَّجْمُ', choix=['an-najmu', 'al-najmu', 'a-najmu'], rep=0,
      corrige='ن est solaire (chadda après l’article) : le lām est muet, an-najmu.'))
competences(s); ecrire('A-012', s)

# ---------- A-013 ----------
s = lire('A-013')
apres(s, 'نَعَمْ', v('A-013', 1, 'lettres', forme='qcm', consigne='Vérifiez : quelle est la dernière lettre de ce mot ?', ar='نَجْمٌ', choix=['م', 'ن', 'ب'], rep=0,
      corrige='م : une petite boucle avec une queue qui descend. ن a un corps arrondi et un point dessus.'))
apres(s, 'عَلَى، مَتَى', v('A-013', 2, 'signe', forme='qcm', consigne='Vérifiez : avec quelle lettre s’écrit la fin de عَلَى « sur » ?', choix=['ى', 'ا', 'ي'], rep=0,
      corrige='عَلَى finit par ى (alif maqṣūra) : la forme du yā’, sans ses deux points. ي, avec deux points, serait une autre lettre.'))
groupe(s, 'libre', 'Dictée : écoutez, puis écrivez au clavier. La dernière lettre compte : ى et ي ne sont pas la même.',
       [{'audio': 'عَلَى', 'fr': 'indice : « sur »', 'modele': 'عَلَى', 'comp': 'A013.signe'}])
competences(s); ecrire('A-013', s)

# ---------- A-014 ----------
s = lire('A-014')
apres(s, 'وَجْهٌ', v('A-014', 1, 'ecoute', forme='ecoute', consigne='Vérifiez à l’oreille, avant la hamza : h léger ou h fort ?', audio='قَهْوَةٌ', choix=['ه', 'ح'], rep=0,
      corrige='قَهْوَةٌ (qahwatun) : un souffle léger, donc ه.'))
apres(s, 'مَاءٌ', v('A-014', 2, 'signe', forme='qcm', consigne='Vérifiez : dans مُؤَذِّنٌ, sur quoi la hamza est-elle posée ?', ar='مُؤَذِّنٌ', choix=['sur le wāw', 'sur l’alif', 'seule, sur la ligne'], rep=0,
      corrige='ؤ : la hamza est posée sur le wāw.'))
apres(s, 'ابْنٌ', v('A-014', 3, 'signe', forme='qcm', consigne='Vérifiez : l’alif du début de اسْمٌ porte-t-il une hamza ?', ar='اسْمٌ', choix=['non : c’est une hamza de liaison', 'oui, au-dessus', 'oui, au-dessous'], rep=0,
      corrige='اسْمٌ commence par une hamza de liaison : un alif sans hamza écrite, prononcé i en début de phrase seulement.'))
groupe(s, 'libre', 'Dictée : écoutez, puis écrivez au clavier, avec la hamza sur son support.',
       [{'audio': 'أَخٌ', 'fr': 'indice : un frère', 'modele': 'أَخٌ', 'comp': 'A014.signe'}])
competences(s); ecrire('A-014', s)

# ---------- A-015 : bilan réel au lieu d'une conclusion automatique ----------
s = lire('A-015')
texte(s, 'Bravo', 'Vous avez vu toutes les lettres. Le quiz qui suit fait le bilan : il dit ce qui est acquis et ce qui reste à revoir, sans rien bloquer. '
      'La semaine prochaine commence le Tome 1 : « Ceci » ( هَٰذَا ).')
apres(s, 'بَيْتٌ', v('A-015', 1, 'signe', forme='qcm', consigne='Vérifiez : comment se lit يَوْمٌ ?', ar='يَوْمٌ', choix=['yawmun', 'yūmun', 'yamun'], rep=0,
      corrige='و avec soukoun après une fatha : la diphtongue aw, yawmun.'))
apres(s, 'بِنْتٌ — مَدِينَةٌ', v('A-015', 2, 'signe', forme='qcm', consigne='Vérifiez : laquelle de ces deux fins est le tā’ marbūṭa ?', choix=['ة', 'ه'], rep=0,
      corrige='ة porte deux points : c’est le tā’ marbūṭa. ه, sans points, est la lettre hā’.'))
apres(s, 'ك ل م ن ه و ي', v('A-015', 3, 'lettres', forme='qcm', consigne='Vérifiez la liaison : dans وَلَدٌ, quelle lettre ne touche pas celle qui la suit ?', ar='وَلَدٌ', choix=['و', 'ل', 'د'], rep=0,
      corrige='و ne s’attache jamais à la lettre suivante ; ل touche د.'))
competences(s); ecrire('A-015', s)
print('A-003 à A-015 : demandes du cahier appliquées')
