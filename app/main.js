// Statistik Nusantara — hash router. Each section is a view function in views.js; the
// route is the URL hash, so every page of the site is reached by a link and the back
// button works, with no server routing and no network request.

import { viewOverview, viewPopulation, viewEconomy, viewProvinces, viewSocial } from './views.js';

const ROUTES = {
  '': 'overview',
  '/': 'overview',
  '/population': 'population',
  '/economy': 'economy',
  '/provinces': 'provinces',
  '/social': 'social',
};

const VIEWS = {
  overview: viewOverview,
  population: viewPopulation,
  economy: viewEconomy,
  provinces: viewProvinces,
  social: viewSocial,
};

const TITLES = {
  overview: 'Statistik Nusantara — Indonesia in Numbers',
  population: 'Population — Statistik Nusantara',
  economy: 'Economy — Statistik Nusantara',
  provinces: 'Provinces — Statistik Nusantara',
  social: 'Social indicators — Statistik Nusantara',
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '');
  return ROUTES[hash] || 'overview';
}

function render() {
  const name = currentRoute();
  const main = document.getElementById('view');
  VIEWS[name](main);
  document.title = TITLES[name];
  document.querySelectorAll('.site-nav a').forEach(a =>
    a.classList.toggle('active', a.dataset.route === name));
  main.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
