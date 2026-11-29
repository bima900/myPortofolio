import { loadRealms } from './registry.js';
import { renderMap, disposeMap } from './map.js';
import { renderRealm } from './page.js';
import config from '../config.js';

const root = document.getElementById('app');
const realms = await loadRealms();
let visit = 0;

// Router berbasis hash: aman untuk GitHub Pages dan hosting statis lain.
function route(isNavigation) {
  const current = ++visit;
  const realm = realms.find((r) => `#${r.id}` === location.hash);
  disposeMap();
  if (realm) renderRealm(root, realm, () => current === visit);
  else renderMap(root, realms);
  document.title = realm ? `${realm.name} | ${config.title}` : config.title;
  root.classList.remove('enter');
  if (isNavigation) {
    void root.offsetWidth; // ulangi animasi
    root.classList.add('enter');
    window.scrollTo(0, 0);
    root.focus({ preventScroll: true });
  }
}

window.addEventListener('hashchange', () => route(true));
route(false);
