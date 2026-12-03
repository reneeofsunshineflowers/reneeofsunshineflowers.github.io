// Draws detailed stand-in orchid pictures (moth orchid in a resin dome) until real photos are added.
// data-orchid="petal,light,lip,center"  data-dome="resin color"
// Each pin gets a slightly different tilt and freckles, so every drawing is one of a kind.
document.querySelectorAll('svg[data-orchid]').forEach((svg, i) => {
  const [petal, light, lip, center] = svg.dataset.orchid.split(',');
  const dome = svg.dataset.dome || '#FFFFFF';
  const id = 'o' + i;

  // Small repeatable "random" so each pin looks a little different
  let seed = (i + 1) * 9301;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const tilt = Math.round((rnd() - 0.5) * 18);

  // A petal shape pointing up from the center, then turned by `rot` degrees
  const petalPath = (len, wid, tip = 0.8, rot = 0, fill = `url(#${id}p)`) =>
    `<path transform="rotate(${rot} 100 100)" fill="${fill}" stroke="${lip}" stroke-opacity=".28" stroke-width=".7"
      d="M100 100 C${100 - wid} ${100 - len * 0.3} ${100 - wid * tip} ${100 - len} 100 ${100 - len}
         C${100 + wid * tip} ${100 - len} ${100 + wid} ${100 - len * 0.3} 100 100Z"/>`;

  // Thin veins fanning out along a petal
  const veins = (len, wid, rot, count) => {
    let out = '';
    for (let k = 0; k < count; k++) {
      const s = (k / (count - 1) - 0.5) * 2;           // -1 .. 1
      const ex = 100 + s * wid * 0.62, ey = 100 - len * (0.86 - Math.abs(s) * 0.22);
      out += `<path transform="rotate(${rot} 100 100)" d="M100 98 Q${100 + s * wid * 0.55} ${100 - len * 0.45} ${ex} ${ey}"
        fill="none" stroke="${lip}" stroke-opacity=".22" stroke-width=".6" stroke-linecap="round"/>`;
    }
    return out;
  };

  // Freckles near the middle of the big petals
  const freckles = (rot) => {
    let out = '';
    for (let k = 0; k < 7; k++) {
      const a = (rnd() - 0.5) * 30, r = 10 + rnd() * 16, sz = 0.7 + rnd() * 1.1;
      out += `<circle transform="rotate(${rot + a} 100 100)" cx="100" cy="${100 - r}" r="${sz}" fill="${lip}" opacity=".4"/>`;
    }
    return out;
  };

  svg.innerHTML = `
  <defs>
    <radialGradient id="${id}p" cx="100" cy="100" r="66" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${light}"/>
      <stop offset=".45" stop-color="${petal}" stop-opacity=".92"/>
      <stop offset="1" stop-color="${petal}"/>
    </radialGradient>
    <radialGradient id="${id}s" cx="100" cy="100" r="62" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${light}"/>
      <stop offset=".6" stop-color="${petal}"/>
      <stop offset="1" stop-color="${lip}" stop-opacity=".55"/>
    </radialGradient>
    <linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${lip}"/>
      <stop offset="1" stop-color="${petal}"/>
    </linearGradient>
    <radialGradient id="${id}d" cx=".38" cy=".32" r=".75">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/>
      <stop offset=".6" stop-color="${dome}" stop-opacity=".35"/>
      <stop offset="1" stop-color="${dome}" stop-opacity=".15"/>
    </radialGradient>
  </defs>

  <!-- resin dome -->
  <circle cx="100" cy="100" r="94" fill="url(#${id}d)"/>
  <circle cx="100" cy="100" r="94" fill="none" stroke="#FDBF49" stroke-width="2.5" opacity=".75"/>
  <circle cx="100" cy="100" r="90" fill="none" stroke="${dome}" stroke-width="2" opacity=".8"/>

  <g transform="rotate(${tilt} 100 100)">
    <!-- 3 sepals: one on top, two below -->
    ${petalPath(64, 21, 0.55, 0, `url(#${id}s)`)}
    ${petalPath(60, 19, 0.55, 148, `url(#${id}s)`)}
    ${petalPath(60, 19, 0.55, -148, `url(#${id}s)`)}
    ${veins(64, 21, 0, 3)}${veins(60, 19, 148, 3)}${veins(60, 19, -148, 3)}

    <!-- 2 wide round petals -->
    ${petalPath(60, 44, 0.95, 64)}
    ${petalPath(60, 44, 0.95, -64)}
    ${veins(60, 44, 64, 7)}${veins(60, 44, -64, 7)}
    ${freckles(64)}${freckles(-64)}

    <!-- lip: two curled side lobes, middle lobe, and little tendrils -->
    <ellipse cx="88" cy="110" rx="7" ry="11" transform="rotate(28 88 110)" fill="${lip}" opacity=".9"/>
    <ellipse cx="112" cy="110" rx="7" ry="11" transform="rotate(-28 112 110)" fill="${lip}" opacity=".9"/>
    <ellipse cx="88.5" cy="108" rx="3.2" ry="6.5" transform="rotate(28 88 110)" fill="${light}" opacity=".45"/>
    <ellipse cx="111.5" cy="108" rx="3.2" ry="6.5" transform="rotate(-28 112 110)" fill="${light}" opacity=".45"/>
    <path d="M92 112 C85 125 90 139 100 141 C110 139 115 125 108 112 Q100 117 92 112Z" fill="url(#${id}l)"/>
    <path d="M100 116 L100 136" stroke="${light}" stroke-opacity=".5" stroke-width=".8"/>
    <circle cx="96" cy="124" r="1.2" fill="${light}" opacity=".6"/>
    <circle cx="104" cy="127" r="1.1" fill="${light}" opacity=".6"/>
    <circle cx="99" cy="131" r=".9" fill="${light}" opacity=".6"/>
    <path d="M96 140 Q91 147 85 144" fill="none" stroke="${lip}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M104 140 Q109 147 115 144" fill="none" stroke="${lip}" stroke-width="1.6" stroke-linecap="round"/>

    <!-- sunny yellow center (callus) and the white column -->
    <ellipse cx="100" cy="111" rx="6" ry="4" fill="#FDBF49"/>
    <circle cx="97.5" cy="110.5" r="1" fill="${lip}" opacity=".6"/>
    <circle cx="102.5" cy="110.5" r="1" fill="${lip}" opacity=".6"/>
    <path d="M95 106 C95 96 105 96 105 106 C103 109 97 109 95 106Z" fill="#FFFFFF" stroke="${light}" stroke-width=".8"/>
    <ellipse cx="100" cy="101.5" rx="2.2" ry="1.6" fill="${center}"/>
  </g>

  <!-- shine on the resin -->
  <path d="M42 62 Q56 30 92 22" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity=".85"/>
  <path d="M40 80 Q41 74 43 70" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".7"/>
  <path d="M150 168 Q170 150 178 124" fill="none" stroke="${dome}" stroke-width="3" stroke-linecap="round" opacity=".5"/>
  <circle cx="150" cy="46" r="2.4" fill="#FFFFFF" opacity=".9"/>`;
});
