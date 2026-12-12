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
  habit: svg('Une entrée : une porte en arc, une patère avec un vêtement neuf et une étiquette, un banc de bois', `
    <rect width="320" height="200" fill="${P.mur}"/>
    <rect y="162" width="320" height="38" fill="${P.sable}"/>
    ${arc(26, 40, 74, 122, P.petrole)}
    <rect x="34" y="96" width="58" height="66" fill="${P.boisFonce}"/><circle cx="82" cy="130" r="3" fill="${P.or}"/>
    <rect x="140" y="44" width="120" height="8" rx="3" fill="${P.bois}"/>
    <circle cx="170" cy="52" r="4" fill="${P.boisFonce}"/><circle cx="230" cy="52" r="4" fill="${P.boisFonce}"/>
    <path d="M200 56l-10 6h20z" fill="none" stroke="${P.petrole}" stroke-width="2"/>
    <path d="M200 50v6" stroke="${P.petrole}" stroke-width="2"/>
    <path d="M178 66h44l14 26l-12 6l-6 -10v38h-36v-38l-6 10l-12 -6z" fill="${P.emeraude}"/>
    <path d="M200 66v60" stroke="${P.clair}" stroke-width="2"/>
    <path d="M190 66q10 10 20 0" stroke="${P.or}" stroke-width="3" fill="none"/>
    <path d="M226 104l18 -6l4 12l-18 6z" fill="${P.fond}" stroke="${P.or}" stroke-width="2"/>
    <rect x="134" y="140" width="10" height="22" fill="${P.boisFonce}"/><rect x="262" y="140" width="10" height="22" fill="${P.boisFonce}"/>
    <rect x="128" y="132" width="150" height="10" rx="3" fill="${P.bois}"/>
    <path d="M292 70L295 79L304 82L295 85L292 94L289 85L280 82L289 79z" fill="${P.or}"/>
  `),
  the: svg('Un plateau avec une théière fumante, deux verres de thé et une carafe de boisson fraîche', `
    <rect width="320" height="200" fill="${P.mur}"/>
    <rect y="150" width="320" height="50" fill="${P.sable}"/>
    <ellipse cx="160" cy="150" rx="140" ry="14" fill="${P.or}"/><ellipse cx="160" cy="146" rx="132" ry="10" fill="${P.sable}"/>
    <path d="M70 140q-4 -40 30 -44q34 4 30 44z" fill="${P.emeraude}"/>
    <path d="M90 96h20l-4 -10h-12z" fill="${P.petrole}"/><circle cx="100" cy="84" r="4" fill="${P.or}"/>
    <path d="M130 118q22 -4 26 -22" stroke="${P.emeraude}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M70 110q-18 4 -12 22" stroke="${P.petrole}" stroke-width="4" fill="none"/>
    <path d="M150 84q-4 -6 0 -12q4 -6 0 -12M160 82q-4 -6 0 -12q4 -6 0 -12" stroke="${P.brique}" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M176 112h16l-2 30h-12z" fill="${P.fond}" stroke="${P.petrole}" stroke-width="2"/><path d="M178 122h12l-1 19h-10z" fill="${P.brique}"/>
    <path d="M202 112h16l-2 30h-12z" fill="${P.fond}" stroke="${P.petrole}" stroke-width="2"/><path d="M204 122h12l-1 19h-10z" fill="${P.brique}"/>
    <path d="M238 142v-40q0 -14 12 -18v-14h14v14q12 4 12 18v40z" fill="${P.fond}" stroke="${P.petrole}" stroke-width="2"/>
    <path d="M240 108h34v32h-34z" fill="${P.clair}"/>
    <path d="M250 118h4M260 126h4M252 132h4" stroke="${P.fond}" stroke-width="3" stroke-linecap="round"/>
  `),
  etal: svg('Un étal de marché sous un auvent : un panier d’œufs, des vêtements pliés et une étiquette de prix', `
    <rect width="320" height="200" fill="${P.fond}"/>
    <rect y="160" width="320" height="40" fill="${P.sable}"/>
    <rect x="36" y="56" width="6" height="104" fill="${P.boisFonce}"/><rect x="278" y="56" width="6" height="104" fill="${P.boisFonce}"/>
    <path d="M24 60L296 60L284 30L36 30z" fill="${P.brique}"/>
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${44 + i * 34} 30h17l-3 30h-17z" fill="${P.fond}"/>`).join('')}
    <rect x="30" y="118" width="260" height="12" fill="${P.bois}"/><rect x="40" y="130" width="240" height="30" fill="${P.boisFonce}"/>
    <path d="M62 118q0 -26 40 -26q40 0 40 26z" fill="${P.bois}"/>
    ${[[78, 104], [92, 98], [106, 100], [120, 104], [86, 110], [100, 108], [114, 110]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="9" fill="#ffffff" stroke="${P.sable}"/>`).join('')}
    <path d="M62 118h80" stroke="${P.boisFonce}" stroke-width="2"/>
    <rect x="170" y="104" width="70" height="14" rx="2" fill="${P.emeraude}"/><rect x="174" y="90" width="62" height="14" rx="2" fill="${P.clair}"/>
    <rect x="178" y="78" width="54" height="12" rx="2" fill="${P.or}"/>
    <path d="M246 96l20 -8l6 14l-20 8z" fill="${P.fond}" stroke="${P.petrole}" stroke-width="1.5"/><circle cx="251" cy="99" r="2" fill="${P.petrole}"/>
  `),
  lettre: svg('Un bureau avec une enveloppe ouverte, une feuille à lignes, un stylo et un encrier', `
    <rect width="320" height="200" fill="${P.mur}"/>
    <rect y="150" width="320" height="50" fill="${P.bois}"/><rect y="150" width="320" height="6" fill="${P.boisFonce}"/>
    ${arc(250, 20, 44, 70, P.clair)}<path d="M272 26v64M250 58h44" stroke="${P.fond}" stroke-width="3"/>
    <path d="M40 176l14 -60h112l-14 60z" fill="${P.fond}" stroke="${P.petrole}" stroke-width="1.5"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${60 - i * 2} ${130 + i * 8}h${86}" stroke="${P.clair}" stroke-width="2"/>`).join('')}
    <rect x="176" y="128" width="84" height="50" fill="${P.or}"/><path d="M176 128l42 30l42 -30" fill="none" stroke="${P.boisFonce}" stroke-width="2"/>
    <path d="M176 128l42 -24l42 24z" fill="#ffffff" stroke="${P.boisFonce}" stroke-width="1.5"/>
    <path d="M190 112h56" stroke="${P.clair}" stroke-width="2"/>
    <path d="M150 104l40 -40l6 6l-40 40z" fill="${P.emeraude}"/><path d="M150 104l-4 10l10 -4z" fill="${P.petrole}"/>
    <rect x="96" y="96" width="26" height="22" rx="4" fill="${P.petrole}"/><rect x="102" y="88" width="14" height="10" fill="${P.petrole}"/>
  `),
  nuit: svg('Un ciel de nuit au-dessus des toits : un croissant de lune et des étoiles', `
    <rect width="320" height="200" fill="${P.petrole}"/>
    <path d="M232 34a30 30 0 1 0 22 52a24 24 0 1 1 -22 -52z" fill="${P.or}"/>
    ${[[60, 40], [110, 26], [150, 60], [190, 30], [290, 100], [40, 90], [100, 80]].map(([x, y]) => `<path d="M${x} ${y - 7}L${x + 2} ${y - 2}L${x + 7} ${y}L${x + 2} ${y + 2}L${x} ${y + 7}L${x - 2} ${y + 2}L${x - 7} ${y}L${x - 2} ${y - 2}z" fill="${P.fond}"/>`).join('')}
    <rect x="0" y="140" width="320" height="60" fill="${P.emeraude}"/>
    <rect x="20" y="120" width="70" height="80" fill="${P.mur}"/><rect x="100" y="132" width="60" height="68" fill="${P.sable}"/>
    <rect x="170" y="112" width="80" height="88" fill="${P.mur}"/><rect x="260" y="128" width="50" height="72" fill="${P.sable}"/>
    ${arc(40, 140, 20, 34, P.or)}${arc(120, 150, 18, 30, P.or)}${arc(198, 132, 24, 40, P.or)}${arc(276, 146, 18, 30, P.or)}
  `),
  ville: svg('Une ville : des maisons à arcs et une tour avec une grande horloge', `
    <rect width="320" height="200" fill="${P.fond}"/>
    <rect y="170" width="320" height="30" fill="${P.sable}"/>
    <rect x="136" y="40" width="48" height="130" fill="${P.mur}" stroke="${P.petrole}" stroke-width="2"/>
    <path d="M130 42L160 14L190 42z" fill="${P.emeraude}"/>
    <circle cx="160" cy="70" r="16" fill="${P.fond}" stroke="${P.petrole}" stroke-width="3"/>
    <path d="M160 70V60M160 70h8" stroke="${P.petrole}" stroke-width="2.5" stroke-linecap="round"/>
    ${arc(150, 120, 20, 50, P.petrole)}
    <rect x="16" y="110" width="100" height="60" fill="${P.sable}"/><rect x="204" y="100" width="100" height="70" fill="${P.sable}"/>
    ${arc(30, 128, 22, 42, P.emeraude)}${arc(72, 128, 22, 42, P.emeraude)}${arc(220, 120, 22, 50, P.emeraude)}${arc(264, 120, 22, 50, P.emeraude)}
    <rect x="16" y="104" width="100" height="8" fill="${P.or}"/><rect x="204" y="94" width="100" height="8" fill="${P.or}"/>
  `),
  classe: svg('Une salle de classe : un tableau avec des lignes d’écriture, un bureau avec des livres et une fenêtre en arc', `
    <rect width="320" height="200" fill="${P.mur}"/>
    <rect y="168" width="320" height="32" fill="${P.sable}"/>
    <rect x="30" y="26" width="170" height="96" rx="4" fill="${P.petrole}" stroke="${P.boisFonce}" stroke-width="6"/>
    ${[0, 1, 2].map((i) => `<path d="M${180 - i * 12} ${50 + i * 24}h${-110 + i * 18}" stroke="${P.fond}" stroke-width="3" stroke-linecap="round"/>`).join('')}
    <rect x="40" y="122" width="150" height="6" fill="${P.boisFonce}"/><rect x="60" y="116" width="14" height="6" rx="2" fill="${P.fond}"/>
    ${arc(240, 26, 50, 80, P.clair)}<path d="M265 32v74M240 66h50" stroke="${P.fond}" stroke-width="3"/>
    <rect x="200" y="132" width="110" height="10" fill="${P.bois}"/><rect x="210" y="142" width="8" height="34" fill="${P.boisFonce}"/><rect x="292" y="142" width="8" height="34" fill="${P.boisFonce}"/>
    <rect x="222" y="112" width="40" height="8" fill="${P.emeraude}"/><rect x="226" y="104" width="34" height="8" fill="${P.or}"/><rect x="224" y="120" width="42" height="12" fill="${P.brique}"/>
    <path d="M276 132l18 -26l5 3l-18 26z" fill="${P.petrole}"/>
  `),
};
