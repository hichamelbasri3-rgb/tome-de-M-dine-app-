// Les cinq châteaux du parcours : un par niveau, de plus en plus précieux.
// Dessins originaux, faits de formes simples (aucune image extérieure).
export const CHATEAUX = {
  A: { cle: 'sable', nom: 'Château de sable', sous: 'Les lettres : lire et écrire',
    ciel: ['#fff4d2', '#fde3a7'], sol: '#f0d595', mur: '#efd49a', ombre: '#d8b46a', toit: null, porte: '#9b7440', drapeau: '#e0533d', motif: 'grains' },
  B: { cle: 'bois', nom: 'Château en bois', sous: 'Les bases (Tome 1)',
    ciel: ['#eef7e6', '#d4ebc9'], sol: '#97c278', mur: '#c98f55', ombre: '#9d6838', toit: '#6e3a20', porte: '#4a2814', drapeau: '#2e6e5c', motif: 'planches' },
  C: { cle: 'pierre', nom: 'Château en pierre', sous: 'Tome 2',
    ciel: ['#eef3f9', '#d3dfee'], sol: '#93bb78', mur: '#bfc3cb', ombre: '#8f949e', toit: '#41557a', porte: '#3a3f4a', drapeau: '#c9473f', motif: 'briques' },
  D: { cle: 'or', nom: 'Château en or', sous: 'Tome 3',
    ciel: ['#fff6da', '#ffe08f'], sol: '#a7c97e', mur: '#f5c842', ombre: '#c8961a', toit: '#a8322f', porte: '#7a4a08', drapeau: '#1f4f8f', motif: 'reflets' },
  E: { cle: 'lumiere', nom: 'Château de lumière', sous: 'Tome 4 : la fin du parcours',
    ciel: ['#fffdf3', '#fbe7ad'], sol: '#fff1c4', mur: '#fffdf7', ombre: '#efdfb4', toit: '#f3cf63', porte: '#e2bd59', drapeau: '#f7cc47', motif: 'rayons' },
};

const MOTIFS = {
  grains: (c) => `<pattern id="§m" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="${c.ombre}"/><circle cx="5.5" cy="5" r=".7" fill="${c.ombre}"/></pattern>`,
  planches: (c) => `<pattern id="§m" width="7" height="12" patternUnits="userSpaceOnUse"><path d="M6.5 0v12M0 6h2" stroke="${c.ombre}" stroke-width="1.1"/></pattern>`,
  briques: (c) => `<pattern id="§m" width="16" height="9" patternUnits="userSpaceOnUse"><path d="M0 .5h16M0 5h16M8 .5v4.5M0 5v4M16 5v4" stroke="${c.ombre}" stroke-width=".9" fill="none"/></pattern>`,
  reflets: () => `<pattern id="§m" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="3" height="14" fill="#fff" opacity=".45"/></pattern>`,
  rayons: () => '',
};

let compteur = 0;
const rect = (x, y, l, ht) => `M${x} ${y}h${l}v${ht}h${-l}z`;
const creneaux = (x, l, y, n) => { // n merlons répartis sur la largeur
  const m = l / (2 * n - 1); let d = '';
  for (let i = 0; i < n; i++) d += rect(+(x + i * 2 * m).toFixed(1), y - 7, +m.toFixed(1), 8);
  return d;
};
const toit = (x, l, y, ht) => `M${x - 4} ${y}L${x + l / 2} ${y - ht}L${x + l + 4} ${y}z`;
const fenetre = (x, y) => `M${x} ${y + 9}v-5a3 3 0 0 1 6 0v5z`;

// Renvoie le code SVG d'un château (chaînes fixes uniquement : aucune donnée de l'utilisateur).
export function svgChateau(module) {
  const c = CHATEAUX[module];
  const id = `ch${++compteur}`;
  const corps = rect(28, 60, 34, 78) + rect(138, 60, 34, 78) + rect(58, 92, 84, 46) + rect(80, 40, 40, 98);
  const ombres = rect(52, 60, 10, 78) + rect(162, 60, 10, 78) + rect(110, 40, 10, 98);
  const haut = c.toit
    ? `<path d="${toit(28, 34, 60, 30) + toit(138, 34, 60, 30) + toit(80, 40, 40, 34)}" fill="${c.toit}"/>`
    : `<path d="${creneaux(28, 34, 60, 3) + creneaux(138, 34, 60, 3) + creneaux(80, 40, 40, 3)}" fill="${c.mur}"/>`;
  const mat = c.toit ? 6 : 40;
  const rayons = c.motif === 'rayons'
    ? `<g stroke="#f7d774" stroke-width="5" opacity=".5" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => {
      const a = (i / 12) * Math.PI * 2; return `<path d="M${100 + Math.cos(a) * 52} ${78 + Math.sin(a) * 52}L${100 + Math.cos(a) * 88} ${78 + Math.sin(a) * 88}"/>`;
    }).join('')}</g><g fill="#f3c94a">${[[30, 26], [170, 30], [16, 80], [184, 86]].map(([x, y]) => `<path d="M${x} ${y - 6}l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z"/>`).join('')}</g>`
    : '';
  const motif = MOTIFS[c.motif](c).replaceAll('§', id);
  return `<svg viewBox="0 -16 200 166" class="dessin" aria-hidden="true" focusable="false">
<defs><linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.ciel[0]}"/><stop offset="1" stop-color="${c.ciel[1]}"/></linearGradient>${motif}</defs>
<rect y="-16" width="200" height="166" fill="url(#${id}c)"/>${rayons}
<path d="M0 150V136Q100 116 200 136V150z" fill="${c.sol}"/>
<path d="M100 ${mat}v-20" stroke="${c.porte}" stroke-width="2"/><path d="M101 ${mat - 20}h18l-5 5 5 5h-18z" fill="${c.drapeau}"/>
<path d="${corps}" fill="${c.mur}"${c.motif === 'rayons' ? ` stroke="${c.ombre}" stroke-width="1.5"` : ''}/>${motif ? `<path d="${corps}" fill="url(#${id}m)" opacity=".8"/>` : ''}
<path d="${ombres}" fill="${c.ombre}" opacity=".45"/>${haut}
<path d="${creneaux(58, 22, 92, 2) + creneaux(120, 22, 92, 2)}" fill="${c.mur}"/>
<path d="M90 138v-18a10 10 0 0 1 20 0v18z" fill="${c.porte}"/>
<path d="${fenetre(42, 80) + fenetre(152, 80) + fenetre(97, 62)}" fill="${c.porte}" opacity=".85"/>
</svg>`;
}
