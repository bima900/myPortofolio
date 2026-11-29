// Pembuat elemen yang aman: teks tidak pernah diperlakukan sebagai HTML.
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false) continue;
    if (key.startsWith('on')) el.addEventListener(key.slice(2).toLowerCase(), value);
    else el.setAttribute(key, value === true ? '' : value);
  }
  el.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false));
  return el;
}

export const extLink = (href, text, cls) =>
  h('a', { href, class: cls, target: '_blank', rel: 'noopener noreferrer' }, text);
