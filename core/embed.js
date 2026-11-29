import { h } from './dom.js';

// Iframe pihak ketiga berat, jadi baru dibuat setelah tombol diklik.
export function lazyEmbed({ src, title, label = 'Muat tampilan', ratio = '16/9' }) {
  const box = h('div', { class: 'embed', style: `--ratio:${ratio}` });
  box.append(h('button', {
    class: 'button', type: 'button',
    onClick: () => box.replaceChildren(h('iframe', {
      src, title, loading: 'lazy', allow: 'autoplay; fullscreen; xr-spatial-tracking', allowfullscreen: true,
    })),
  }, label));
  return box;
}
