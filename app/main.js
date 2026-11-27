// Boot the site: paint the page for the hash in the address bar, then
// repaint whenever the hash changes (back/forward buttons, nav links).
import { render } from './views.js';

function boot() {
  window.addEventListener('hashchange', () => render());
  render();
}

boot();
