// Page d'essai Claude seulement (pas dans l'appli) : la page refuse plus de 512 fichiers,
// les 1 474 sons y sont donc regroupés dans sons/paquet.mp3 (index : sons/paquet.json).
// Chaque « new Audio('sons/…') » de l'appli reçoit l'extrait voulu, sans changer le code de l'appli.
(() => {
  const Base = window.Audio, urls = new Map();
  let paquet = null, index = null;
  const pret = Promise.all([fetch('sons/paquet.json').then((r) => r.json()), fetch('sons/paquet.mp3').then((r) => r.arrayBuffer())])
    .then(([i, b]) => { index = i; paquet = b; }).catch(() => {});
  const url = (f) => {
    if (!urls.has(f) && index?.[f]) { const [o, n] = index[f]; urls.set(f, URL.createObjectURL(new Blob([paquet.slice(o, o + n)], { type: 'audio/mpeg' }))); }
    return urls.get(f) || f;
  };
  window.Audio = function (f) {
    const a = new Base();
    if (typeof f !== 'string' || !f.startsWith('sons/')) { if (f !== undefined) a.src = f; return a; }
    if (index) { a.src = url(f); return a; }
    // Son touché avant la fin du chargement : lancé dès que le paquet est arrivé.
    a.play = () => pret.then(() => { a.src = url(f); return Base.prototype.play.call(a); });
    return a;
  };
})();
