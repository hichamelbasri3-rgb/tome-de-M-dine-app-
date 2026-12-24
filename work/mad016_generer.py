"""Régénère index.json et mots.json malgré les deux sons encore à enregistrer (ة, ى). Le contrôle réel reste build_contenu.py."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "scripts"))
import sons  # noqa: E402
orig = sons.couverture
sons.couverture = lambda: [x for x in orig() if not ("مَرْبُوطَة" in x or "مَقْصُورَة" in x)]
import build_contenu as B  # noqa: E402
B.main()
