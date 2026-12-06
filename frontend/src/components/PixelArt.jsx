// Tiny pixel-art renderer. '#' = ink, 'p' = light fill, anything else = empty.
function Grid({ rows, size }) {
  const cells = [];
  rows.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      if (ch === '#' || ch === 'p') {
        cells.push(
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width="1"
            height="1"
            style={{ fill: ch === '#' ? 'var(--ink)' : 'var(--light)' }}
          />
        );
      }
    });
  });
  return (
    <svg
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {cells}
    </svg>
  );
}

export function PixelLock({ size = 48 }) {
  const rows = [
    '...######...',
    '..##....##..',
    '..#......#..',
    '..#......#..',
    '############',
    '#pppppppppp#',
    '#ppp####ppp#',
    '#pppp##pppp#',
    '#pppp##pppp#',
    '#pppppppppp#',
    '############',
    '............',
  ];
  return <Grid rows={rows} size={size} />;
}

const hash = (str) => {
  let h = 2166136261;
  for (const ch of String(str).toLowerCase()) {
    h ^= ch.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

// A little face that is always the same for the same source name.
export function PixelAvatar({ seed = '?', size = 56 }) {
  const n = hash(seed);
  const hair = n % 5;
  const eyes = (n >>> 3) % 3;
  const mouth = (n >>> 5) % 3;
  const beard = (n >>> 7) % 5 === 0;

  const g = Array.from({ length: 12 }, () => Array(12).fill('.'));
  const set = (r, c, v = '#') => { g[r][c] = v; };
  const row = (r, a, b) => { for (let c = a; c <= b; c++) set(r, c); };

  // head: outlined, rounded corners
  for (let r = 2; r <= 10; r++) {
    for (let c = 2; c <= 9; c++) {
      const edgeR = r === 2 || r === 10;
      const edgeC = c === 2 || c === 9;
      if (edgeR && edgeC) continue;
      g[r][c] = edgeR || edgeC ? '#' : 'p';
    }
  }

  // hair (1 = bald)
  if (hair === 0) { row(1, 3, 8); row(2, 2, 9); set(3, 2); set(3, 9); }
  if (hair === 2) { set(0, 4); set(0, 7); row(1, 3, 8); row(2, 2, 9); }
  if (hair === 3) {
    row(1, 3, 8); row(2, 2, 9);
    for (let r = 2; r <= 9; r++) { set(r, 1); set(r, 10); }
  }
  if (hair === 4) { row(1, 3, 8); row(2, 2, 9); row(3, 2, 5); }

  // eyes
  if (eyes === 0) { set(5, 4); set(5, 7); }
  if (eyes === 1) { set(5, 4); set(6, 4); set(5, 7); set(6, 7); }
  if (eyes === 2) { row(5, 3, 8); }

  // mouth
  if (mouth === 0) { set(8, 4); set(8, 7); set(9, 5); set(9, 6); }
  if (mouth === 1) { row(8, 4, 7); }
  if (mouth === 2) { set(8, 5); set(8, 6); set(9, 5); set(9, 6); }

  // beard
  if (beard) {
    row(8, 3, 8); row(9, 3, 8);
    set(8, 5, 'p'); set(8, 6, 'p');
  }

  return <Grid rows={g.map((r) => r.join(''))} size={size} />;
}
