import data from './data.js';

export default function render(el, { h, extLink, lazyEmbed }) {
  const featured = data.projects.find((p) => p.highlight);
  const others = data.projects.filter((p) => p !== featured);

  if (!data.profileUrl) {
    el.append(h('p', { class: 'note' }, 'Ini masih data contoh. Isi realms/illusion/data.js dengan proyekmu.'));
  }
  if (featured) {
    el.append(h('h2', {}, 'Sorotan'), h('section', { class: 'card spotlight' },
      h('h3', {}, featured.title),
      h('p', {}, featured.description),
      featured.embedId && lazyEmbed({
        src: `https://itch.io/embed/${encodeURIComponent(featured.embedId)}?dark=true`,
        title: featured.title, label: 'Tampilkan widget itch.io', ratio: 'auto',
      }),
      featured.url && h('p', { class: 'links' }, extLink(featured.url, 'Mainkan di itch.io', 'button'))));
  }
  if (others.length) {
    el.append(h('h2', {}, 'Proyek lainnya'), h('div', { class: 'grid' }, others.map((p) =>
      h('section', { class: 'card' }, h('h3', {}, p.title), h('p', {}, p.description),
        p.url && h('p', {}, extLink(p.url, 'Buka proyek'))))));
  }
  if (data.profileUrl) {
    el.append(h('p', { class: 'links' }, extLink(data.profileUrl, 'Lihat semua di itch.io', 'button')));
  }
}
