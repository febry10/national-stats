// Statistik Nusantara — the five sections of the site. Each view renders into <main> from
// data.js and charts.js; the provinces view wires its own search, filter, sorting and
// detail panel. Everything is computed from the data in this repository.

import {
  PROVINCES, ISLAND_GROUPS, POPULATION_SERIES, AGE_PYRAMID, URBAN_SERIES,
  GDP_GROWTH_SERIES, INFLATION_SERIES, GDP_SECTORS, POVERTY_SERIES,
  UNEMPLOYMENT_SERIES, HDI_SERIES, LITERACY_SERIES, SCHOOLING_SERIES,
  HEADLINE, AT_A_GLANCE,
} from './data.js';
import { lineChart, barChart, hBars, donut, donutLegend, pyramid, fmtInt, fmtFixed, PALETTE } from './charts.js';

const H = HEADLINE;

function kpi(label, value, note) {
  return `<article class="kpi"><p class="kpi-label">${label}</p><p class="kpi-value">${value}</p><p class="kpi-note">${note}</p></article>`;
}

function chartCard(title, source, body, extraClass = '') {
  return `<section class="card ${extraClass}"><h3>${title}</h3>${body}<p class="src">Source: ${source}</p></section>`;
}

function pageHead(kicker, title, lede) {
  return `<p class="kicker">${kicker}</p><h2 class="page-title">${title}</h2><p class="lede">${lede}</p>`;
}

// Province rows enriched once: density and national share derive from area and population.
const TOTAL_POP_K = PROVINCES.reduce((s, p) => s + p[4], 0);
const PROVS = PROVINCES.map(([name, capital, island, area, popK]) => ({
  name, capital, island, area, popK,
  density: (popK * 1000) / area,
  share: (popK / TOTAL_POP_K) * 100,
}));
const byPopDesc = [...PROVS].sort((a, b) => b.popK - a.popK);
const popRank = new Map(byPopDesc.map((p, i) => [p.name, i + 1]));
const byDensityDesc = [...PROVS].sort((a, b) => b.density - a.density);
const densityRank = new Map(byDensityDesc.map((p, i) => [p.name, i + 1]));

// Population is stored in thousands; display it in millions with two decimals.
function popDisplay(popK) {
  return `${fmtFixed(popK / 1000, 2)} M`;
}

export function viewOverview(el) {
  const top5 = byPopDesc.slice(0, 5).map(p => ({ label: p.name, value: p.popK, display: `${fmtFixed(p.popK / 1000, 1)} M` }));
  el.innerHTML = `
  <section class="hero">
    <p class="kicker">National statistics portal · Indonesia</p>
    <h1 class="hero-title">Indonesia in Numbers</h1>
    <p class="hero-lede">The essential figures of the world’s fourth most populous country —
    its people, its economy, its 38 provinces and how its society is changing — gathered from
    official releases and drawn as charts you can read at a glance.</p>
    <div class="kpi-grid">
      ${kpi('Population', `${H.populationMillions} M`, '2025 projection · BPS / UN')}
      ${kpi('GDP', `US$${H.gdpTrillionUsd.toFixed(2)} T`, 'Nominal, 2024 · BPS')}
      ${kpi('GDP growth', `${fmtFixed(H.gdpGrowth, 1)}%`, 'Year on year, 2024 · BPS')}
      ${kpi('Inflation', `${fmtFixed(H.inflation, 1)}%`, 'Year on year, 2023 · BPS')}
      ${kpi('Poverty rate', `${fmtFixed(H.povertyRate, 1)}%`, 'September 2024 · BPS')}
      ${kpi('Unemployment', `${fmtFixed(H.unemploymentRate, 1)}%`, 'August 2024 · BPS')}
    </div>
  </section>
  ${chartCard('Population growth, 1961–2025', 'BPS population censuses and estimates',
    lineChart(POPULATION_SERIES, { unit: ' M', label: 'Total population in millions', decimals: 0 }))}
  <div class="cols">
    <section class="card">
      <h3>At a glance</h3>
      <dl class="facts">${AT_A_GLANCE.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </section>
    <div>
      ${chartCard('Largest provinces by population', 'BPS mid-2024 estimates',
        hBars(top5, { label: 'Five largest provinces' }))}
      <section class="card explore">
        <h3>Explore the sections</h3>
        <p><a href="#/population">Population →</a> age structure, cities and density.</p>
        <p><a href="#/economy">Economy →</a> growth, prices, sectors and trade.</p>
        <p><a href="#/provinces">Provinces →</a> search and compare all 38 provinces.</p>
        <p><a href="#/social">Social →</a> poverty, jobs, health and education.</p>
      </section>
    </div>
  </div>`;
}

export function viewPopulation(el) {
  const densest = byDensityDesc.slice(0, 5).map(p => ({ label: p.name, value: p.density, display: `${fmtInt(p.density)}/km²` }));
  const sparsest = [...byDensityDesc].reverse().slice(0, 5).map(p => ({ label: p.name, value: p.density, display: `${fmtFixed(p.density, 1)}/km²` }));
  const urbanParts = [
    { label: 'Urban', value: H.urbanShare },
    { label: 'Rural', value: 100 - H.urbanShare },
  ];
  el.innerHTML = `
  ${pageHead('Population', 'People of Indonesia', 'Indonesia passed 284 million people in 2025. More than half of them live on Java, the median age is just over thirty, and nearly six in ten now live in a town or city.')}
  <div class="kpi-grid">
    ${kpi('Median age', `${H.medianAge} yrs`, 'Half the population is younger · 2024')}
    ${kpi('Urban share', `${H.urbanShare}%`, 'Living in urban areas, 2024 · BPS')}
    ${kpi('Density', '147 /km²', 'National average, mid-2024 estimates')}
    ${kpi('Life expectancy', `${H.lifeExpectancy} yrs`, 'At birth, 2023 · BPS')}
    ${kpi('Fertility rate', '2.1', 'Children per woman, near replacement · 2023')}
    ${kpi('Household size', '3.9', 'Average persons per household · 2024')}
  </div>
  ${chartCard('Age structure by sex, 2024', 'BPS population estimates, share of total population',
    pyramid(AGE_PYRAMID))}
  <div class="cols">
    ${chartCard('Urbanisation, 2000–2024', 'BPS, share of population in urban areas',
      barChart(URBAN_SERIES, { unit: '%', label: 'Urban share of population', decimals: 1, color: PALETTE[3] }))}
    <section class="card">
      <h3>Where people live</h3>
      <div class="donut-row">${donut(urbanParts, { centreTop: `${H.urbanShare}%`, centreBottom: 'urban', label: 'Urban and rural shares' })}${donutLegend(urbanParts)}</div>
      <p class="note">Java holds about 55% of the population on 7% of the land. The six Papuan
      provinces together hold about 2% of the people on nearly a third of the land.</p>
    </section>
  </div>
  <div class="cols">
    ${chartCard('Densest provinces', 'Computed from BPS mid-2024 estimates and land area', hBars(densest, { label: 'Densest provinces', color: PALETTE[1] }))}
    ${chartCard('Least dense provinces', 'Computed from BPS mid-2024 estimates and land area', hBars(sparsest, { label: 'Least dense provinces', color: PALETTE[4] }))}
  </div>`;
}

export function viewEconomy(el) {
  el.innerHTML = `
  ${pageHead('Economy', 'The Indonesian economy', 'Southeast Asia’s largest economy grew about five percent a year through the last decade, stumbled in the pandemic, and returned to its five-percent path — with inflation back under three percent.')}
  <div class="kpi-grid">
    ${kpi('GDP', `US$${H.gdpTrillionUsd.toFixed(2)} T`, 'Nominal, 2024 · BPS')}
    ${kpi('GDP per capita', `US$${fmtInt(H.gdpPerCapitaUsd)}`, 'Nominal, 2024 · BPS')}
    ${kpi('GDP growth', `${fmtFixed(H.gdpGrowth, 1)}%`, 'Year on year, 2024 · BPS')}
    ${kpi('Exports', `US$${H.exportsBillionUsd} B`, 'Goods, 2024 · BPS')}
    ${kpi('Imports', `US$${H.importsBillionUsd} B`, 'Goods, 2024 · BPS')}
    ${kpi('Trade surplus', `US$${fmtFixed(H.tradeSurplusBillionUsd, 1)} B`, 'Goods balance, 2024 · BPS')}
  </div>
  <div class="cols">
    ${chartCard('Real GDP growth, 2015–2024', 'BPS national accounts, percent year on year',
      barChart(GDP_GROWTH_SERIES, { unit: '%', label: 'Real GDP growth', decimals: 1 }))}
    ${chartCard('Inflation, 2015–2024', 'BPS consumer prices, December year on year',
      lineChart(INFLATION_SERIES, { unit: '%', label: 'Inflation', decimals: 1, color: PALETTE[1] }))}
  </div>
  <div class="cols">
    <section class="card">
      <h3>GDP by sector, 2024</h3>
      <div class="donut-row">${donut(GDP_SECTORS, { centreTop: 'US$1.40 T', centreBottom: 'GDP 2024', label: 'GDP by sector' })}${donutLegend(GDP_SECTORS)}</div>
      <p class="src">Source: BPS national accounts, share of GDP</p>
    </section>
    <section class="card">
      <h3>Trade in brief</h3>
      <p class="note">Indonesia ran a goods trade surplus of <strong>US$${H.tradeSurplusBillionUsd} billion</strong>
      in 2024, its fifth straight annual surplus. The export basket is led by energy and
      commodities, with manufactures catching up:</p>
      <ul class="plain">
        <li>Coal and natural gas</li>
        <li>Palm oil and other vegetable oils</li>
        <li>Iron, steel and nickel products</li>
        <li>Electrical machinery and electronics</li>
        <li>Footwear, garments and tyres</li>
      </ul>
      <p class="src">Source: BPS foreign trade statistics, 2024</p>
    </section>
  </div>`;
}

// --- Provinces explorer -------------------------------------------------------
const provState = { query: '', island: 'All', sortKey: 'popK', sortDir: -1, selected: 'West Java' };

function filteredProvs() {
  const q = provState.query.trim().toLowerCase();
  const rows = PROVS.filter(p =>
    (provState.island === 'All' || p.island === provState.island) &&
    (q === '' || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
  const key = provState.sortKey, dir = provState.sortDir;
  rows.sort((a, b) => {
    const av = a[key], bv = b[key];
    return (typeof av === 'string' ? av.localeCompare(bv) : av - bv) * dir;
  });
  return rows;
}

function provinceDetail(p) {
  if (!p) return `<section class="card detail"><h3>No province selected</h3><p class="note">Choose a row in the table to see its figures.</p></section>`;
  return `<section class="card detail" aria-live="polite">
    <p class="kicker">${p.island}</p>
    <h3 class="detail-name">${p.name}</h3>
    <p class="detail-cap">Capital: <strong>${p.capital}</strong></p>
    <dl class="facts">
      <div><dt>Population</dt><dd>${popDisplay(p.popK)} (${fmtInt(p.popK * 1000)} people)</dd></div>
      <div><dt>Share of Indonesia</dt><dd>${fmtFixed(p.share, 2)}%</dd></div>
      <div><dt>Land area</dt><dd>${fmtInt(p.area)} km²</dd></div>
      <div><dt>Density</dt><dd>${fmtInt(p.density)} people per km²</dd></div>
      <div><dt>Rank by population</dt><dd>#${popRank.get(p.name)} of 38</dd></div>
      <div><dt>Rank by density</dt><dd>#${densityRank.get(p.name)} of 38</dd></div>
    </dl>
    <p class="share-label">Population compared with West Java, the largest province</p>
    <div class="share-bar"><span style="width:${Math.max(2, (p.popK / byPopDesc[0].popK) * 100).toFixed(1)}%"></span></div>
  </section>`;
}

function renderProvTable(tbody, summary, detailWrap) {
  const rows = filteredProvs();
  const totalShown = rows.reduce((s, p) => s + p.popK, 0);
  tbody.innerHTML = rows.map(p => `
    <tr data-name="${p.name}" class="${p.name === provState.selected ? 'sel' : ''}" tabindex="0" aria-selected="${p.name === provState.selected}">
      <td>${p.name}</td><td>${p.capital}</td>
      <td class="num">${popDisplay(p.popK)}</td>
      <td class="num">${fmtInt(p.area)}</td>
      <td class="num">${fmtInt(p.density)}</td>
      <td class="num">${fmtFixed(p.share, 2)}%</td>
    </tr>`).join('') || `<tr><td colspan="6" class="empty">No province matches the search.</td></tr>`;
  summary.textContent = `Showing ${rows.length} of 38 provinces · combined population ${fmtFixed(totalShown / 1000, 1)} million`;
  detailWrap.innerHTML = provinceDetail(PROVS.find(p => p.name === provState.selected));
  tbody.querySelectorAll('tr[data-name]').forEach(tr => {
    const pick = () => { provState.selected = tr.dataset.name; renderProvTable(tbody, summary, detailWrap); };
    tr.addEventListener('click', pick);
    tr.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  });
}

export function viewProvinces(el) {
  el.innerHTML = `
  ${pageHead('Provinces', 'All 38 provinces', 'Search, filter by island group, sort any column, and select a row to see a province in detail. Populations are mid-2024 estimates; density is computed from population and land area.')}
  <div class="prov-layout">
    <div class="prov-main">
      <div class="controls">
        <label class="search">Search
          <input id="prov-search" type="search" placeholder="Province or capital…" value="${provState.query}">
        </label>
        <div class="chips" role="group" aria-label="Island group filter">
          ${ISLAND_GROUPS.map(g => `<button type="button" class="chip ${g === provState.island ? 'on' : ''}" data-island="${g}">${g}</button>`).join('')}
        </div>
      </div>
      <p id="prov-summary" class="summary"></p>
      <div class="table-scroll">
      <table class="prov-table">
        <thead><tr>
          ${[['name', 'Province'], ['capital', 'Capital'], ['popK', 'Population'], ['area', 'Area (km²)'], ['density', 'Density (/km²)'], ['share', 'Share']].map(([key, label]) =>
            `<th data-key="${key}" class="${key === 'name' || key === 'capital' ? '' : 'num'}" aria-sort="${provState.sortKey === key ? (provState.sortDir === 1 ? 'ascending' : 'descending') : 'none'}"><button type="button" class="th-btn">${label}${provState.sortKey === key ? (provState.sortDir === 1 ? ' ↑' : ' ↓') : ''}</button></th>`).join('')}
        </tr></thead>
        <tbody id="prov-body"></tbody>
      </table>
      </div>
      <p class="src">Source: BPS mid-2024 population estimates; land areas as published by BPS.</p>
    </div>
    <div id="prov-detail"></div>
  </div>`;
  const tbody = el.querySelector('#prov-body');
  const summary = el.querySelector('#prov-summary');
  const detailWrap = el.querySelector('#prov-detail');
  renderProvTable(tbody, summary, detailWrap);
  el.querySelector('#prov-search').addEventListener('input', e => {
    provState.query = e.target.value;
    renderProvTable(tbody, summary, detailWrap);
  });
  el.querySelectorAll('.chip').forEach(chip => chip.addEventListener('click', () => {
    provState.island = chip.dataset.island;
    el.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === chip));
    renderProvTable(tbody, summary, detailWrap);
  }));
  el.querySelectorAll('.th-btn').forEach(btn => btn.addEventListener('click', () => {
    const key = btn.closest('th').dataset.key;
    if (provState.sortKey === key) provState.sortDir *= -1;
    else { provState.sortKey = key; provState.sortDir = key === 'name' || key === 'capital' ? 1 : -1; }
    viewProvinces(el);
    const search = el.querySelector('#prov-search');
    if (search) { search.focus(); search.setSelectionRange(search.value.length, search.value.length); }
  }));
}

export function viewSocial(el) {
  el.innerHTML = `
  ${pageHead('Social indicators', 'How Indonesians live', 'Poverty has fallen below nine percent for the first time, unemployment is back under five percent, and each generation is living longer and staying in school longer than the one before.')}
  <div class="kpi-grid">
    ${kpi('Life expectancy', `${H.lifeExpectancy} yrs`, 'At birth, 2023 · BPS')}
    ${kpi('People in poverty', `${H.povertyPeopleMillions} M`, 'September 2024 · BPS')}
    ${kpi('Literacy rate', `${H.literacy}%`, 'Age 15 and over, 2024 · BPS')}
    ${kpi('Mean schooling', '8.9 yrs', 'Population aged 25+, 2024 · BPS')}
    ${kpi('Human development', `${H.hdiUndp}`, 'UNDP HDI, 0–1 scale · 2022')}
    ${kpi('Labour force', '152.1 M', 'August 2024 · BPS')}
  </div>
  <div class="cols">
    ${chartCard('Poverty rate, 2015–2024', 'BPS, percent below the national poverty line',
      lineChart(POVERTY_SERIES, { unit: '%', label: 'Poverty rate', decimals: 1, color: PALETTE[3] }))}
    ${chartCard('Unemployment rate, 2015–2024', 'BPS labour force survey, August rounds',
      lineChart(UNEMPLOYMENT_SERIES, { unit: '%', label: 'Unemployment rate', decimals: 1, color: PALETTE[1] }))}
  </div>
  <div class="cols">
    ${chartCard('Human Development Index, 2015–2024', 'BPS IPM on a 0–100 scale',
      lineChart(HDI_SERIES, { unit: '', label: 'Human Development Index', decimals: 1, color: PALETTE[4] }))}
    ${chartCard('Education: literacy and schooling', 'BPS — literacy, % of age 15+ (bars) · mean years of schooling below',
      barChart(LITERACY_SERIES, { unit: '%', label: 'Adult literacy rate', decimals: 1, color: PALETTE[2], height: 240 }) +
      `<p class="note">Mean years of schooling rose from ${SCHOOLING_SERIES[0].value} years in ${SCHOOLING_SERIES[0].year} to ${SCHOOLING_SERIES[SCHOOLING_SERIES.length - 1].value} years in ${SCHOOLING_SERIES[SCHOOLING_SERIES.length - 1].year}.</p>`)}
  </div>`;
}
