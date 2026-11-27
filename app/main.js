// Bootstrap: render the page for the current hash, re-render on navigation.
import { render } from './views.js';

window.addEventListener('hashchange', render);
render();
