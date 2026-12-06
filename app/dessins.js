// Dessins de l'Album : un par fiche de séance. Dessins originaux, sans être vivant (demande du 6 décembre 2026),
// aplats aux couleurs de la charte MADINA. Une clé par dessin, en début de ligne (le contrôle build_contenu.py les lit).
const P = { fond: '#f8f7f2', sable: '#e9dfc8', mur: '#efe6d2', petrole: '#102d32', emeraude: '#246b61', clair: '#9cc7bb', or: '#c5a36a', brique: '#b3402e', bois: '#a9774b', boisFonce: '#7d5434' };
const svg = (titre, corps) => `<svg viewBox="0 0 320 200" role="img" aria-label="${titre}" xmlns="http://www.w3.org/2000/svg">${corps}</svg>`;
// arc outrepassé (fer à cheval), comme les châteaux : porte ou fenêtre
const arc = (x, y, l, h, c) => `<path d="M${x} ${y + h}V${y + l * 0.45}A${l * 0.56} ${l * 0.56} 0 1 1 ${x + l} ${y + l * 0.45}V${y + h}z" fill="${c}"/>`;

export const DESSINS = {
  marche: svg('Un étal de marché, une porte en arc et un panier de figues', `
    <rect width="320" height="200" fill="${P.fond}"/>
    <rect y="150" width="320" height="50" fill="${P.sable}"/>
    <rect x="18" y="38" width="96" height="112" fill="${P.mur}"/>
    ${arc(36, 52, 60, 98, P.petrole)}
    <rect x="40" y="96" width="52" height="54" fill="${P.boisFonce}"/>
    <path d="M66 96V150" stroke="${P.petrole}" stroke-width="2"/>
    <circle cx="60" cy="124" r="2.5" fill="${P.or}"/><circle cx="72" cy="124" r="2.5" fill="${P.or}"/>
    <rect x="150" y="70" width="6" height="80" fill="${P.boisFonce}"/><rect x="290" y="70" width="6" height="80" fill="${P.boisFonce}"/>
    <path d="M140 72L306 72L296 48L150 48z" fill="${P.emeraude}"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${150 + i * 26} 48h13l-2 24h-14z" fill="${P.fond}"/>`).join('')}
    <path d="M140 72q8 10 16 0q8 10 16 0q8 10 16 0q8 10 16 0q8 10 16 0q8 10 16 0q8 10 16 0q8 10 16 0q8 10 16 0q8 10 17 0z" fill="${P.emeraude}"/>
    <rect x="144" y="112" width="158" height="38" fill="${P.bois}"/>
    <rect x="144" y="112" width="158" height="6" fill="${P.boisFonce}"/>
    <path d="M170 112q30 -26 60 0z" fill="${P.or}"/>
    <path d="M168 112h64" stroke="${P.boisFonce}" stroke-width="3"/>
    ${[[184, 100], [196, 96], [208, 99], [220, 102], [190, 106], [203, 107], [215, 108]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#6b3f5a"/><path d="M${x} ${y - 7}v-3" stroke="${P.emeraude}" stroke-width="2"/>`).join('')}
    <rect x="250" y="94" width="34" height="18" rx="3" fill="${P.brique}"/><rect x="254" y="86" width="26" height="10" rx="3" fill="${P.or}"/>
  `),
  maison: svg('Une pièce : une porte avec sa clé, un bureau avec un livre et un stylo, une chaise et un lit', `
    <rect width="320" height="200" fill="${P.mur}"/>
    <rect y="160" width="320" height="40" fill="${P.sable}"/>
    ${arc(22, 40, 62, 120, P.petrole)}
    <rect x="28" y="84" width="50" height="76" fill="${P.boisFonce}"/>
    <circle cx="70" cy="124" r="4" fill="${P.or}"/>
    <path d="M70 128v14m0 -4h6m-6 8h5" stroke="${P.or}" stroke-width="3" fill="none"/>
    ${arc(132, 30, 40, 56, P.clair)}
    <path d="M152 36v50M132 62h40" stroke="${P.fond}" stroke-width="3"/>
    <rect x="104" y="108" width="98" height="10" fill="${P.bois}"/>
    <rect x="110" y="118" width="8" height="42" fill="${P.boisFonce}"/><rect x="188" y="118" width="8" height="42" fill="${P.boisFonce}"/>
    <rect x="126" y="96" width="34" height="12" rx="2" fill="${P.emeraude}"/><rect x="126" y="100" width="34" height="2" fill="${P.fond}"/>
    <path d="M168 104l26 -6" stroke="${P.petrole}" stroke-width="3" stroke-linecap="round"/>
    <rect x="212" y="114" width="26" height="6" fill="${P.brique}"/><rect x="232" y="84" width="6" height="36" fill="${P.brique}"/>
    <rect x="214" y="120" width="4" height="40" fill="${P.brique}"/><rect x="234" y="120" width="4" height="40" fill="${P.brique}"/>
    <rect x="250" y="124" width="62" height="20" fill="${P.or}"/><rect x="250" y="116" width="62" height="10" rx="4" fill="${P.fond}"/>
    <rect x="300" y="100" width="10" height="60" fill="${P.boisFonce}"/><rect x="250" y="144" width="6" height="16" fill="${P.boisFonce}"/>
    <rect x="254" y="110" width="20" height="8" rx="4" fill="${P.clair}"/>
  `),
  piece: svg('Une pièce : un grand bureau avec du pain chaud et un verre de lait, une petite chaise et un lit neuf', `
    <rect width="320" height="200" fill="${P.mur}"/>
    <rect y="160" width="320" height="40" fill="${P.sable}"/>
    ${arc(30, 26, 44, 60, P.clair)}
    <path d="M52 32v54M30 60h44" stroke="${P.fond}" stroke-width="3"/>
    <rect x="18" y="100" width="150" height="12" fill="${P.bois}"/>
    <rect x="24" y="112" width="10" height="48" fill="${P.boisFonce}"/><rect x="152" y="112" width="10" height="48" fill="${P.boisFonce}"/>
    <rect x="34" y="112" width="40" height="30" fill="${P.boisFonce}"/><circle cx="54" cy="127" r="2.5" fill="${P.or}"/>
    <ellipse cx="96" cy="94" rx="22" ry="8" fill="${P.or}"/><path d="M80 92q16 -8 32 0" stroke="${P.boisFonce}" stroke-width="2" fill="none"/>
    <path d="M88 82q-4 -6 0 -12q4 -6 0 -12M98 80q-4 -6 0 -12q4 -6 0 -12M108 82q-4 -6 0 -12q4 -6 0 -12" stroke="${P.brique}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M128 72h18l-3 28h-12z" fill="${P.fond}" stroke="${P.petrole}" stroke-width="2"/>
    <path d="M130 80h14l-2 19h-10z" fill="#ffffff"/>
    <path d="M150 76l4 -4m0 4l-4 -4M152 70v8M148 74h8" stroke="${P.emeraude}" stroke-width="1.5"/>
    <rect x="182" y="132" width="20" height="5" fill="${P.brique}"/><rect x="198" y="112" width="4" height="25" fill="${P.brique}"/>
    <rect x="183" y="137" width="3" height="23" fill="${P.brique}"/><rect x="198" y="137" width="3" height="23" fill="${P.brique}"/>
    <rect x="214" y="120" width="98" height="24" fill="${P.emeraude}"/><rect x="214" y="112" width="98" height="10" rx="4" fill="${P.fond}"/>
    <rect x="304" y="92" width="10" height="68" fill="${P.boisFonce}"/><rect x="214" y="144" width="6" height="16" fill="${P.boisFonce}"/>
    <rect x="220" y="104" width="24" height="9" rx="4" fill="${P.or}"/>
    <path d="M270 80L273 89L282 92L273 95L270 104L267 95L258 92L267 89z" fill="${P.or}"/>
  `),
};
