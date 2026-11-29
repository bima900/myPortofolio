import data from './data.js';

export default function render(el, { h, extLink }) {
  el.append(
    h('h2', {}, data.name),
    h('p', {}, h('strong', {}, data.role)),
    h('p', {}, data.about),
    h('h2', {}, 'Data diri'),
    h('dl', { class: 'facts card' }, data.facts.map(([k, v]) => [h('dt', {}, k), h('dd', {}, v)])),
    h('h2', {}, 'Keahlian'),
    h('ul', { class: 'skills' }, data.skills.map((s) => h('li', {}, s))),
  );
  if (data.contacts.length) {
    el.append(h('h2', {}, 'Hubungi aku'),
      h('p', { class: 'links' }, data.contacts.map((c) => extLink(c.url, c.label, 'button'))));
  }
}
