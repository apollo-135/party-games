/* Original dark-mystery illustrations, drawn as inline SVG (no external images). */
(function () {
  let n = 0;
  const INK = '#09080d', GOLD = '#e8b54a', GOLD2 = '#ffd98a';
  const uid = () => 'a' + (++n) + Math.random().toString(36).slice(2, 6);
  const svg = (vb, body, cls) => `<svg class="${cls || 'art'}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">${body}</svg>`;

  // ---------- portrait frame ----------
  function frame(c1, c2, moon, inner, opt = {}) {
    const g = uid(), m = uid(), gl = uid();
    return svg('0 0 200 240', `
<defs>
 <radialGradient id="${g}" cx="50%" cy="36%" r="75%"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient>
 <radialGradient id="${m}" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="${moon}" stop-opacity="1"/><stop offset=".7" stop-color="${moon}" stop-opacity=".85"/><stop offset="1" stop-color="${moon}" stop-opacity="0"/></radialGradient>
 <radialGradient id="${gl}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${GOLD2}"/><stop offset=".5" stop-color="${GOLD}" stop-opacity=".7"/><stop offset="1" stop-color="${GOLD}" stop-opacity="0"/></radialGradient>
</defs>
<rect width="200" height="240" fill="url(#${g})"/>
${opt.noMoon ? '' : `<circle cx="100" cy="96" r="66" fill="url(#${m})"/><circle cx="100" cy="96" r="54" fill="${moon}" opacity=".9"/>`}
${stars()}
${inner.replace(/GLOW/g, `url(#${gl})`)}
<path d="M0 222 Q50 208 100 216 T200 212 V240 H0Z" fill="${INK}"/>
<rect x="5" y="5" width="190" height="230" rx="14" fill="none" stroke="${GOLD}" stroke-width="2.5"/>
<rect x="11" y="11" width="178" height="218" rx="10" fill="none" stroke="${GOLD}" stroke-width=".8" opacity=".6"/>
<path d="M88 5 L100 14 L112 5" fill="none" stroke="${GOLD}" stroke-width="2"/>`, 'art portrait');
  }
  const stars = () => [[28, 30], [170, 44], [40, 70], [160, 120], [24, 140], [182, 22]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 2 ? 1.2 : 1.8}" fill="#fff" opacity=".7"/>`).join('');
  // generic cloaked person standing on ground
  const body = (w = 44) => `<path d="M${100 - w} 230 C${100 - w} 182 ${100 - w * .5} 160 100 160 C${100 + w * .5} 160 ${100 + w} 182 ${100 + w} 230Z" fill="${INK}"/>`;
  const head = (y = 138, r = 21) => `<circle cx="100" cy="${y}" r="${r}" fill="${INK}"/>`;
  const hood = () => `<path d="M70 168 C70 120 84 104 100 104 C116 104 130 120 130 168 Z" fill="${INK}"/>`;
  const eyes = (y, c = GOLD2, dx = 8) => `<circle cx="${100 - dx}" cy="${y}" r="2.4" fill="${c}"/><circle cx="${100 + dx}" cy="${y}" r="2.4" fill="${c}"/>`;

  const WOLF = (fill, eye) => `
<path d="M150 232 C152 206 150 188 140 168 C136 158 136 150 136 140 L140 104 L124 126 L116 104 L106 128 C96 126 86 118 76 106 C70 98 62 92 56 92 C54 96 58 102 64 108 C60 110 56 112 58 116 C66 118 74 122 80 130 C88 144 96 154 98 168 C96 184 84 204 76 232Z" fill="${fill}"/>
<path d="M114 136 l9 -4 l-4 7z" fill="${eye}"/>
<path d="M92 170 l6 10 l4 -12 l5 12 l5 -11" fill="none" stroke="${fill === INK ? '#1c1a26' : '#b9b5c8'}" stroke-width="2"/>`;

  const R = {
    w: () => frame('#3a0d12', '#0c0507', '#f3e6c0', WOLF(INK, '#ff3b2f')),
    ww: () => frame('#2a2a3a', '#08080c', '#c9302c', WOLF('#ecebf3', '#c9302c')),
    v: () => frame('#2a2230', '#0b0910', '#efe1b8', body() + head() + `<path d="M150 232 L150 112" stroke="${INK}" stroke-width="6"/><path d="M138 120 V100 M150 120 V96 M162 120 V100 M138 120 H162" stroke="${INK}" stroke-width="5" fill="none"/>` + `<path d="M76 128 L124 128 L118 118 L82 118Z" fill="${INK}"/>`),
    s: () => frame('#1b1840', '#07061a', '#d9d4ff', hood() + body(48) + eyes(138, '#b6a8ff') + `<circle cx="100" cy="196" r="30" fill="GLOW"/><circle cx="100" cy="196" r="17" fill="#cfc4ff" opacity=".9"/><circle cx="94" cy="190" r="5" fill="#fff" opacity=".8"/><path d="M78 214 Q100 226 122 214 L118 222 Q100 230 82 222Z" fill="${INK}"/>`),
    wi: () => frame('#173326', '#050c08', '#d6f0c0', body() + head(142) + `<path d="M58 132 Q100 140 142 132 Q118 126 112 120 L96 62 Q92 56 86 64 L94 74 L84 122 Q74 128 58 132Z" fill="${INK}"/>` + eyes(144, '#9cff7a', 7) + `<path d="M136 190 h16 v-10 h-4 v-8 h-8 v8 h-4z M132 190 h24 l-2 34 h-20z" fill="${INK}"/><rect x="137" y="200" width="14" height="20" rx="3" fill="#8dff6a" opacity=".85"/><circle cx="144" cy="166" r="3" fill="#8dff6a" opacity=".7"/><circle cx="150" cy="156" r="2" fill="#8dff6a" opacity=".5"/>`),
    h: () => frame('#3a2410', '#0d0703', '#f2d39a', body() + head(140) + `<path d="M68 128 Q100 120 132 128 L124 122 L120 106 Q100 100 80 106 L76 122Z" fill="${INK}"/>` + `<path d="M150 228 Q178 160 150 96" fill="none" stroke="${INK}" stroke-width="6"/><path d="M150 96 L150 228" stroke="${GOLD}" stroke-width="1.2"/><path d="M60 170 L150 150" stroke="${INK}" stroke-width="3"/><path d="M146 146 l10 4 l-9 6z" fill="${GOLD}"/>`),
    c: () => frame('#4a1530', '#12040b', '#ffd0dd', `<path d="M96 168 C60 120 30 130 34 160 C46 150 58 156 64 176 C50 174 44 186 52 196 C66 186 82 186 96 182Z M104 168 C140 120 170 130 166 160 C154 150 142 156 136 176 C150 174 156 186 148 196 C134 186 118 186 104 182Z" fill="${INK}"/>` + body(36) + head(140, 19) + `<path d="M100 196 c-6-8-18-4-14 6 l14 12 l14-12 c4-10-8-14-14-6z" fill="#ff5a7a"/><path d="M132 120 Q150 150 132 180" fill="none" stroke="${GOLD}" stroke-width="2.5"/>`),
    g: () => frame('#14283a', '#04090e', '#cfe2f2', body(48) + head(136) + `<path d="M84 128 h32 v-10 q-16-10-32 0z" fill="${INK}"/><path d="M100 160 L134 172 V200 C134 216 120 226 100 234 C80 226 66 216 66 200 V172Z" fill="${INK}" stroke="${GOLD}" stroke-width="2.5"/><path d="M100 178 L104 192 L118 192 L107 200 L111 214 L100 206 L89 214 L93 200 L82 192 L96 192Z" fill="${GOLD}"/>`),
    e: () => frame('#2e2a22', '#0a0906', '#ece2c8', `<path d="M60 230 C60 190 72 168 96 164 C118 162 136 180 138 230Z" fill="${INK}"/><circle cx="92" cy="146" r="20" fill="${INK}"/><path d="M80 152 Q92 196 104 152Z" fill="#d9d3c4"/><path d="M146 230 L136 140 Q134 130 144 130" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>` + `<circle cx="86" cy="142" r="2" fill="${GOLD2}"/><circle cx="98" cy="142" r="2" fill="${GOLD2}"/>`),
    i: () => frame('#3a1a3e', '#0d050e', '#f0d8ff', body() + head(146) + `<path d="M78 136 Q60 100 44 112 Q62 116 82 130Z M100 128 Q100 84 96 74 Q108 92 112 128Z M122 136 Q140 100 156 112 Q138 116 118 130Z" fill="${INK}"/><circle cx="44" cy="112" r="5" fill="${GOLD}"/><circle cx="96" cy="74" r="5" fill="${GOLD}"/><circle cx="156" cy="112" r="5" fill="${GOLD}"/><path d="M90 156 q10 8 20 0" stroke="${GOLD2}" stroke-width="2" fill="none"/>` + eyes(144, GOLD2, 7)),
    f: () => frame('#40200a', '#0e0703', '#ffd49a', `<path d="M100 232 C70 232 62 210 66 190 C70 170 84 164 100 164 C116 164 130 170 134 190 C138 210 130 232 100 232Z" fill="${INK}"/><path d="M100 178 L70 150 L60 96 L86 128 L100 124 L114 128 L140 96 L130 150Z" fill="${INK}"/><path d="M80 142 l10 4 l-10 2z M120 142 l-10 4 l10 2z" fill="${GOLD2}"/><path d="M156 224 C190 214 186 176 166 170 C176 186 170 204 150 210Z" fill="${INK}"/>`),
    p: () => frame('#1d2a40', '#060910', '#dfe8ff', body() + head(138) + `<path d="M78 130 Q100 110 122 130 L118 120 Q100 106 82 120Z" fill="${INK}"/><path d="M40 156 L160 140" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle cx="62" cy="153" r="1.8" fill="${GOLD}"/><circle cx="78" cy="151" r="1.8" fill="${GOLD}"/><circle cx="94" cy="149" r="1.8" fill="${GOLD}"/>` + `<g fill="${GOLD}"><circle cx="150" cy="110" r="5"/><path d="M154 110 V88 l10 4" stroke="${GOLD}" stroke-width="2" fill="none"/><circle cx="40" cy="120" r="4"/><path d="M43 120 V102" stroke="${GOLD}" stroke-width="2"/><circle cx="168" cy="72" r="4"/><path d="M171 72 V56 l8 3" stroke="${GOLD}" stroke-width="2" fill="none"/></g>`),
    lg: () => frame('#30203a', '#0b070e', '#f6e2ff', body(34) + head(150, 19) + `<path d="M80 146 Q66 160 70 180 Q76 168 84 160Z M120 146 Q134 160 130 180 Q124 168 116 160Z" fill="${INK}"/><path d="M84 150 h12 v6 h-12z M104 150 h12 v6 h-12z" fill="${INK}"/><circle cx="96" cy="150" r="2" fill="${GOLD2}"/>` + `<path d="M140 196 v-14 h8 v14" stroke="${INK}" stroke-width="3" fill="none"/><rect x="134" y="196" width="20" height="24" rx="4" fill="${INK}"/><rect x="138" y="200" width="12" height="16" rx="2" fill="${GOLD}"/><circle cx="144" cy="208" r="16" fill="GLOW" opacity=".6"/>`),
    sh: () => frame('#3a3010', '#0c0a03', '#fff0c0', body() + head(138) + `<path d="M62 126 Q100 116 138 126 Q124 120 120 104 Q100 96 80 104 Q76 120 62 126Z" fill="${INK}"/><path d="M100 176 L105 190 L120 190 L108 199 L112 214 L100 205 L88 214 L92 199 L80 190 L95 190Z" fill="${GOLD}" stroke="#7a5a10" stroke-width="1"/>`)
  };

  // ---------- spy portraits ----------
  const SPY = {
    spy: () => frame('#4a0e10', '#0c0304', '#f4d9b0', `<path d="M48 230 C50 186 66 168 82 164 L100 196 L118 164 C134 168 150 186 152 230Z" fill="${INK}"/><path d="M82 164 L100 230 L118 164 L108 160 L100 176 L92 160Z" fill="#1c1a24"/>` + head(140, 22) + `<path d="M56 128 Q100 138 144 128 Q130 122 126 120 L122 96 Q100 88 78 96 L74 120 Q70 122 56 128Z" fill="${INK}"/><path d="M76 120 Q100 126 124 120 L124 114 Q100 120 76 114Z" fill="#c9302c"/><path d="M82 142 h14 l-2 6 h-10z M104 142 h14 l-2 6 h-10z M96 143 h8" fill="#1d1c22" stroke="${GOLD}" stroke-width="1.2"/><path d="M110 143 l4 -1" stroke="#fff" stroke-width="1.5"/>`),
    civ: () => frame('#1c2a30', '#05090b', '#e0ecef', body() + head(140) + `<path d="M76 128 Q100 116 124 128 L120 116 Q100 104 80 116Z" fill="${INK}"/>` + eyes(140, GOLD2, 7) + `<circle cx="146" cy="176" r="20" fill="none" stroke="${INK}" stroke-width="7"/><circle cx="146" cy="176" r="15" fill="GLOW"/><path d="M132 192 L114 214" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`),
    white: () => frame('#26262e', '#08080a', '#ffffff', `<path d="M56 230 C56 184 74 162 100 162 C126 162 144 184 144 230Z" fill="#e9e7ee"/><circle cx="100" cy="138" r="22" fill="#e9e7ee"/><path d="M90 130 q10-12 20 0 q0 8 -10 12 v6" stroke="${INK}" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="100" cy="155" r="2.6" fill="${INK}"/>`, { noMoon: false })
  };

  // ---------- taboo ----------
  const TABOO = {
    mascot: () => { const g = uid(); return svg('0 0 120 120', `<defs><radialGradient id="${g}" cx="45%" cy="38%" r="65%"><stop offset="0" stop-color="#3a1f22"/><stop offset="1" stop-color="#0c0607"/></radialGradient></defs><circle cx="60" cy="60" r="56" fill="url(#${g})" stroke="${GOLD}" stroke-width="3"/><path d="M38 46 q8-8 16 0 M66 46 q8-8 16 0" stroke="${GOLD2}" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="30" y="70" width="60" height="12" rx="6" fill="#1a0f10" stroke="${GOLD}" stroke-width="2"/>${[36, 44, 52, 60, 68, 76].map(x => `<rect x="${x}" y="72" width="4" height="8" fill="${GOLD}"/>`).join('')}<rect x="82" y="68" width="10" height="16" rx="3" fill="${GOLD}"/><circle cx="87" cy="88" r="4" fill="none" stroke="${GOLD}" stroke-width="2"/>`, 'art mascot'); },
    boom: () => svg('0 0 240 240', `<path d="M120 10 L138 78 L200 40 L162 100 L232 112 L166 138 L206 200 L140 168 L124 232 L104 168 L40 206 L76 140 L8 120 L74 98 L36 36 L100 76Z" fill="#c9302c" stroke="${GOLD}" stroke-width="5" stroke-linejoin="round"/><path d="M120 46 L132 92 L172 70 L148 108 L194 116 L150 132 L176 172 L134 150 L122 192 L108 150 L66 172 L90 134 L44 120 L90 106 L64 66 L106 90Z" fill="${GOLD}"/><text x="120" y="136" text-anchor="middle" font-family="Mitr,sans-serif" font-weight="700" font-size="40" fill="#2a0806">ตู้ม!</text>`, 'art boom'),
    trophy: () => svg('0 0 240 240', `${Array.from({ length: 12 }, (_, i) => `<path d="M120 110 L${120 + 130 * Math.cos(i * Math.PI / 6 - .1)} ${110 + 130 * Math.sin(i * Math.PI / 6 - .1)} L${120 + 130 * Math.cos(i * Math.PI / 6 + .1)} ${110 + 130 * Math.sin(i * Math.PI / 6 + .1)}Z" fill="${GOLD}" opacity=".18"/>`).join('')}<path d="M80 50 H160 V96 C160 126 142 142 120 144 C98 142 80 126 80 96Z" fill="${GOLD}"/><path d="M80 62 H58 C54 92 66 108 84 112 M160 62 H182 C186 92 174 108 156 112" fill="none" stroke="${GOLD}" stroke-width="8"/><rect x="112" y="142" width="16" height="30" fill="${GOLD}"/><rect x="86" y="172" width="68" height="16" rx="4" fill="${GOLD}"/><rect x="76" y="188" width="88" height="18" rx="4" fill="#b8892a"/><path d="M104 64 L110 104" stroke="#fff3c8" stroke-width="6" stroke-linecap="round" opacity=".7"/>`, 'art trophy')
  };

  // ---------- scenes ----------
  function village(day) {
    const s = uid(), sky = day ? ['#f6c77a', '#9ec7e6'] : ['#0b1230', '#2c3a78'], fill = day ? '#3d2f22' : INK, win = day ? '#6b5640' : GOLD;
    const houses = [[30, 70, 46], [110, 60, 56], [200, 76, 44], [300, 64, 60], [410, 72, 48], [500, 58, 54]];
    return svg('0 0 600 150', `<defs><linearGradient id="${s}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
<rect width="600" height="150" fill="url(#${s})"/>
${day ? `<circle cx="470" cy="46" r="24" fill="#ffe7a0"/><circle cx="470" cy="46" r="40" fill="#ffe7a0" opacity=".25"/>` : `<circle cx="470" cy="44" r="26" fill="#f6e7b0"/><circle cx="480" cy="38" r="24" fill="${sky[1]}" opacity=".0"/><circle cx="470" cy="44" r="46" fill="#f6e7b0" opacity=".12"/>${[[60, 20], [150, 36], [260, 16], [350, 40], [560, 24], [520, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4" fill="#fff" opacity=".8"/>`).join('')}`}
<path d="M0 118 Q120 92 240 110 T480 102 T600 108 V150 H0Z" fill="${fill}" opacity=".55"/>
${houses.map(([x, h, w]) => `<path d="M${x} 150 V${150 - h + 18} L${x + w / 2} ${150 - h} L${x + w} ${150 - h + 18} V150Z" fill="${fill}"/><rect x="${x + w / 2 - 5}" y="${150 - h + 28}" width="10" height="12" fill="${win}"/>${h > 62 ? `<rect x="${x + w - 12}" y="${150 - h + 4}" width="7" height="16" fill="${fill}"/>` : ''}`).join('')}
${[[86, 50], [180, 40], [262, 56], [380, 46], [470, 38], [570, 52]].map(([x, h]) => `<path d="M${x} 150 L${x - 12} 150 L${x} ${150 - h} L${x + 12} 150Z" fill="${fill}"/>`).join('')}
<path d="M0 140 H600 V150 H0Z" fill="${fill}"/>`, 'art scene');
  }
  function city() {
    const s = uid(), b = [[0, 60], [30, 90], [70, 50], [100, 110], [140, 70], [180, 96], [220, 56], [260, 120], [300, 80], [340, 66], [380, 104], [420, 58], [460, 92], [500, 70], [540, 112], [580, 64]];
    return svg('0 0 600 150', `<defs><linearGradient id="${s}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3a1416"/><stop offset="1" stop-color="#121417"/></linearGradient></defs>
<rect width="600" height="150" fill="url(#${s})"/><circle cx="110" cy="40" r="20" fill="#f4d9b0" opacity=".9"/>
<path d="M300 150 L230 0 L262 0Z" fill="${GOLD}" opacity=".12"/><path d="M420 150 L520 0 L548 0Z" fill="${GOLD}" opacity=".1"/>
${b.map(([x, h], i) => `<rect x="${x}" y="${150 - h}" width="40" height="${h}" fill="${INK}"/>${Array.from({ length: Math.floor(h / 22) }, (_, k) => (i + k) % 3 ? '' : `<rect x="${x + 8 + (k % 2) * 16}" y="${150 - h + 10 + k * 20}" width="7" height="9" fill="${GOLD}" opacity=".8"/>`).join('')}`).join('')}`, 'art scene');
  }

  window.ART = {
    role: k => (R[k] || R.v)(),
    spy: k => (SPY[k] || SPY.civ)(),
    taboo: k => (TABOO[k] || TABOO.mascot)(),
    village, city,
    cover: k => k === 'werewolf' ? R.w() : k === 'spy' ? SPY.spy() : TABOO.mascot()
  };
})();
