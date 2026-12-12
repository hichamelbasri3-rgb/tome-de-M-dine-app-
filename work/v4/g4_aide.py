"""G4 : aide (lecture seule). Lance le contrôle complet comme si les séances données étaient dans V4,
et liste les défauts qu'il trouve pour elles."""
import contextlib, io, os, sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "scripts"))
import build_contenu as B  # noqa: E402

ids = sys.argv[1:]
B.V4 = tuple(B.V4) + tuple(ids)
out = io.StringIO()
with contextlib.redirect_stdout(out):
    try: B.main()
    except SystemExit: pass
for l in out.getvalue().splitlines():
    if any(l.strip().startswith(i) for i in ids): print(l.strip())
