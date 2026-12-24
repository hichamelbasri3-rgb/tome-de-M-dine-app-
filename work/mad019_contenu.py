"""MAD-019 : retours à la ligne des énumérations denses, « ؟. » corrigé. Lancer : python3 -I work/mad019_contenu.py"""
import glob, re
D = 'app/content/fr/seances/'
# (séance, avant, après) : seule la présentation change, jamais l'arabe ni le sens.
R = [
 ('A-001', "sans cesse : le trait vertical de ا, le corps arrondi de ن, la boucle de و et le tracé brisé de د.", "sans cesse :\nLe trait vertical de ا.\nLe corps arrondi de ن.\nLa boucle de و.\nLe tracé brisé de د."),
 ('A-002', "lettre de prolongation : ا après la fatha (ā), و après la damma (ū), ي après la kasra (ī). On", "lettre de prolongation :\nا après la fatha : ā.\nو après la damma : ū.\nي après la kasra : ī.\nOn"),
 ('A-002', "de cette leçon : la fatha suivie de ا donne ā, la damma suivie de و donne ū, la kasra suivie de ي donne ī.", "de cette leçon :\nLa fatha suivie de ا donne ā.\nLa damma suivie de و donne ū.\nLa kasra suivie de ي donne ī."),
 ('A-003', "viendront plus tard : le tanwine (ـٌ, « -un ») à la séance 4, la chadda de سِتَّةٌ (consonne doublée) à la séance 5, la hamza de أَرْبَعَةٌ à la séance 14, et le ة final (tāʾ marbūṭa) à la séance 15. Pour", "viendront plus tard :\nLe tanwine (ـٌ, « -un ») : séance 4.\nLa chadda de سِتَّةٌ (consonne doublée) : séance 5.\nLa hamza de أَرْبَعَةٌ : séance 14.\nLe ة final (tāʾ marbūṭa) : séance 15.\nPour"),
 ('A-004', "écrite deux fois : ـٌ (un), ـٍ (in), ـً (an). On", "écrite deux fois :\nـٌ : un.\nـٍ : in.\nـً : an.\nOn"),
 ('A-012', "par cœur) : lettres lunaires : ء", "par cœur) :\nLettres lunaires : ء"),
 ('A-014', "sur un support : sur un alif ( أ, إ ), sur un wāw ( ؤ ) ou sur un yāʾ sans points ( ئ ).", "sur un support :\nSur un alif : أ, إ.\nSur un wāw : ؤ.\nSur un yāʾ sans points : ئ."),
 ('B-005', "on dit : ville + مَدِينَةٌ فِي + pays. Pour la capitale : ville + عَاصِمَةُ + pays.", "on dit :\nVille + مَدِينَةٌ فِي + pays.\nPour la capitale, on dit :\nVille + عَاصِمَةُ + pays."),
 ('B-005', "la voyelle longue de la fin : الْهِنْدُ → هِنْدِيٌّ (indien), فَرَنْسَا → فَرَنْسِيٌّ (français).", "la voyelle longue de la fin :\nالْهِنْدُ → هِنْدِيٌّ (indien).\nفَرَنْسَا → فَرَنْسِيٌّ (français)."),
]
for s, a, b in R:
    f = D + s + '.json'; t = open(f, encoding='utf-8').read(); n = t.count(a)
    assert n >= 1, (s, a[:40], n)
    open(f, 'w', encoding='utf-8').write(t.replace(a, b.replace('\n', '\\n')))
total = 0
for f in glob.glob(D + '*.json'):
    t = open(f, encoding='utf-8').read(); u, n = re.subn('؟\\.(?!\\.)', '؟', t); total += n
    if n: open(f, 'w', encoding='utf-8').write(u)
print('double ponctuation corrigée :', total)
