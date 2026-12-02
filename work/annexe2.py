import json, sys
sys.path.insert(0,'/home/claude/work')
from known import strip
# (type, schema, singulier, pluriel, sens)
Q="قلة"; K="كثرة"
rows=[
(Q,"أَفْعُل","حَرْفٌ","أَحْرُفٌ","lettres"),(Q,"أَفْعُل","شَهْرٌ","أَشْهُرٌ","mois"),(Q,"أَفْعُل","نَجْمٌ","أَنْجُمٌ","etoiles"),(Q,"أَفْعُل","عَيْنٌ","أَعْيُنٌ","yeux"),(Q,"أَفْعُل","وَجْهٌ","أَوْجُهٌ","visages ; aspects"),(Q,"أَفْعُل","كَفٌّ","أَكُفٌّ","paumes"),
(Q,"أَفْعال","عِنَبٌ","أَعْنابٌ","raisins, vignes"),(Q,"أَفْعال","ثَوْبٌ","أَثْوابٌ","vetements"),(Q,"أَفْعال","سَيْفٌ","أَسْيافٌ","epees"),(Q,"أَفْعال","قُفْلٌ","أَقْفالٌ","cadenas"),
(Q,"أَفْعِلة","رَغِيفٌ","أَرْغِفَةٌ","galettes de pain"),(Q,"أَفْعِلة","عَمُودٌ","أَعْمِدَةٌ","colonnes"),(Q,"أَفْعِلة","سِلاحٌ","أَسْلِحَةٌ","armes"),(Q,"أَفْعِلة","طَعامٌ","أَطْعِمَةٌ","aliments"),
(Q,"فِعْلة","فَتًى","فِتْيَةٌ","jeunes gens"),(Q,"فِعْلة","غُلامٌ","غِلْمَةٌ","garcons"),(Q,"فِعْلة","صَبِيٌّ","صِبْيَةٌ","enfants, garcons"),
(K,"فُعْل","أَحْمَرُ / حَمْراءُ","حُمْرٌ","rouges"),(K,"فُعْل","أَعْمَى / عَمْياءُ","عُمْيٌ","aveugles"),(K,"فُعْل","أَبْيَضُ / بَيْضاءُ","بِيضٌ","blancs (a l'origine بُيض)"),
(K,"فُعُل","كِتابٌ","كُتُبٌ","livres"),(K,"فُعُل","حِمارٌ","حُمُرٌ","anes"),(K,"فُعُل","سَرِيرٌ","سُرُرٌ","lits"),(K,"فُعُل","جَدِيدٌ","جُدُدٌ","nouveaux"),(K,"فُعُل","رَسُولٌ","رُسُلٌ","messagers"),(K,"فُعُل","مَدِينَةٌ","مُدُنٌ","villes"),(K,"فُعُل","صَحِيفَةٌ","صُحُفٌ","feuillets, journaux"),
(K,"فُعَل","غُرْفَةٌ","غُرَفٌ","chambres"),(K,"فُعَل","سُورَةٌ","سُوَرٌ","sourates"),(K,"فُعَل","مُدْيَةٌ","مُدًى","couteaux"),(K,"فُعَل","قَرْيَةٌ","قُرًى","villages"),(K,"فُعَل","لِحْيَةٌ","لُحًى","barbes"),(K,"فُعَل","كُبْرَى","كُبَرُ","grandes (feminin)"),
(K,"فِعَل","إِبْرَةٌ","إِبَرٌ","aiguilles"),(K,"فِعَل","عِبْرَةٌ","عِبَرٌ","lecons, exemples"),(K,"فِعَل","حُجَّةٌ","حُجَجٌ","preuves, arguments"),(K,"فِعَل","مِرْيَةٌ","مِرًى","doutes"),
(K,"فُعَلة","ماشٍ","مُشاةٌ","pietons (a l'origine مشية)"),(K,"فُعَلة","قاضٍ","قُضاةٌ","juges"),(K,"فُعَلة","رامٍ","رُماةٌ","tireurs"),
(K,"فَعَلة","طالِبٌ","طَلَبَةٌ","etudiants"),(K,"فَعَلة","كافِرٌ","كَفَرَةٌ","mecreants"),(K,"فَعَلة","فاجِرٌ","فَجَرَةٌ","debauches"),(K,"فَعَلة","سَيِّدٌ","سادَةٌ","maitres, seigneurs (a l'origine سودة)"),(K,"فَعَلة","باعٌ","باعَةٌ","vendeurs (a l'origine بيعة)"),
(K,"فَعْلى","مَرِيضٌ","مَرْضَى","malades"),(K,"فَعْلى","قَتِيلٌ","قَتْلَى","tues"),(K,"فَعْلى","مَيِّتٌ","مَوْتَى","morts"),(K,"فَعْلى","جَرِيحٌ","جَرْحَى","blesses"),(K,"فَعْلى","أَحْمَقُ","حَمْقَى","sots"),
(K,"فِعَلة","دِيكٌ","دِيَكَةٌ","coqs"),(K,"فِعَلة","فِيلٌ","فِيَلَةٌ","elephants"),(K,"فِعَلة","قِرْدٌ","قِرَدَةٌ","singes"),(K,"فِعَلة","دُبٌّ","دِبَبَةٌ","ours"),
(K,"فُعَّل","راكِعٌ","رُكَّعٌ","qui s'inclinent"),(K,"فُعَّل","ساجِدٌ","سُجَّدٌ","prosternes"),(K,"فُعَّل","صائِمٌ","صُوَّمٌ","jeuneurs"),
(K,"فُعّال","طالِبٌ","طُلّابٌ","etudiants"),(K,"فُعّال","راكِبٌ","رُكّابٌ","passagers"),(K,"فُعّال","قارِئٌ","قُرّاءٌ","lecteurs, recitateurs"),
(K,"فِعال","كَبِيرٌ / كَبِيرَةٌ","كِبارٌ","grands"),(K,"فِعال","ثَوْبٌ","ثِيابٌ","vetements"),(K,"فِعال","ذِئْبٌ","ذِئابٌ","loups"),(K,"فِعال","جَبَلٌ","جِبالٌ","montagnes"),(K,"فِعال","رَقَبَةٌ","رِقابٌ","cous ; esclaves"),(K,"فِعال","ثَمَرٌ","ثِمارٌ","fruits"),(K,"فِعال","غَضْبانُ / غَضْبَى","غِضابٌ","en colere"),(K,"فِعال","جَوْعانُ / جَوْعَى","جِياعٌ","affames"),(K,"فِعال","نائِمٌ","نِيامٌ","dormeurs"),(K,"فِعال","أُنْثَى","إِناثٌ","femelles"),(K,"فِعال","أَعْجَفُ","عِجافٌ","maigres"),
(K,"فُعول","بَيْتٌ","بُيُوتٌ","maisons"),(K,"فُعول","نَجْمٌ","نُجُومٌ","etoiles"),(K,"فُعول","أَسَدٌ","أُسُودٌ","lions"),(K,"فُعول","ذَكَرٌ","ذُكُورٌ","males"),(K,"فُعول","ساجِدٌ","سُجُودٌ","prosternes"),(K,"فُعول","شاهِدٌ","شُهُودٌ","temoins"),
(K,"فِعْلان","غُلامٌ","غِلْمانٌ","garcons"),(K,"فِعْلان","نارٌ","نِيرانٌ","feux"),(K,"فِعْلان","جارٌ","جِيرانٌ","voisins"),(K,"فِعْلان","تاجٌ","تِيجانٌ","couronnes"),(K,"فِعْلان","خَرُوفٌ","خِرْفانٌ","moutons"),(K,"فِعْلان","غَزالٌ","غِزْلانٌ","gazelles"),(K,"فِعْلان","أَخٌ","إِخْوانٌ","freres"),(K,"فِعْلان","نِسْوَةٌ","نِسْوانٌ","femmes"),
(K,"فُعْلان","شابٌّ","شُبّانٌ","jeunes gens"),(K,"فُعْلان","راكِبٌ","رُكْبانٌ","cavaliers"),(K,"فُعْلان","أَسْوَدُ","سُودانٌ","noirs"),(K,"فُعْلان","أَعْمَى","عُمْيانٌ","aveugles"),(K,"فُعْلان","ذَكَرٌ","ذُكْرانٌ","males"),(K,"فُعْلان","قَضِيبٌ","قُضْبانٌ","barres, tiges"),(K,"فُعْلان","رَغِيفٌ","رُغْفانٌ","galettes de pain"),
(K,"فُعَلاء","فَقِيرٌ","فُقَراءُ","pauvres"),(K,"فُعَلاء","بَخِيلٌ","بُخَلاءُ","avares"),(K,"فُعَلاء","كَرِيمٌ","كُرَماءُ","genereux"),(K,"فُعَلاء","جَلِيسٌ","جُلَساءُ","compagnons d'assemblee"),(K,"فُعَلاء","شاعِرٌ","شُعَراءُ","poetes"),(K,"فُعَلاء","خَلِيفَةٌ","خُلَفاءُ","califes"),
(K,"أَفْعِلاء","طَبِيبٌ","أَطِبّاءُ","medecins"),(K,"أَفْعِلاء","شَدِيدٌ","أَشِدّاءُ","forts, durs"),(K,"أَفْعِلاء","عَزِيزٌ","أَعِزّاءُ","chers, puissants"),(K,"أَفْعِلاء","قَوِيٌّ","أَقْوِياءُ","forts"),(K,"أَفْعِلاء","وَلِيٌّ","أَوْلِياءُ","allies, proches"),(K,"أَفْعِلاء","غَنِيٌّ","أَغْنِياءُ","riches"),(K,"أَفْعِلاء","صَدِيقٌ","أَصْدِقاءُ","amis"),
(K,"فَواعِل","كافِرَةٌ","كَوافِرُ","mecreantes"),(K,"فَواعِل","كاذِبَةٌ","كَواذِبُ","menteuses"),(K,"فَواعِل","زَوْبَعَةٌ","زَوابِعُ","tourbillons"),(K,"فَواعِل","طابَعٌ","طَوابِعُ","timbres"),(K,"فَواعِل","فارِسٌ","فَوارِسُ","cavaliers"),
(K,"فَعائِل","رِسالَةٌ","رَسائِلُ","lettres"),(K,"فَعائِل","صَحِيفَةٌ","صَحائِفُ","feuillets"),(K,"فَعائِل","عَجُوزٌ","عَجائِزُ","vieilles femmes"),
(K,"فَعالٍ","فَتْوَى","فَتاوٍ","avis juridiques"),(K,"فَعالٍ","صَحْراءُ","صَحارٍ","deserts"),
(K,"فَعالَى","يَتِيمٌ","يَتامَى","orphelins"),(K,"فَعالَى","أَيِّمٌ","أَيامَى","personnes sans conjoint"),(K,"فَعالَى","طاهِرٌ","طَهارَى","purs"),
(K,"فُعالَى","قَدِيمٌ","قُدامَى","anciens"),(K,"فُعالَى","أَسِيرٌ","أُسارَى","prisonniers"),(K,"فُعالَى","كَسْلانُ","كُسالَى","paresseux"),(K,"فُعالَى","سَكْرانُ","سُكارَى","ivres"),
(K,"فَعالِيّ","كُرْسِيٌّ","كَراسِيُّ","chaises"),(K,"فَعالِيّ","بُخْتِيٌّ","بَخاتِيُّ","chameaux de Bactriane"),(K,"فَعالِيّ","قُمْرِيٌّ","قَمارِيُّ","tourterelles"),
(K,"فَعالِل","فُنْدُقٌ","فَنادِقُ","hotels"),(K,"فَعالِل","بُرْثُنٌ","بَراثِنُ","griffes"),(K,"فَعالِل","بُرْعُمٌ","بَراعِمُ","bourgeons"),(K,"فَعالِل","جَوْهَرٌ","جَواهِرُ","joyaux"),
(K,"فَعالِيل","قِنْدِيلٌ","قَنادِيلُ","lampes"),(K,"فَعالِيل","قِرْطاسٌ","قَراطِيسُ","feuilles de papier"),(K,"فَعالِيل","عُصْفُورٌ","عَصافِيرُ","moineaux"),(K,"فَعالِيل","فِنْجانٌ","فَناجِينُ","tasses"),(K,"فَعالِيل","تِلْمِيذٌ","تَلامِيذُ","eleves"),(K,"فَعالِيل","تِلْمِيذٌ","تَلامِذَةٌ","eleves"),(K,"فَعالِيل","أُسْتاذٌ","أَساتِيذُ","professeurs"),(K,"فَعالِيل","أُسْتاذٌ","أَساتِذَةٌ","professeurs"),
(K,"شبه فعالل","مَسْجِدٌ","مَساجِدُ","mosquees"),(K,"شبه فعالل","مِنْبَرٌ","مَنابِرُ","chaires"),(K,"شبه فعالل","أَفْضَلُ","أَفاضِلُ","gens de merite"),
(K,"شبه فعاليل","أُسْبُوعٌ","أَسابِيعُ","semaines"),(K,"شبه فعاليل","مِفْتاحٌ","مَفاتِيحُ","cles"),
]
sing_fr={"زَوْبَعَةٌ":"tourbillon","طابَعٌ":"timbre","بُخْتِيٌّ":"chameau de Bactriane","قُمْرِيٌّ":"tourterelle","بُرْثُنٌ":"griffe","بُرْعُمٌ":"bourgeon","قِنْدِيلٌ":"lampe","قِرْطاسٌ":"feuille de papier","عُصْفُورٌ":"moineau","أَيِّمٌ":"personne sans conjoint","أَعْجَفُ":"maigre","قَضِيبٌ":"barre, tige","خَرُوفٌ":"mouton","تاجٌ":"couronne","غَزالٌ":"gazelle","ذِئْبٌ":"loup","رَقَبَةٌ":"cou","دِيكٌ":"coq","فِيلٌ":"elephant","قِرْدٌ":"singe","دُبٌّ":"ours","إِبْرَةٌ":"aiguille","عِبْرَةٌ":"lecon, exemple","حُجَّةٌ":"preuve","مُدْيَةٌ":"couteau","لِحْيَةٌ":"barbe","كُبْرَى":"la plus grande","عِنَبٌ":"raisin","سَيْفٌ":"epee","قُفْلٌ":"cadenas","عَمُودٌ":"colonne","غُلامٌ":"garcon","صَبِيٌّ":"enfant, garcon","فاجِرٌ":"debauche","عَجُوزٌ":"vieille femme","بَخِيلٌ":"avare","جَلِيسٌ":"compagnon d'assemblee","مِنْبَرٌ":"chaire","أَفْضَلُ":"meilleur","طاهِرٌ":"pur","أُنْثَى":"femelle","تِلْمِيذٌ":"eleve","جَوْهَرٌ":"joyau"}
voc=[]; seen=set()
for t,sch,sg,pl,fr in rows:
    if pl in seen: continue
    voc.append({"ar":pl,"fr":fr,"cat":"pluriel","note":"annexe 2 : pluriel %s de %s, schema %s"%("de paucite" if t==Q else "d'abondance",sg,sch)}); seen.add(pl)
for sg,fr in sing_fr.items():
    if sg not in seen:
        voc.append({"ar":sg,"fr":fr,"cat":"nom","note":"annexe 2 : singulier du tableau des pluriels"}); seen.add(sg)
for a,fr,c,n in [("جَمْعُ التَّكْسِيرِ","le pluriel brise","expression","titre : أوزان جمع التكسير"),
                 ("جَمْعُ القِلَّةِ","le pluriel de paucite (de 3 a 10)","expression","imprime : يدل على ثلاثة فما فوقها إلى العشرة"),
                 ("جَمْعُ الكَثْرَةِ","le pluriel d'abondance (plus de 10)","expression","imprime : يدل على ما فوق العشرة إلى غير نهاية"),
                 ("مَجازاً","au sens figure","adverbe","imprime : ويستعمل كل منهما في موضع الآخر مجازا"),
                 ("أَوْزانٌ","schemas","pluriel","singulier : وَزْنٌ ; titre")]:
    if a not in seen: voc.append({"ar":a,"fr":fr,"cat":c,"note":n}); seen.add(a)
groups={}
for t,sch,sg,pl,fr in rows: groups.setdefault((t,sch),[]).append("%s : %s"%(sg,pl))
notions=["titre : « أوزان جمع التكسير » (annexe 2)",
"le pluriel brise est de deux sortes : pluriel de paucite (« جمع القلة », de trois a dix) et pluriel d'abondance (« جمع الكثرة », plus de dix, sans limite) ; chacun peut s'employer a la place de l'autre au sens figure",
"schemas de paucite : 4 (أفعل ، أفعال ، أفعلة ، فعلة) ; schemas d'abondance : 23 numerotes (certains avec une variante : فعالى / فعالى ، فعالل / فعاليل ، شبه فعالل / شبه فعاليل)"]
for (t,sch),l in groups.items():
    notions.append("%s %s : %s"%("paucite" if t==Q else "abondance",sch," ; ".join(l)))
d={"_description":"Tome 4, pdf 99-100 : annexe 2, schemas du pluriel brise. Numeros pdf. Tableau releve integralement ; singuliers nouveaux ajoutes en entrees.",
 "fiches":[{"id":"T4-ANNEXE-2","livre":"T4","unite":"annexe 2","titre_ar":"أَوْزانُ جَمْعِ التَّكْسِيرِ","titre_fr":"Annexe 2 : schemas du pluriel brise","pages_pdf":[99,100],"forme":"tableau : 4 schemas de paucite, 23 schemas d'abondance, avec exemples","notions":notions,"vocabulaire":voc,"exercices":[],"a_verifier":["pdf p. 99 : « باع باعة (أصله بيعة) » : le singulier imprime est « باع » (probablement « بائع ») : a verifier au zoom","pdf p. 99 : « كبرى كبر » imprime ; a verifier la vocalisation au zoom"]}]}
json.dump(d,open('/home/claude/inventaire/t4_p99_100.json','w'),ensure_ascii=False,indent=1)
print(len(voc))
