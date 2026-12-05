// Les cinq châteaux du parcours : un par niveau, de plus en plus précieux.
// Dessins originaux façon affiche : une forteresse à arcs outrepassés (sable, bois, pierre, or, lumière),
// faite de formes simples (aucune image extérieure). teinte = couleur du niveau dans l'interface.
export const CHATEAUX = {
  A: { cle: 'sable', nom: 'Château de sable', sous: 'Les lettres : lire et écrire', teinte: '#a8721f',
    ciel: ['#fbeed6', '#f2cf95'], astre: '#fff7e6', sol: ['#e8c07f', '#d9a95e'], mur: '#e5b86f', ombre: '#c99550', detail: '#94621f', haut: 'pointes', matiere: 'grains' },
  B: { cle: 'bois', nom: 'Château en bois', sous: 'Les bases (Tome 1)', teinte: '#8a4f28',
    ciel: ['#eef1e6', '#d2dfc2'], astre: '#fbfaf2', sol: ['#9fb381', '#7e9862'], mur: '#b07745', ombre: '#87552e', detail: '#55321a', haut: 'pieux', matiere: 'planches' },
  C: { cle: 'pierre', nom: 'Château en pierre', sous: 'Tome 2', teinte: '#46596c',
    ciel: ['#e8eef5', '#c5d2e2'], astre: '#f8fafd', sol: ['#9cad9c', '#7f937f'], mur: '#b4bdc7', ombre: '#8893a1', detail: '#47525f', haut: 'creneaux', matiere: 'blocs' },
  D: { cle: 'or', nom: 'Château en or', sous: 'Tome 3', teinte: '#9a6d00',
    ciel: ['#18245e', '#3a3b8c'], astre: '#f5e6ae', sol: ['#2a2d68', '#1d2052'], mur: '#e7b941', ombre: '#b98a1f', detail: '#6e4c05', haut: 'pointes', matiere: 'frise', dome: true, etoiles: true },
  E: { cle: 'lumiere', nom: 'Château de lumière', sous: 'Tome 4 : la fin du parcours', teinte: '#97781f',
    ciel: ['#fffaf0', '#f6dc9c'], astre: '#ffffff', sol: ['#f7eacb', '#eed7a0'], mur: '#fffdf8', ombre: '#ecdfbd', detail: '#c8a24a', haut: 'pointes', matiere: 'frise', dome: true, rayons: true, trait: true },
};

let compteur = 0;
const f = (n) => +n.toFixed(1);
const poly = (...pts) => `M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}z`;
// Couronnement : n éléments répartis sur [x, x + l], posés sur la ligne y.
function couronne(type, x, l, y, n) {
  const w = l / n; let d = '';
  for (let i = 0; i < n; i++) {
    const a = x + i * w;
    if (type === 'creneaux') d += i % 2 ? '' : poly([a, y], [a, y - 10], [a + w * 1.6, y - 10], [a + w * 1.6, y]);
    else if (type === 'pieux') d += poly([a + 1, y], [a + 1, y - 9], [a + w / 2, y - 17], [a + w - 1, y - 9], [a + w - 1, y]);
    else d += poly([a + 1, y], [a + 1, y - 5], [a + w / 2, y - 12], [a + w - 1, y - 5], [a + w - 1, y]);
  }
  return d;
}
// Arc outrepassé (« en fer à cheval ») : largeur l, pieds en y, rayon un peu plus grand que la demi-largeur.
const arc = (cx, y, l, ht) => `M${f(cx - l / 2)} ${y}V${f(y - ht)}A${f(l * 0.56)} ${f(l * 0.56)} 0 1 1 ${f(cx + l / 2)} ${f(y - ht)}V${y}z`;
// Étoile à huit branches (carré + carré tourné), motif de la frise
const etoile = (cx, cy, r) => {
  const c = (k) => [cx + r * Math.cos(k), cy + r * Math.sin(k)];
  return poly(c(0), c(Math.PI / 2), c(Math.PI), c(1.5 * Math.PI)) + poly(c(Math.PI / 4), c(0.75 * Math.PI), c(1.25 * Math.PI), c(1.75 * Math.PI));
};

const MATIERES = {
  grains: (c) => `<pattern id="§m" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="${c.detail}" opacity=".35"/><circle cx="6.5" cy="6" r=".7" fill="${c.detail}" opacity=".3"/></pattern>`,
  planches: (c) => `<pattern id="§m" width="9" height="40" patternUnits="userSpaceOnUse"><path d="M8.5 0v40M0 22h3" stroke="${c.detail}" stroke-width="1.1" opacity=".35"/></pattern>`,
  blocs: (c) => `<pattern id="§m" width="22" height="12" patternUnits="userSpaceOnUse"><path d="M0 .5h22M0 6.5h22M11 .5v6M0 6.5v6M22 6.5v6" stroke="${c.detail}" stroke-width=".9" fill="none" opacity=".35"/></pattern>`,
  frise: () => '',
};

// Code SVG d'un château (chaînes fixes uniquement : aucune donnée de l'utilisateur).
export function svgChateau(module) {
  const c = CHATEAUX[module], id = `ch${++compteur}`, sol = 252;
  // Volumes : deux tours légèrement effilées, la courtine, le donjon central
  const tourG = poly([64, sol], [136, sol], [130, 104], [70, 104]), tourD = poly([264, sol], [336, sol], [330, 104], [270, 104]);
  const mur = poly([134, sol], [266, sol], [266, 170], [134, 170]), donjon = poly([156, sol], [244, sol], [238, 80], [162, 80]);
  const ombres = poly([100, sol], [136, sol], [130, 104], [100, 104]) + poly([300, sol], [336, sol], [330, 104], [300, 104]) + poly([200, sol], [244, sol], [238, 80], [200, 80]);
  const corps = tourG + tourD + mur + donjon;
  const haut = couronne(c.haut, 70, 60, 104, 4) + couronne(c.haut, 270, 60, 104, 4) + couronne(c.haut, 136, 20, 170, 2) + couronne(c.haut, 244, 20, 170, 2) + (c.dome ? '' : couronne(c.haut, 162, 76, 80, 5));
  const corniches = poly([67, 104], [133, 104], [133, 110], [67, 110]) + poly([267, 104], [333, 104], [333, 110], [267, 110]) + poly([159, 80], [241, 80], [241, 86], [159, 86]);
  const fenetres = arc(100, 150, 12, 8) + arc(300, 150, 12, 8) + arc(100, 200, 12, 8) + arc(300, 200, 12, 8) + arc(200, 142, 14, 9);
  const frise = c.matiere === 'frise' ? Array.from({ length: 5 }, (_, k) => etoile(172 + k * 14, 104, 5)).join('') : '';
  const trait = c.trait ? ` stroke="${c.detail}" stroke-width="1.4" stroke-linejoin="round"` : '';
  const motif = MATIERES[c.matiere](c).replaceAll('§', id);
  const etoiles = c.etoiles ? `<g fill="#fff">${[[34, 34, 1.3], [78, 62, 0.9], [120, 22, 1.1], [300, 30, 1.2], [352, 66, 0.9], [372, 20, 1.4], [250, 14, 0.8], [20, 96, 0.8], [388, 112, 1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" opacity=".85"/>`).join('')}</g>` : '';
  const rayons = c.rayons ? `<g stroke="${c.detail}" stroke-width="1.2" opacity=".35">${Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2; return `<path d="M${f(200 + Math.cos(a) * 104)} ${f(124 + Math.sin(a) * 104)}L${f(200 + Math.cos(a) * 190)} ${f(124 + Math.sin(a) * 190)}"/>`;
  }).join('')}</g>` : '';
  const dunes = c.cle === 'sable' ? `<path d="M30 272q40-8 80 0M220 280q50-9 100 0M140 292q30-6 60 0" stroke="${c.detail}" stroke-width="1.4" fill="none" opacity=".35" stroke-linecap="round"/>` : '';
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" class="dessin" aria-hidden="true" focusable="false">
<defs><linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.ciel[0]}"/><stop offset="1" stop-color="${c.ciel[1]}"/></linearGradient>
<linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sol[0]}"/><stop offset="1" stop-color="${c.sol[1]}"/></linearGradient>${motif}</defs>
<rect width="400" height="300" fill="url(#${id}c)"/>${etoiles}${rayons}
<circle cx="200" cy="124" r="96" fill="${c.astre}" opacity="${c.cle === 'or' ? 0.95 : 0.8}"/>
<path d="M0 238Q100 214 200 232T400 228V300H0z" fill="${c.sol[1]}" opacity=".55"/>
<path d="M0 ${sol}H400V300H0z" fill="url(#${id}s)"/>${dunes}
<path d="${corps}" fill="${c.mur}"${trait}/>${motif ? `<path d="${corps}" fill="url(#${id}m)"/>` : ''}
<path d="${ombres}" fill="${c.ombre}" opacity=".55"/>
${c.dome ? `<path d="M168 80A32 32 0 0 1 232 80z" fill="${c.mur}"${trait}/><path d="M200 48A32 32 0 0 1 232 80H200z" fill="${c.ombre}" opacity=".55"/><path d="M200 48V36" stroke="${c.detail}" stroke-width="2"/><circle cx="200" cy="33" r="3.2" fill="${c.detail}"/>` : ''}
<path d="${haut}" fill="${c.mur}"${trait}/>
<path d="${corniches}" fill="${c.detail}" opacity=".45"/>
${frise ? `<path d="${frise}" fill="${c.detail}" opacity=".75"/>` : ''}
<path d="${fenetres}" fill="${c.detail}" opacity=".85"/>
<path d="M172 ${sol}V188H228V${sol}" fill="none" stroke="${c.detail}" stroke-width="2.4" opacity=".7"/>
<path d="${arc(200, sol, 38, 30)}" fill="${c.detail}"/>
<path d="M0 ${sol}H400" stroke="${c.detail}" stroke-width="1" opacity=".25"/>
</svg>`;
}
