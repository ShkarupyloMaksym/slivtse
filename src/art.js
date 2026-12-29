/* ---------- малюнок: вікно з німецьким містечком; змінюється за часом доби й порою року, рослина росте разом із загальним прогресом ---------- */
function scene() {
  const grown = average(opened());
  const d = new Date(), h = d.getHours(), m = d.getMonth();
  const part = h >= 5 && h < 11 ? 'morning' : h >= 11 && h < 17 ? 'day' : h >= 17 && h < 22 ? 'evening' : 'night';
  const winter = m === 11 || m < 2, autumn = m > 7 && m < 11, dark = part === 'evening' || part === 'night';
  const [s1, s2, ball, bx, by, far] = { morning: ['#f9cf9c', '#fdeccb', '#f3a24c', 128, 150, '#d9cfa8'], day: ['#a9d3e2', '#e6f1e4', '#f7c95c', 330, 92, '#bcd0b0'], evening: ['#3f5a86', '#f0a56c', '#f28b46', 176, 172, '#8b7f97'], night: ['#16243f', '#3c5078', '#f6ecd0', 324, 96, '#41527a'] }[part];
  const near = winter ? (dark ? '#b9c6da' : '#f2f5f4') : autumn ? (dark ? '#8a6a45' : '#d3a962') : dark ? '#3f6650' : '#94b880';
  const wood = autumn ? '#d9813f' : winter ? '#6f8f80' : dark ? '#2f5a45' : '#5c9a68', lit = dark ? '#ffd977' : '#7fa0ad', snow = winter ? '#ffffff' : '';
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`, l = (d, s, w, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  // будиночок: x, низ, ширина, висота стіни, висота даху, стіна, дах, фахверк
  const house = (x, y, w, hh, rr, wall, roof, beams) => p(`M${x} ${y}v${-hh}h${w}v${hh}z`, wall) + p(`M${x + w * .62} ${y}v${-hh}h${w * .38}v${hh}z`, '#000', 'opacity=".07"')
    + p(`M${x} ${y - hh}h${w}L${x + w / 2} ${y - hh - rr}z`, beams ? wall : roof) + (beams ? l(`M${x} ${y - hh}h${w}M${x} ${y - hh / 2}h${w}M${x + w / 2} ${y - hh - rr}v${rr + hh / 2}M${x} ${y}V${y - hh}M${x + w} ${y}V${y - hh}M${x + 1} ${y - hh / 2}l${w / 2 - 1} ${-hh / 2}l${w / 2 - 1} ${hh / 2}`, '#7a4a2c', 2.4) : '')
    + l(`M${x - 4} ${y - hh + 2}L${x + w / 2} ${y - hh - rr - 1}L${x + w + 4} ${y - hh + 2}`, snow || roof, 5.5)
    + [.2, .62].map(k => `<rect x="${x + w * k}" y="${y - hh * .42}" width="${w * .2}" height="${hh * .26}" rx="1.5" fill="${lit}"/>`).join('');
  const tree = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${l('M0 0v-16', '#7a4a2c', 4)}${winter ? p('M-15-10 0-52l15 42z', wood) + p('M-8-30 0-52l8 22c-5 3-11 3-16 0z', '#fff') : `<circle cy="-28" r="16" fill="${wood}"/><circle cx="6" cy="-24" r="9" fill="#000" opacity=".08"/>`}</g>`;
  const dots = (n, f) => Array.from({ length: n }, (_, i) => f((i * 73 + 29) % 330 + 76, (i * 47 + 13) % 200 + 46, i)).join('');
  const n = 3 + Math.floor(grown * .11), hp = 34 + n * 9;
  let leaves = '';
  for (let i = 0; i < n; i++) {
    const y = 262 - 22 - i * (hp - 14) / n, s = i % 2 ? 1 : -1, k = 1.05 - i * .04;
    leaves += `<g transform="translate(${362 + s * 2} ${y}) scale(${s * k} ${k})">${p('M0 0C8-24 34-30 54-22 46-2 22 8 0 0z', i % 3 ? '#3f7d57' : '#5c9a68')}${p('M0 0C18-8 34-14 54-22 46-2 22 8 0 0z', '#1f4d3a', 'opacity=".16"')}${l('M2-1C18-8 34-14 48-20', '#1f4d3a', 1.8, 'opacity=".4"')}</g>`;
  }
  const flower = grown >= 60 ? [0, 72, 144, 216, 288].map(a => `<circle cx="362" cy="${262 - hp - 13}" r="8" fill="#f3b7a6" transform="rotate(${a} 362 ${262 - hp - 4})"/>`).join('') + `<circle cx="362" cy="${262 - hp - 4}" r="6" fill="#f6c65b"/>` : '';
  const ny = fest(), show = ny && dark && ['12-31', '01-01'].includes(mmdd());
  return `<svg class="scene" viewBox="0 0 480 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Кіт на підвіконні дивиться на німецьке містечко за вікном">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>
<linearGradient id="cur" x1="0" x2="1"><stop offset="0" stop-color="#fff6e2"/><stop offset="1" stop-color="#ead7ae"/></linearGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#ffe3a0" stop-opacity=".75"/><stop offset="1" stop-color="#ffe3a0" stop-opacity="0"/></radialGradient>
<pattern id="wall" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M12 24c0-7 4-10 8-11 0 6-3 10-8 11zM12 24c0-7-4-10-8-11 0 6 3 10 8 11zM12 34V22M34 8c0-5 3-7 6-8M34 46c0-7 4-10 8-11" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="2"/></pattern>
<clipPath id="pane"><rect x="66" y="40" width="348" height="284"/></clipPath></defs>
<path fill="${part === 'night' ? '#183d2e' : '#1f4d3a'}" d="M0 0h480v400H0z"/><path fill="url(#wall)" d="M0 0h480v400H0z"/>
<rect x="50" y="24" width="380" height="304" rx="12" fill="#fffaf0"/><rect x="66" y="40" width="348" height="284" fill="url(#sky)"/>
<g clip-path="url(#pane)">
${part === 'night' ? dots(20, (x, y, i) => `<circle cx="${x}" cy="${y * .62 + 14}" r="${1 + i % 3 * .6}" fill="#fff" opacity=".85"/>`) : ''}
<circle cx="${bx}" cy="${by}" r="74" fill="url(#glow)"/>${part === 'night' ? `<path d="M${bx - 6} ${by - 26}a27 27 0 1 0 24 40a24 24 0 0 1-24-40z" fill="${ball}"/>` : `<circle cx="${bx}" cy="${by}" r="32" fill="${ball}"/>`}
${part !== 'night' ? `<g class="cloud" fill="#fff" opacity="${dark ? .28 : .8}"><path d="M250 92a15 15 0 0 1 4-29 22 22 0 0 1 41-4 17 17 0 0 1 21 33z"/><path d="M92 82a10 10 0 0 1 3-19 15 15 0 0 1 28-3 12 12 0 0 1 14 22z"/></g>` : ''}
${show ? boom() : ''}
${p('M60 232c50-44 98-38 150-8s120 6 210-30v140H60z', far)}
${house(84, 268, 40, 40, 26, '#f6e6c6', '#b5533c', 1)}${house(128, 270, 34, 52, 22, '#e9b98a', '#8f3f30')}
${p('M176 268v-84h26v84z', '#efe0c2')}${p('M172 186l17-50 17 50z', '#3f6f66')}${snow ? p('M180 162l9-26 9 26c-6 3-12 3-18 0z', '#fff') : ''}<circle cx="189" cy="202" r="6" fill="${lit}"/>${l('M189 136v-10M185 130h8', '#f6c65b', 2)}
${house(212, 270, 46, 44, 30, '#fdf3dc', '#b5533c', 1)}${house(262, 268, 34, 36, 22, '#cfdcc4', '#7a4a2c')}${house(300, 270, 44, 50, 28, '#f3d3b0', '#b5533c', 1)}${house(350, 268, 40, 38, 24, '#f6e6c6', '#8f3f30')}
${p('M60 262c60-14 120 6 178 2s110-14 182 0v70H60z', near)}${p('M60 290c80-18 150 2 220-4s90-8 140 0v48H60z', '#000', 'opacity=".06"')}
${tree(78, 286, .9)}${tree(276, 282, .75)}${tree(402, 288, 1.05)}
${winter ? `<g class="snow" fill="#fff">${dots(26, (x, y, i) => `<circle cx="${x}" cy="${y}" r="${1.6 + i % 3 * .7}"/>`)}</g>` : ''}
</g>
<path d="M233 40h14v284h-14zM66 128h348v9H66z" fill="#fffaf0"/><path d="M66 40h348v5H66zM66 137h167v3H66zM247 137h167v3H247z" fill="#1f4d3a" opacity=".12"/>
${dark || ny ? `<g>${l('M58 40c60 26 120 26 182 6 60 20 122 20 182-6', '#22332b', 2)}${[[88, 51], [128, 60], [170, 60], [210, 53], [270, 55], [312, 60], [354, 58], [394, 49]].map(([x, y], i) => ny ? twinkle(x, y + 6, i) : `<circle cx="${x}" cy="${y + 7}" r="15" fill="url(#glow)"/><circle cx="${x}" cy="${y + 6}" r="4.6" fill="#ffd977"/>`).join('')}</g>` : ''}
<rect x="22" y="12" width="436" height="8" rx="4" fill="#8a5a34"/><circle cx="22" cy="16" r="8" fill="#a9713f"/><circle cx="458" cy="16" r="8" fill="#a9713f"/>
${[1, -1].map(s => `<g transform="${s < 0 ? 'translate(480) scale(-1 1)' : ''}">${p('M30 18h66c2 70-12 128-40 176 14 40 20 88 18 136H30z', 'url(#cur)')}${l('M46 20c2 70-2 120-6 172M62 20c2 66-4 116-16 170M80 20c0 60-10 112-30 170M42 208c4 40 4 80 2 120M56 208c6 40 8 80 6 120', '#cdb27c', 2, 'opacity=".55"')}${p('M28 184h32c4 6 4 14 0 20H28z', '#ec8a3c')}</g>`).join('')}
${p('M14 320h452v24H14z', '#fffaf0')}${p('M14 340h452v16H14z', '#dcc79c')}${p('M40 356h400v7H40z', '#000', 'opacity=".16"')}
<rect x="88" y="299" width="116" height="21" rx="4" fill="#2b6596"/><path d="M96 304h108v11H96z" fill="#fffaf0"/>${l('M100 309h96', '#dcc79c', 1.5)}<rect x="98" y="279" width="98" height="20" rx="4" fill="#b23f3b"/><path d="M98 284h90v10H98z" fill="#fffaf0"/>${l('M104 289h80', '#dcc79c', 1.5)}<path d="M168 299v26l6-6 6 6v-26z" fill="#f6c65b"/>
<g fill="none" stroke="#fffaf0" stroke-width="4.5" stroke-linecap="round" class="steam" opacity=".9"><path d="M130 216c-8-10 8-15 0-27M152 216c-8-10 8-15 0-27"/></g>
<path d="M168 240h10a13 13 0 0 1 0 27h-13" fill="none" stroke="#3f7d57" stroke-width="7"/><path d="M108 228h64v32a20 20 0 0 1-20 20h-24a20 20 0 0 1-20-20z" fill="#5c9a68"/><path d="M156 228h16v32a20 20 0 0 1-20 20h-6c7-4 10-12 10-20z" fill="#3f7d57"/><ellipse cx="140" cy="228" rx="32" ry="5" fill="#6b4226"/>${l('M120 248q6-6 12 0t12 0', '#fffaf0', 3)}
<g><path class="tail" d="M286 312c26 6 30 30 14 50" fill="none" stroke="#e08a3e" stroke-width="13" stroke-linecap="round"/>
${p('M222 322c-8-46 8-88 34-88s46 42 38 88z', '#ec9a4e')}${p('M270 322c12-26 10-62-6-86 22 8 36 46 30 86z', '#cf7027', 'opacity=".45"')}
${p('M228 214l4-32 18 15h14l18-15 4 32c2 20-12 32-29 32s-31-12-29-32z', '#ec9a4e')}${p('M233 190l3 14 9-6zM281 190l-3 14-9-6z', '#f3b7a6')}
${l('M250 199v11M257 197v14M264 199v11M240 262q17 8 34 0M237 282q20 9 40 0M238 302q20 8 40 0', '#b8611f', 4, 'opacity=".75"')}
${p('M228 322c0-10 10-14 20-12v12zM288 322c0-10-10-14-20-12v12z', '#f7c08a')}<rect x="237" y="240" width="40" height="7" rx="3.5" fill="#1f4d3a"/>${ny ? `<g transform="translate(220 184)">${hat()}</g>` : ''}</g>
${ny ? xmas() : `<path d="M362 262V${262 - hp}" stroke="#2c6a50" stroke-width="6" stroke-linecap="round"/>${leaves}${flower}`}
<path d="M326 258h72l-8 62h-56z" fill="#d9813f"/><path d="M378 258h20l-8 62h-19z" fill="#bd6a2c"/><rect x="319" y="248" width="86" height="17" rx="5" fill="#e79452"/>${l('M334 284q7-7 14 0t14 0 14 0', '#fdeccb', 3)}
</svg>`;
}

/* ---------- сад: кожне слово – рослина, що росте від насінини до квітки ---------- */
const PETAL = { der: '#4a8cc4', die: '#d2605a', das: '#6aa95a', '': '#f0a24e' };
function sprout(w) {
  const k = !w.n ? 0 : Math.min(6, 1 + Math.floor(pct(w) / 20)), top = [50, 40, 34, 27, 21, 17, 15][k], f = PETAL[w.art] || PETAL[''];
  const lf = (y, s, z) => `<path d="M22 ${y}c${3 * s * z}-${9 * z} ${11 * s * z}-${11 * z} ${15 * s * z}-${9 * z}c${-2 * s * z} ${8 * z} ${-9 * s * z} ${11 * z} ${-15 * s * z} ${9 * z}z" fill="${s > 0 ? '#5c9a68' : '#3f7d57'}"/>`;
  const head = k < 4 ? '' : k === 4 ? `<path d="M22 ${top - 9}c6 4 6 11 0 13-6-2-6-9 0-13z" fill="${f}"/><path d="M17 ${top + 1}c2 5 8 5 10 0l-5 2z" fill="#3f7d57"/>`
    : [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="22" cy="${top - (k === 6 ? 8 : 5.5)}" rx="${k === 6 ? 4.4 : 3.4}" ry="${k === 6 ? 7 : 5}" fill="${f}" transform="rotate(${a} 22 ${top})"/>`).join('') + `<circle cx="22" cy="${top}" r="${k === 6 ? 4.6 : 3.4}" fill="#f6c65b"/>`;
  return `<svg viewBox="0 0 44 58" aria-hidden="true"><ellipse cx="22" cy="53" rx="15" ry="4.5" fill="#8a5a34"/><ellipse cx="22" cy="51.6" rx="11" ry="2.6" fill="#a9713f"/>${k ? `<path d="M22 51V${top}" stroke="#3f7d57" stroke-width="2.6" stroke-linecap="round"/>` : '<ellipse cx="22" cy="49.5" rx="3.4" ry="2.4" fill="#e8c98f"/>'}${k === 1 ? lf(42, 1, .6) + lf(42, -1, .6) : ''}${k > 1 ? lf(46, 1, .9) + lf(43, -1, .9) : ''}${k > 2 ? lf(37, 1, .75) + lf(34, -1, .7) : ''}${head}</svg>`;
}

/* ---------- кіт ---------- */
const FUR = '#ec9a4e', FUR2 = '#b8611f';
const heartP = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6C-10-1-6-8 0-3.500 6-8 10-1 0 6z" fill="#d2605a"/>`;
// голова в полі 74×40; очі – три настрої: спокійний, радий, співчутливий
const catHead = `<path d="M13 17 16 1l15 9zM61 17 58 1 43 10z" fill="${FUR}"/><path d="M17 13l1.800-7.500 7.500 5zM57 13l-1.800-7.500-7.500 5z" fill="#f3b7a6"/>
<path d="M11 26C11 13 22 6 37 6s26 7 26 20c0 6-1 10-3 14H14c-2-4-3-8-3-14z" fill="${FUR}"/><path d="M50 9c8 3 13 9 13 17 0 6-1 10-3 14h-9c5-10 5-22-1-31z" fill="#cf7027" opacity=".28"/>
<path d="M30 7.500v6M37 6.500v8M44 7.500v6M12 25l7 1M13 31l6-1M62 25l-7 1M61 31l-6-1" fill="none" stroke="${FUR2}" stroke-width="2.600" stroke-linecap="round"/>
<path d="M25 40c-2-9 4-14 12-14s14 5 12 14z" fill="#fbdcb8"/><path d="M34 28.500h6l-3 3.200z" fill="#b23f3b"/><path d="M37 31v2.500q-3 3.500-6 .8M37 33.500q3 3.500 6 .8" fill="none" stroke="#6b4226" stroke-width="1.800" stroke-linecap="round"/>
<g class="m idle"><ellipse cx="25.500" cy="22.500" rx="3.300" ry="4.200" fill="#22332b"/><ellipse cx="48.500" cy="22.500" rx="3.300" ry="4.200" fill="#22332b"/><circle cx="26.700" cy="20.900" r="1.200" fill="#fff"/><circle cx="49.700" cy="20.900" r="1.200" fill="#fff"/></g>
<g class="m yes"><path d="M20.500 24q5-6.500 10 0M43.500 24q5-6.500 10 0" fill="none" stroke="#22332b" stroke-width="2.800" stroke-linecap="round"/><circle cx="19" cy="30" r="3" fill="#f3a08c"/><circle cx="55" cy="30" r="3" fill="#f3a08c"/></g>
<g class="m no"><ellipse cx="25.500" cy="24" rx="2.800" ry="3.400" fill="#22332b"/><ellipse cx="48.500" cy="24" rx="2.800" ry="3.400" fill="#22332b"/><path d="M20 18.500l8-2.500M54 18.500l-8-2.500" fill="none" stroke="#22332b" stroke-width="2.400" stroke-linecap="round"/></g>`;
const paw = (x, y) => `<rect x="${x}" y="${y}" width="16" height="13" rx="6.500" fill="#f3ab64"/><path d="M${x + 5.500} ${y + 7}v4M${x + 10.500} ${y + 7}v4" stroke="${FUR2}" stroke-width="1.600" stroke-linecap="round"/>`;
// виглядає з-за картки й відгукується на попередню відповідь
const catPeek = mood => `<svg class="cat ${mood}" viewBox="0 -14 74 64" aria-hidden="true">${mood === 'yes' ? `<g class="love">${heartP(fest() ? 8 : 62, -4, 1.100)}</g>` : ''}${catHead}${hat()}${paw(9, 34)}${paw(49, 34)}</svg>`;
// сидить і вітається
const catSit = (mood = 'yes') => `<svg class="kitty ${mood}" viewBox="0 0 120 132" aria-hidden="true"><ellipse cx="58" cy="125" rx="44" ry="6" fill="#000" opacity=".1"/><path class="tail2" d="M82 116c26 4 32-14 20-30" fill="none" stroke="#e08a3e" stroke-width="12" stroke-linecap="round"/>
<path d="M28 124c-8-36 2-72 30-72s38 36 30 72z" fill="${FUR}"/><path d="M66 53c18 6 28 38 22 71H72c6-24 6-50-6-71z" fill="#cf7027" opacity=".28"/><path d="M44 124c-4-22 2-42 14-42s18 20 14 42z" fill="#fbdcb8"/><path d="M30 92l9 1M29 102l9 0M86 92l-9 1M87 102l-9 0" stroke="${FUR2}" stroke-width="3.200" stroke-linecap="round"/>
<g transform="translate(6 10) scale(1.400)">${catHead}${hat()}</g><rect x="34" y="62" width="48" height="7" rx="3.500" fill="#1f4d3a"/><circle cx="58" cy="71" r="5" fill="#f6c65b"/><ellipse cx="44" cy="122" rx="11" ry="7" fill="#f3ab64"/><ellipse cx="72" cy="122" rx="11" ry="7" fill="#f3ab64"/></svg>`;
const LOGO = `<svg class="logo" viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="lg"><rect width="64" height="64" rx="16"/></clipPath></defs><g clip-path="url(#lg)"><path fill="#1f4d3a" d="M0 0h64v64H0z"/><circle cx="52" cy="13" r="6" fill="#f6c65b"/><g class="yes" transform="translate(9 9) scale(.620)">${catHead}</g><rect x="9" y="33" width="46" height="40" rx="8" fill="#fffaf0"/><g transform="translate(9 9) scale(.620)">${paw(8, 33)}${paw(50, 33)}</g><circle cx="30.500" cy="53" r="5.800" fill="none" stroke="#1f4d3a" stroke-width="4.200"/><path d="M37 46.500v13" stroke="#1f4d3a" stroke-width="4.200" stroke-linecap="round"/><circle cx="28" cy="42" r="2.300" fill="#ec8a3c"/><circle cx="35.500" cy="42" r="2.300" fill="#ec8a3c"/></g></svg>`;

/* ---------- дрібні малюнки ---------- */
const picBox = d => `<svg class="pic" viewBox="0 0 200 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${d}</svg>`;
// вогник для днів поспіль
const FLAME = picBox('<path d="M100 14c6 22 38 36 38 66 0 24-17 38-38 38s-38-14-38-38c0-16 9-24 16-34 2 9 6 13 11 14-3-18 1-34 11-46z" fill="#ec8a3c"/><path d="M101 62c3 12 18 18 18 34 0 13-9 21-19 21s-19-8-19-21c0-9 5-13 9-19 2 5 4 7 7 7-1-8 0-15 4-22z" fill="#f6c65b"/>');
const PHONES = picBox('<path d="M46 84V72a54 54 0 0 1 108 0v12" fill="none" stroke="#1f4d3a" stroke-width="12" stroke-linecap="round"/><rect x="32" y="70" width="30" height="46" rx="13" fill="#ec8a3c"/><rect x="138" y="70" width="30" height="46" rx="13" fill="#ec8a3c"/><path d="M84 104q9-12 0-24M100 112q17-20 0-40" fill="none" stroke="#5c9a68" stroke-width="8" stroke-linecap="round"/>');
// кіт із лійкою доглядає сад
const gardener = () => `<svg class="gardener" viewBox="0 0 230 140" aria-hidden="true"><circle cx="186" cy="38" r="22" fill="#f6c65b"/><path class="cloud" d="M150 66c-9 0-15-5-15-12s6-12 14-11c3-9 13-13 21-9 8-4 18 1 20 9 8 0 14 5 14 12s-6 11-14 11z" fill="#fff" opacity=".85"/>
<g fill="none" stroke="#2b6596" stroke-linecap="round"><path d="M20 92q-15 4-15 20" stroke="#8fc1e4" stroke-width="3" stroke-dasharray="1 8"/><path d="M27 88q-9 9-10 25" stroke="#8fc1e4" stroke-width="3" stroke-dasharray="1 8"/><path d="M66 92q12-20-8-20t-18 18" stroke-width="5"/></g><path d="M34 90h36l4 40H30z" fill="#4a8cc4"/><path d="M32 112 16 88l8-5 12 16z" fill="#2b6596"/><path d="M34 90h36l1 8H33z" fill="#2b6596"/>
<g class="kitty yes" transform="translate(66 4)">${catSit().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g></svg>`;
