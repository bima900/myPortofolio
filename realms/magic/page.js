import data from './data.js';

async function getRepos() {
  const key = `repos:${data.username}`;
  try {
    const cached = sessionStorage.getItem(key);
    if (cached) return JSON.parse(cached);
  } catch { /* penyimpanan tidak tersedia */ }
  const res = await fetch(`https://api.github.com/users/${encodeURIComponent(data.username)}/repos?per_page=100&sort=updated`);
  if (!res.ok) throw new Error(`GitHub membalas ${res.status}`);
  const repos = (await res.json()).filter((r) => !r.fork)
    .map(({ name, description, language, html_url }) => ({ name, description, language, url: html_url }));
  try { sessionStorage.setItem(key, JSON.stringify(repos)); } catch { /* abaikan */ }
  return repos;
}

export default async function render(el, { h, extLink }) {
  let repos = data.fallback;
  let note = 'Ini masih data contoh. Isi username di realms/magic/data.js.';
  if (data.username) {
    try {
      repos = await getRepos();
      note = repos.length ? '' : 'Belum ada repositori publik untuk ditampilkan.';
    } catch (error) {
      console.warn(error);
      note = 'GitHub belum bisa dihubungi, jadi yang tampil adalah daftar cadangan. Coba lagi nanti.';
    }
  }
  const rank = (r) => { const i = data.pinned.indexOf(r.name); return i < 0 ? Infinity : i; };
  const list = [...repos].sort((a, b) => (rank(a) === rank(b) ? 0 : rank(a) - rank(b))).slice(0, data.limit);

  el.append(...[
    note && h('p', { class: 'note' }, note),
    h('h2', {}, 'Kitab repositori'),
    h('div', { class: 'grid' }, list.map((r) => h('section', { class: 'card' },
      h('h3', {}, r.url ? extLink(r.url, r.name) : r.name),
      h('p', {}, r.description || 'Tanpa deskripsi.'),
      r.language && h('p', {}, h('small', {}, r.language))))),
    data.username && h('p', { class: 'links' },
      extLink(`https://github.com/${encodeURIComponent(data.username)}`, 'Buka profil GitHub', 'button')),
  ].filter(Boolean));
}
