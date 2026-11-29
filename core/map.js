import { h } from './dom.js';
import config from '../config.js';

const WIDE = '(min-width: 760px)';
const ROW = 300; // tinggi satu baris pulau (px)
let observer;

// Realm tanpa `position` otomatis ditaruh di baris baru di bawah peta.
function layout(realms) {
  const placed = realms.filter((r) => r.position);
  const baseHeight = placed.length ? Math.max(...placed.map((r) => r.position.y)) + ROW : 0;
  let auto = 0;
  const points = realms.map((r) => {
    if (r.position) return r.position;
    const i = auto++;
    return { x: [20, 50, 80][i % 3], y: baseHeight + Math.floor(i / 3) * ROW };
  });
  return { points, height: Math.max(0, ...points.map((p) => p.y)) + ROW };
}

function drawPaths(map, svg) {
  const origin = map.getBoundingClientRect();
  // Pakai offset agar animasi melayang tidak memengaruhi jalur.
  const centers = [...map.querySelectorAll('.island')].map((el) => {
    const box = el.getBoundingClientRect();
    return [box.left - origin.left + box.width / 2, box.top - origin.top + box.height * 0.4];
  });
  let d = '';
  for (let i = 1; i < centers.length; i++) {
    const [ax, ay] = centers[i - 1];
    const [bx, by] = centers[i];
    const bend = window.matchMedia(WIDE).matches ? 70 : 0;
    d += `M${ax} ${ay} Q${(ax + bx) / 2} ${(ay + by) / 2 - bend} ${bx} ${by} `;
  }
  svg.querySelector('path').setAttribute('d', d);
}

export function renderMap(root, realms) {
  const { points, height } = layout(realms);
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'map-paths');
  svg.setAttribute('aria-hidden', 'true');
  svg.append(document.createElementNS('http://www.w3.org/2000/svg', 'path'));

  const map = h('nav', { class: 'map', 'aria-label': 'Peta realm', style: `--map-h:${height}px` }, svg,
    realms.map((realm, i) => h('a', {
      class: 'island', href: `#${realm.id}`,
      style: `--x:${points[i].x}%;--y:${points[i].y}px;--accent:${realm.color};--delay:${-i * 1.7}s`,
    },
    h('img', { src: realm.icon, alt: '', width: 250, height: 200 }),
    h('strong', {}, realm.name),
    h('span', {}, realm.tagline))));

  root.replaceChildren(h('div', { class: 'atlas' },
    h('header', {}, h('h1', {}, config.title), h('p', {}, `${config.owner}. ${config.intro}`)),
    map));

  observer = new ResizeObserver(() => drawPaths(map, svg));
  observer.observe(map);
}

export function disposeMap() {
  observer?.disconnect();
}
