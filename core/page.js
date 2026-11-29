import { h, extLink } from './dom.js';
import { lazyEmbed } from './embed.js';

// Memuat CSS milik realm hanya sekali.
function loadStyle(realm) {
  if (!realm.style || document.getElementById(`style-${realm.id}`)) return;
  document.head.append(h('link', {
    id: `style-${realm.id}`, rel: 'stylesheet', href: new URL(realm.style, realm.folder).href,
  }));
}

// Kerangka halaman realm. Isinya diserahkan ke page.js milik realm.
export async function renderRealm(root, realm, isCurrent) {
  loadStyle(realm);
  const body = h('div', {}, h('p', { class: 'note' }, 'Membuka gerbang…'));
  root.replaceChildren(h('article', { class: `realm realm-${realm.id}`, style: `--accent:${realm.color}` },
    h('a', { class: 'back', href: '#' }, 'Kembali ke peta'),
    h('header', { class: 'realm-head' },
      h('div', {}, h('h1', {}, realm.name), h('p', {}, realm.tagline)),
      h('img', { src: realm.icon, alt: '', width: 170, height: 136 })),
    body));
  try {
    const { default: render } = await import(new URL('page.js', realm.folder).href);
    if (!isCurrent()) return;
    const content = h('div');
    await render(content, { h, extLink, lazyEmbed, realm });
    body.replaceChildren(content);
  } catch (error) {
    console.error(error);
    body.replaceChildren(h('p', { class: 'note' },
      `Isi realm ini gagal dimuat. Periksa file realms/${realm.id}/page.js, lalu muat ulang halaman.`));
  }
}
