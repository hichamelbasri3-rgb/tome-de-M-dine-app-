# Suite du cahier (après les lots 0 à 6) : B-001 à B-004 selon les demandes par séance.
# Rejouable : chaque ajout vérifie qu'il n'est pas déjà là. Lancer : python3 -I work/cahier/lot7_tome1.py
import json

def lire(sid): return json.load(open(f'app/content/fr/seances/{sid}.json', encoding='utf-8'))
def ecrire(sid, s):
    with open(f'app/content/fr/seances/{sid}.json', 'w', encoding='utf-8') as f:
        json.dump(s, f, ensure_ascii=False, indent=2); f.write('\n')
def apres(s, test, bloc):
    """Insère bloc après le premier bloc de contenu qui vérifie test, s'il n'y est pas déjà."""
    if bloc in s['contenu']: return
    i = next(k for k, b in enumerate(s['contenu']) if test(b))
    s['contenu'].insert(i + 1, bloc)
def remplacer(s, test, nouveau):
    i = next(k for k, b in enumerate(s['contenu']) if test(b))
    s['contenu'][i] = nouveau

# ---- B-001 : masculin singulier, lecture du tanwine en pause, objet changé au second essai ----
s = lire('B-001')
apres(s, lambda b: b.get('t') == 'decomposition' and b.get('titre') == 'Lire la fin du mot', {'t': 'texte', 'fr':
      "Tous les noms de cette séance sont au masculin singulier, même quand le mot français est féminin (une clé, une chaise, une porte). "
      "Le -un se prononce quand la phrase continue ; quand on s'arrête sur le mot, on peut le taire (qalam). Dans l'application, il est toujours écrit."})
q7 = next(q for q in s['quiz'] if q['id'] == 'B-001.q7')
q7.update({'consigne': 'Un autre objet : répondez à la question en touchant les lettres.', 'img': '🔑', 'ar': 'مَا هَٰذَا؟',
           'fr': 'Répondez par une phrase complète, avec le nom de l’objet de l’image.', 'rep': 'هَٰذَا مِفْتَاحٌ.',
           'corrige': 'هَٰذَا مِفْتَاحٌ. « C’est une clé. » : هَٰذَا + le nom, avec -un.', 'mot': 'مِفْتَاحٌ'})
ecrire('B-001', s)

# ---- B-002 : question fermée, rectification, مَنْ / مَا séparées et vérifiées ----
s = lire('B-002')
s['objectif'] = ['poser une question fermée et y répondre par oui ou par non',
                 'corriger une désignation fausse',
                 'demander « qui est-ce ? » pour une personne']
s['devinette'] = {'forme': 'qcm', 'id': 'B-002.d', 'img': '🐕', 'ar': 'أَهَٰذَا كَلْبٌ؟',
                  'consigne': "À votre avis, que veut dire cette phrase ? Vous n'avez pas encore vu la leçon : l'erreur ne compte pas.",
                  'choix': ['Est-ce un chien ?', "C'est un chien.", 'Qui est-ce ?'], 'rep': 0,
                  'corrige': 'أَ devant la phrase en fait une question : « Est-ce un chien ? ». La leçon va vous le montrer.'}
remplacer(s, lambda b: b.get('fr', '').startswith('On répond نَعَمْ'), {'t': 'texte', 'fr':
          "On répond نَعَمْ (naʿam, « oui ») ou لَا (lā, « non »). Si l'on vous demande seulement « oui ou non ? », ce mot suffit. "
          "Pour corriger une désignation fausse, on ajoute la bonne : لَا، هَٰذَا…"})
apres(s, lambda b: b.get('ar') == 'أَهَٰذَا كَلْبٌ؟' and b.get('t') == 'exemple', {'t': 'verif', 'id': 'B-002.v1', 'forme': 'qcm',
      'consigne': 'Vérifiez : comment demande-t-on « Est-ce un chameau ? » ?', 'img': '🐪',
      'choix': ['أَهَٰذَا جَمَلٌ؟', 'هَٰذَا جَمَلٌ.', 'مَا هَٰذَا؟'], 'rep': 0, 'corrige': 'أَ collé devant la phrase : أَهَٰذَا جَمَلٌ؟', 'mot': 'جَمَلٌ'})
apres(s, lambda b: b.get('ar') == 'أَهَٰذَا حِصَانٌ؟ — لَا، هَٰذَا حِمَارٌ.', {'t': 'verif', 'id': 'B-002.v2', 'forme': 'qcm',
      'consigne': 'Vérifiez : l’image montre un coq. Corrigez la désignation.', 'img': '🐓', 'ar': 'أَهَٰذَا كَلْبٌ؟',
      'choix': ['لَا، هَٰذَا دِيكٌ.', 'نَعَمْ، هَٰذَا كَلْبٌ.', 'لَا، هَٰذَا كَلْبٌ.'], 'rep': 0, 'corrige': 'لَا, puis la bonne désignation : لَا، هَٰذَا دِيكٌ.'})
apres(s, lambda b: b.get('ar') == 'مَا هَٰذَا؟ — هَٰذَا جَمَلٌ.', {'t': 'verif', 'id': 'B-002.v3', 'forme': 'completer',
      'consigne': 'Vérifiez : on montre un étudiant. Complétez la question.', 'img': '🧑‍🎓', 'ar': '___ هَٰذَا؟',
      'choix': ['مَنْ', 'مَا'], 'rep': 0, 'corrige': 'Une personne : مَنْ هَٰذَا؟', 'mot': 'مَنْ'})
q5 = next(q for q in s['quiz'] if q['id'] == 'B-002.q5')
q5.clear(); q5.update({'forme': 'qcm', 'id': 'B-002.q5', 'consigne': 'L’image montre un cheval. Corrigez la désignation.', 'img': '🐎', 'ar': 'أَهَٰذَا جَمَلٌ؟',
                       'choix': ['لَا، هَٰذَا حِصَانٌ.', 'نَعَمْ، هَٰذَا جَمَلٌ.', 'لَا، هَٰذَا جَمَلٌ.'], 'rep': 0,
                       'corrige': 'Ce n’est pas un chameau : لَا، هَٰذَا حِصَانٌ.', 'mot': 'لَا'})
ecrire('B-002', s)

# ---- B-003 : le même objet proche puis éloigné ; vérification avec un autre objet ----
s = lire('B-003')
s['objectif'] = ['montrer une chose éloignée', 'choisir le bon mot selon la distance', 'poser les questions déjà vues sur une chose éloignée']
s['devinette'] = {'forme': 'qcm', 'id': 'B-003.d', 'img': '⭐', 'indice': 'très loin, dans le ciel', 'ar': '___ نَجْمٌ.',
                  'consigne': "À votre avis, quel mot convient pour l'étoile, là-haut ? Vous n'avez pas encore vu la leçon : l'erreur ne compte pas.",
                  'choix': ['ذَٰلِكَ', 'هَٰذَا', 'مَا'], 'rep': 0, 'corrige': 'Pour ce qui est loin : ذَٰلِكَ نَجْمٌ. La leçon va vous le montrer.'}
apres(s, lambda b: b.get('ar') == 'ذَٰلِكَ حَجَرٌ.' and b.get('t') == 'exemple', {'t': 'decomposition', 'titre': 'Le même objet, près puis loin',
      'parties': [{'ar': 'هَٰذَا حَجَرٌ.', 'fr': 'la pierre est près de moi'}, {'ar': 'ذَٰلِكَ حَجَرٌ.', 'fr': 'la pierre est loin de moi'}],
      'sens': 'Seul le premier mot change ; le nom reste le même.', 'note': 'La distance se dit par le mot qui montre, pas par le nom.'})
apres(s, lambda b: b.get('t') == 'decomposition' and b.get('titre') == 'Le même objet, près puis loin', {'t': 'verif', 'id': 'B-003.v1', 'forme': 'completer',
      'consigne': 'Vérifiez avec un autre objet : la clé est là-bas, sur la table du fond.', 'img': '🔑', 'ar': '___ مِفْتَاحٌ.',
      'choix': ['ذَٰلِكَ', 'هَٰذَا'], 'rep': 0, 'corrige': 'Loin : ذَٰلِكَ مِفْتَاحٌ.', 'mot': 'ذَٰلِكَ'})
apres(s, lambda b: b.get('ar') == 'أَذَٰلِكَ بَيْتٌ؟ — لَا، ذَٰلِكَ مَسْجِدٌ.', {'t': 'verif', 'id': 'B-003.v2', 'forme': 'qcm',
      'consigne': 'Vérifiez : on montre un homme, au loin. Quelle question pose-t-on ?', 'img': '👨',
      'choix': ['مَنْ ذَٰلِكَ؟', 'مَا ذَٰلِكَ؟', 'مَنْ هَٰذَا؟'], 'rep': 0, 'corrige': 'Une personne, loin : مَنْ ذَٰلِكَ؟'})
ecrire('B-003', s)

# ---- B-004 : lecture globale, question de sens, puis l'aide ; un détail retrouvé sans traduction ----
s = lire('B-004')
s['objectif'] = ['comprendre un court dialogue de présentation, d’abord sans traduction', 'saluer et répondre à un salut', 'dire son nom et d’où l’on vient']
s['devinette'] = {'forme': 'qcm', 'id': 'B-004.d', 'ar': 'مَرْحَبًا بِكَ!',
                  'consigne': "Dans un dialogue, quelqu'un dit ces mots à un nouvel arrivant. À votre avis, que fait-il ? L'erreur ne compte pas.",
                  'choix': ['il lui souhaite la bienvenue', 'il lui dit au revoir', 'il lui demande son nom'], 'rep': 0,
                  'corrige': 'مَرْحَبًا بِكَ = « bienvenue à toi ».'}
s['retenir'] = ['On salue par السَّلَامُ عَلَيْكُمْ ; on répond en inversant : وَعَلَيْكُمُ السَّلَامُ.',
                'اسْمِي : « mon nom (est) » ; مَا اسْمُكَ؟ : « comment t’appelles-tu ? »',
                'مِنْ أَيْنَ أَنْتَ؟ — أَنَا مِنْ فَرَنْسَا. « D’où es-tu ? — Je suis de France. »']
s['contenu'][0] = {'t': 'texte', 'fr': "Séance de lecture : un dialogue, puis un court texte. Lisez d'abord tout le dialogue une fois, en arabe seul, sans toucher les mots, "
                   "puis répondez à la question de sens. Ensuite seulement, touchez un mot pour voir son sens ; la traduction reste repliée."}
apres(s, lambda b: b.get('ar') == 'اسْمِي حَسَنٌ. أَنَا مِنَ الْهِنْدِ.', {'t': 'verif', 'id': 'B-004.v1', 'forme': 'qcm',
      'consigne': 'Première lecture, sans traduction : de quoi parle ce dialogue ?',
      'choix': ['deux étudiants font connaissance', 'un étudiant dit au revoir à ses amis', 'un enseignant présente sa leçon'], 'rep': 0,
      'corrige': 'Hasan accueille Muhammad, un nouvel étudiant ; chacun dit son nom et son pays.'})
apres(s, lambda b: b.get('ar') == 'هُمْ أَيْضًا طُلَّابٌ فِي الْكُلِّيَّةِ.', {'t': 'verif', 'id': 'B-004.v2', 'forme': 'qcm',
      'consigne': 'Un détail, sans ouvrir la traduction : d’où vient Khalid ?', 'ar': 'خَالِدٌ مِنْ …',
      'choix': ['de Turquie', 'de Chine', 'd’Inde'], 'rep': 0, 'corrige': 'خَالِدٌ مِنْ تُرْكِيَا : Khalid est de Turquie.'})
ecrire('B-004', s)
print('B-001 à B-004 : demandes du cahier appliquées')
