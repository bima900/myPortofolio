// Tulis isi halaman ke dalam `el`. Boleh async.
// Alat yang tersedia: h, extLink, lazyEmbed, realm
export default function render(el, { h }) {
  el.append(
    h('h2', {}, 'Judul bagian'),
    h('p', { class: 'card' }, 'Isi realm barumu di sini.'),
  );
}
