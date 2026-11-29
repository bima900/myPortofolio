import data from './data.js';

export default function render(el, { h, extLink, lazyEmbed }) {
  if (!data.models.some((m) => m.uid)) {
    el.append(h('p', { class: 'note' }, 'Ini masih data contoh. Isi uid model di realms/wonder/data.js.'));
  }
  el.append(h('h2', {}, 'Galeri 3D'), h('div', { class: 'grid' }, data.models.map((m) => {
    const valid = /^[a-f0-9]{32}$/i.test(m.uid);
    return h('section', { class: 'card' },
      valid
        ? lazyEmbed({ src: `https://sketchfab.com/models/${m.uid}/embed?autostart=1`, title: m.title, label: 'Putar model 3D', ratio: '4/3' })
        : h('div', { class: 'embed', style: '--ratio:4/3' }, 'Model belum diisi'),
      h('h3', {}, m.title), h('p', {}, m.description),
      valid && h('p', {}, extLink(`https://sketchfab.com/3d-models/${m.uid}`, 'Buka di Sketchfab')));
  })));
  if (data.profileUrl) {
    el.append(h('p', { class: 'links' }, extLink(data.profileUrl, 'Lihat profil Sketchfab', 'button')));
  }
}
