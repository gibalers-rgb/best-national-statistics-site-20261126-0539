// Routing and rendering for the NSO Nusaraya site.
//
// The site is one HTML shell (index.html) with an empty <main>. This module
// fills it per hash route: #/ is the home dashboard, the other routes are
// the topic pages. Every figure comes from data.js, every chart from
// charts.js, so a number shown in a chart is the same number in its table
// and in the downloadable CSV. Controls that change what is shown — the
// economy year picker, the regions table sort, the dataset search — re-render
// just the part they own.

import {
  META, YEARS, HEADLINE, latest, yearRow,
  AGE_GROUPS_2025, AGE_BANDS_2025, REGIONS, SECTORS,
  CPI_BASKET, UNEMP_BY_AGE, JOBS_BY_SECTOR, PARTNERS,
  RELEASES, DATASETS, datasetCsv,
} from './data.js';
import { lineChart, barChart, hbarChart, donutChart } from './charts.js';

const mainEl = document.querySelector('#main');
const navLinks = [...document.querySelectorAll('.masthead nav a')];

// ---------------------------------------------------------------- helpers

function fmt(n, digits = 1) {
  return Number(n).toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function money(n) {
  return `$${fmt(n, 0)}`;
}

function signed(n, digits = 1) {
  return `${n > 0 ? '+' : ''}${fmt(n, digits)}`;
}

function card(title, inner, note = '') {
  return `<section class="card"><h2>${title}</h2>${inner}`
    + (note ? `<p class="fine">${note}</p>` : '') + `</section>`;
}

function kpiCard(href, label, value, sub) {
  return `<a class="kpi" href="${href}"><span class="kpi-label">${label}</span>`
    + `<span class="kpi-value">${value}</span><span class="kpi-sub">${sub}</span></a>`;
}

function releaseList(items) {
  return `<ul class="releases">${items.map((r) =>
    `<li><a href="${r.route}"><time>${r.date}</time><strong>${r.title}</strong>`
    + `<span>${r.note}</span></a></li>`).join('')}</ul>`;
}

function tradeSurplus(row) {
  return row.exports - row.imports;
}

// ---------------------------------------------------------------- home

function homePage() {
  const now = latest();
  const prev = HEADLINE[HEADLINE.length - 2];
  const popGrowth = ((now.pop - prev.pop) / prev.pop) * 100;
  return `
<p class="eyebrow">Official statistics · ${META.country}</p>
<div class="hero">
  <div>
    <h1>${META.country} in numbers</h1>
    <p class="lede">Population, prices, jobs and trade for ${META.country} — the
    official figures, free for everyone, updated ${META.updated}.</p>
    <div class="cta-row">
      <a class="btn" href="#/data">Download the data</a>
      <a class="btn ghost" href="#/economy">Explore the economy</a>
    </div>
  </div>
  <aside class="hero-card" aria-label="At a glance">
    <p class="hero-card-title">At a glance — ${now.year}</p>
    <dl>
      <div><dt>Population</dt><dd>${fmt(now.pop)} million</dd></div>
      <div><dt>GDP</dt><dd>${money(now.gdp)}bn</dd></div>
      <div><dt>Inflation</dt><dd>${fmt(now.cpi)}%</dd></div>
      <div><dt>Unemployment</dt><dd>${fmt(now.unemp)}%</dd></div>
      <div><dt>Trade surplus</dt><dd>${money(tradeSurplus(now))}bn</dd></div>
    </dl>
  </aside>
</div>
<div class="kpi-grid">
  ${kpiCard('#/population', 'Population', `${fmt(now.pop)}m`, `${signed(popGrowth)}% on a year earlier`)}
  ${kpiCard('#/economy', 'GDP', `${money(now.gdp)}bn`, `${signed(now.gdpGrowth)}% growth in ${now.year}`)}
  ${kpiCard('#/prices', 'Inflation', `${fmt(now.cpi)}%`, `CPI, ${now.year} average`)}
  ${kpiCard('#/labour', 'Unemployment', `${fmt(now.unemp)}%`, `Lowest since 2015`)}
  ${kpiCard('#/regions', 'Regions', '12', `Aldara largest at ${fmt(REGIONS[0].pop)}m people`)}
  ${kpiCard('#/data', 'Datasets', `${DATASETS.length}`, 'Free CSV downloads')}
</div>
<div class="two-col">
  ${card('Population, 2015–2025', lineChart({
    title: 'Population of Nusaraya, 2015 to 2025, in millions',
    labels: YEARS, values: HEADLINE.map((r) => r.pop), unit: 'm',
  }), 'Population rose every year, from 62.1 million in 2015 to 68.4 million in 2025.')}
  ${card('GDP, 2015–2025', lineChart({
    title: 'GDP of Nusaraya, 2015 to 2025, in US dollars billions',
    labels: YEARS, values: HEADLINE.map((r) => r.gdp), unit: 'bn',
  }), 'GDP dipped in 2020, then recovered past its 2019 level by 2021.')}
</div>
<div class="two-col">
  ${card('Who lives here — age structure, 2025', donutChart({
    title: 'Population by broad age group, 2025',
    parts: AGE_GROUPS_2025.map((g) => ({ label: g.group, value: g.share })),
    centre: '68.4m',
  }), 'Working ages (25–54) are the largest group, at 42.1% of the population.')}
  ${card('Latest releases', releaseList(RELEASES), 'Every release links to the page that carries its figures.')}
</div>`;
}

// ---------------------------------------------------------------- population

function populationPage() {
  const now = latest();
  const biggest = [...REGIONS].sort((a, b) => b.pop - a.pop).slice(0, 5);
  return `
<p class="eyebrow">People</p>
<h1>Population</h1>
<p class="lede">${fmt(now.pop)} million people lived in ${META.country} at mid-${now.year},
up ${fmt(((now.pop - HEADLINE[HEADLINE.length - 2].pop) / HEADLINE[HEADLINE.length - 2].pop) * 100)}%
on a year earlier. The table and charts below all use the same mid-year estimates.</p>
${card('Population by five-year age band, 2025', barChart({
    title: 'Population by five-year age band, 2025, in millions',
    labels: AGE_BANDS_2025.map((b) => b.band),
    values: AGE_BANDS_2025.map((b) => b.value), unit: 'm',
  }), 'The bulge is the 25–29 band, at 6.2 million people. The bands add to 68.4 million.')}
<div class="two-col">
  ${card('Growth, 2015–2025', lineChart({
    title: 'Population growth, 2015 to 2025, in millions',
    labels: YEARS, values: HEADLINE.map((r) => r.pop), unit: 'm',
  }), 'Growth slowed from about 1.1% a year in 2015–2019 to about 0.7% in 2025.')}
  ${card('Largest regions, 2025', hbarChart({
    title: 'Largest regions by population, 2025, in millions',
    labels: biggest.map((r) => r.name),
    values: biggest.map((r) => r.pop), unit: 'm',
  }), 'Aldara holds 14.2 million people — about one in five Nusarayans.')}
</div>
${card('Age structure, 2025', `<div class="table-wrap"><table>
  <thead><tr><th>Age group</th><th class="num">People (millions)</th><th class="num">Share</th></tr></thead>
  <tbody>${AGE_GROUPS_2025.map((g) =>
    `<tr><td>${g.group}</td><td class="num">${fmt(g.millions)}</td><td class="num">${fmt(g.share)}%</td></tr>`).join('')}
  <tr><td><strong>All ages</strong></td><td class="num"><strong>${fmt(now.pop)}</strong></td><td class="num"><strong>100.0%</strong></td></tr>
  </tbody></table></div>`, 'Source: NSO Nusaraya, population estimates, mid-2025.')}
<p><a class="btn ghost" href="#/regions">Compare all 12 regions</a></p>`;
}

// ---------------------------------------------------------------- economy

let econYear = 2025;
let econMode = 'level';

function sectorYear(year) {
  if (year <= 2017) return 2015;
  if (year <= 2022) return 2020;
  return 2025;
}

function economyPage() {
  const row = yearRow(econYear);
  const sYear = sectorYear(econYear);
  const chart = econMode === 'level'
    ? lineChart({
      title: 'GDP of Nusaraya, 2015 to 2025, in US dollars billions',
      labels: YEARS, values: HEADLINE.map((r) => r.gdp), unit: 'bn',
    })
    : barChart({
      title: 'GDP growth of Nusaraya, 2015 to 2025, in percent',
      labels: YEARS, values: HEADLINE.map((r) => r.gdpGrowth), unit: '%',
    });
  return `
<p class="eyebrow">Money</p>
<h1>Economy</h1>
<p class="lede">GDP was ${money(row.gdp)}bn in ${econYear}, growing ${fmt(row.gdpGrowth)}%
on the year before. Pick a year to see its figures; switch the chart between
the level of GDP and its growth rate.</p>
<div class="controls">
  <label>Year
    <select id="econ-year">${YEARS.map((y) =>
      `<option value="${y}"${y === econYear ? ' selected' : ''}>${y}</option>`).join('')}
    </select>
  </label>
  <fieldset>
    <legend>Chart shows</legend>
    <label><input type="radio" name="econ-mode" value="level"${econMode === 'level' ? ' checked' : ''}> GDP level</label>
    <label><input type="radio" name="econ-mode" value="growth"${econMode === 'growth' ? ' checked' : ''}> Growth rate</label>
  </fieldset>
</div>
<div id="econ-figures">
  <div class="kpi-grid">
    ${kpiCard('#/economy', 'GDP', `${money(row.gdp)}bn`, `${econYear}`)}
    ${kpiCard('#/economy', 'Growth', `${signed(row.gdpGrowth)}%`, `On the year before`)}
    ${kpiCard('#/economy', 'Exports', `${money(row.exports)}bn`, `Imports ${money(row.imports)}bn`)}
  </div>
  ${card(`GDP, 2015–2025 — ${econMode === 'level' ? 'level' : 'growth rate'}`, chart,
    econMode === 'level'
      ? 'The 2020 dip is the pandemic year: GDP fell 3.8% and recovered the next year.'
      : 'Growth was fastest in 2021, at 5.6%, as the economy reopened.')}
  <div class="two-col">
    ${card(`What the economy is made of — ${sYear}`, donutChart({
      title: `Shares of GDP by sector, ${sYear}`,
      parts: SECTORS[sYear].map(([label, value]) => ({ label, value })),
      centre: `${sYear}`,
    }), `Sector shares for ${sYear}; the four shares add to 100%.`)}
    ${card('Trade by partner, 2025', hbarChart({
      title: 'Exports by trading partner, 2025, in US dollars billions',
      labels: PARTNERS.map((p) => p.country),
      values: PARTNERS.map((p) => p.exports), unit: 'bn',
    }), 'Meridia is the largest export market, at $34.2bn in 2025.')}
  </div>
  <p class="fine">Trade surplus in ${econYear}: ${money(tradeSurplus(row))}bn
  (exports ${money(row.exports)}bn minus imports ${money(row.imports)}bn).
  Source: NSO Nusaraya, national accounts, ${META.updated}.</p>
</div>`;
}

// ---------------------------------------------------------------- prices

function pricesPage() {
  const now = latest();
  const fastest = [...CPI_BASKET].sort((a, b) => b.change - a.change).slice(0, 5);
  return `
<p class="eyebrow">Money</p>
<h1>Prices</h1>
<p class="lede">Consumer prices rose ${fmt(now.cpi)}% in ${now.year}. The basket below is
what the index measures — each item's weight and how much its price moved.</p>
${card('Inflation, 2015–2025', lineChart({
    title: 'Consumer price inflation, 2015 to 2025, in percent',
    labels: YEARS, values: HEADLINE.map((r) => r.cpi), unit: '%',
  }), 'Inflation peaked at 4.6% in 2022 and has eased since.')}
<div class="two-col">
  ${card('Fastest-rising prices, 2025', hbarChart({
    title: 'Fastest-rising basket items, 2025, in percent',
    labels: fastest.map((b) => b.item),
    values: fastest.map((b) => b.change), unit: '%',
  }), 'Transport rose fastest, at 3.9%; communication fell 0.6%.')}
  ${card('About the index', `<p>The consumer price index tracks the price of a fixed
  basket of goods and services bought by a typical household. Weights come from the
  household spending survey; they add to 100. The index is published monthly, and
  the annual average is the headline inflation rate.</p>
  <p class="fine">Source: NSO Nusaraya, consumer prices, October 2025.</p>`)}
</div>
${card('The CPI basket, 2025', `<div class="table-wrap"><table>
  <thead><tr><th>Item</th><th class="num">Weight</th><th class="num">Price change</th></tr></thead>
  <tbody>${CPI_BASKET.map((b) =>
    `<tr><td>${b.item}</td><td class="num">${fmt(b.weight)}%</td><td class="num">${signed(b.change)}%</td></tr>`).join('')}
  </tbody></table></div>`, 'Weights add to 100. Price change is on a year earlier, October 2025.')}`;
}

// ---------------------------------------------------------------- labour

function labourPage() {
  const now = latest();
  return `
<p class="eyebrow">Work</p>
<h1>Jobs</h1>
<p class="lede">Unemployment was ${fmt(now.unemp)}% in ${now.year} — the lowest since 2015.
Young workers still find it hardest: 9.8% of 15–24 year olds in the labour
force were unemployed.</p>
${card('Unemployment, 2015–2025', lineChart({
    title: 'Unemployment rate, 2015 to 2025, in percent',
    labels: YEARS, values: HEADLINE.map((r) => r.unemp), unit: '%',
  }), 'Unemployment spiked to 6.8% in 2020 and has fallen every year since.')}
<div class="two-col">
  ${card('Unemployment by age, 2025', hbarChart({
    title: 'Unemployment by age group, 2025, in percent',
    labels: UNEMP_BY_AGE.map((u) => u.group),
    values: UNEMP_BY_AGE.map((u) => u.rate), unit: '%',
  }), 'The rate falls with age until 45–54, then ticks up slightly.')}
  ${card('Where people work, 2025', donutChart({
    title: 'Share of jobs by sector, 2025',
    parts: JOBS_BY_SECTOR.map((j) => ({ label: j.sector, value: j.share })),
    centre: '2025',
  }), 'Services employ 61.5% of workers; agriculture 12.4%.')}
</div>
<p class="fine">Source: NSO Nusaraya, labour force survey, Q3 2025.</p>`;
}

// ---------------------------------------------------------------- regions

let regionSort = { key: 'pop', dir: -1 };

function regionRows(sorted) {
  return sorted.map((r) =>
    `<tr><td>${r.name}</td><td>${r.capital}</td><td class="num">${fmt(r.pop)}</td>`
    + `<td class="num">${money(r.gdpPc)}</td><td class="num">${fmt(r.unemp)}%</td>`
    + `<td class="num">${fmt(r.density, 0)}</td></tr>`).join('');
}

function regionsPage() {
  const sorted = [...REGIONS].sort((a, b) => {
    const av = a[regionSort.key];
    const bv = b[regionSort.key];
    const cmp = typeof av === 'string' ? av.localeCompare(bv) : av - bv;
    return cmp * regionSort.dir;
  });
  const richest = [...REGIONS].sort((a, b) => b.gdpPc - a.gdpPc).slice(0, 5);
  const cols = [
    ['name', 'Region'], ['capital', 'Capital'], ['pop', 'Population (m)'],
    ['gdpPc', 'GDP per person'], ['unemp', 'Unemployment'], ['density', 'People / km²'],
  ];
  const arrow = regionSort.dir === 1 ? 'ascending' : 'descending';
  return `
<p class="eyebrow">Places</p>
<h1>Regions</h1>
<p class="lede">Twelve regions, ${fmt(latest().pop)} million people between them. Click any
column heading to sort the table — Aldara earns the most per person, at $9,200.</p>
${card('All 12 regions, 2025', `<div class="table-wrap"><table>
  <thead><tr>${cols.map(([key, label]) =>
    `<th><button class="sort" type="button" data-sort="${key}"`
    + `${regionSort.key === key ? ` aria-sort="${arrow}"` : ''}>${label}</button></th>`).join('')}
  </tr></thead>
  <tbody id="regions-body">${regionRows(sorted)}</tbody></table></div>`,
  'Populations add to 68.4 million. Source: NSO Nusaraya, regional GDP, 2024.')}
${card('Richest regions by GDP per person', hbarChart({
    title: 'Richest regions by GDP per person, 2025, in US dollars',
    labels: richest.map((r) => r.name),
    values: richest.map((r) => r.gdpPc), unit: '',
  }), 'Faroe Isles punch above their weight: 1.2 million people at $8,100 per person.')}
<p><a class="btn ghost" href="#/data">Download the regions table (CSV)</a></p>`;
}

// ---------------------------------------------------------------- data

// The search text lives outside the page markup: typing re-renders the list,
// and the re-render must not forget what was typed.
let dataQuery = '';

function datasetRow(d) {
  return `<li><a href="#/data" data-download="${d.id}" data-file="nusaraya-${d.id}.csv">
  <time>${d.updated}</time><strong>${d.name}</strong>
  <span>${d.rows} rows · ${d.format} · Click to download</span></a></li>`;
}

function dataPage() {
  const query = dataQuery;
  const q = query.trim().toLowerCase();
  const shown = DATASETS.filter((d) => !q || d.name.toLowerCase().includes(q));
  return `
<p class="eyebrow">Files</p>
<h1>Data</h1>
<p class="lede">Every figure on this site as a downloadable CSV — built from the same
tables the pages show, so a download can never disagree with a page.</p>
<div class="controls">
  <label>Search datasets
    <input type="search" id="dataset-search" placeholder="e.g. population" value="${query.replace(/"/g, '&quot;')}">
  </label>
</div>
${card(`Datasets (${shown.length} of ${DATASETS.length})`,
  shown.length ? `<ul class="releases">${shown.map(datasetRow).join('')}</ul>`
    : '<p>No dataset matches that search.</p>')}
${card('Latest releases', releaseList(RELEASES))}
${card('How the numbers are made', `<p>Figures come from the NSO's own surveys and
administrative records: the population estimates from the civil register, GDP from
the national accounts, prices from monthly shop visits, and jobs from the quarterly
labour force survey. Methods notes for each release sit with the release itself.</p>
<p class="fine">Next release: GDP, Q4 2025 — ${META.nextRelease}.</p>`)}`;
}

// ---------------------------------------------------------------- about

function aboutPage() {
  return `
<p class="eyebrow">The office</p>
<h1>About the NSO</h1>
<p class="lede">The National Statistics Office of ${META.country} is the country's
official source of statistics on people, the economy, prices and places.</p>
${card('What we do', `<p>We run the census and the surveys behind every figure on
this site, publish them on a fixed calendar, and keep the methods open so anyone
can check the numbers. All figures are free to use with a credit to the NSO.</p>
<ul class="plain">
<li><strong>Independence:</strong> the figures are published as measured, whatever they say.</li>
<li><strong>Open methods:</strong> every release carries its method and its margins of error.</li>
<li><strong>Privacy:</strong> survey answers are never published in a form that identifies anyone.</li>
</ul>`)}
${card('Contact', `<dl class="contact">
  <div><dt>Address</dt><dd>1 Statistics Square, Aldara City</dd></div>
  <div><dt>Phone</dt><dd>+62 21 555 0142</dd></div>
  <div><dt>Email</dt><dd>info@nso.nusaraya.example</dd></div>
  <div><dt>Hours</dt><dd>Weekdays, 08:00–17:00</dd></div>
</dl>
<p class="fine">${META.country} is a fictional country; its figures were invented for
this site and kept consistent across every page. No real office's brand, text or
images are used here.</p>`)}`;
}

// ---------------------------------------------------------------- routing

const PAGES = {
  '': { title: `NSO ${META.country} — National Statistics Office`, build: homePage },
  population: { title: `Population — NSO ${META.country}`, build: populationPage },
  economy: { title: `Economy — NSO ${META.country}`, build: economyPage },
  prices: { title: `Prices — NSO ${META.country}`, build: pricesPage },
  labour: { title: `Jobs — NSO ${META.country}`, build: labourPage },
  regions: { title: `Regions — NSO ${META.country}`, build: regionsPage },
  data: { title: `Data — NSO ${META.country}`, build: dataPage },
  about: { title: `About — NSO ${META.country}`, build: aboutPage },
};

function wireEconomy() {
  const yearSel = document.querySelector('#econ-year');
  if (yearSel) {
    yearSel.addEventListener('change', () => {
      econYear = Number(yearSel.value);
      render();
      document.querySelector('#econ-year')?.focus();
    });
  }
  document.querySelectorAll('input[name="econ-mode"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      econMode = radio.value;
      render();
    });
  });
}

function wireRegions() {
  document.querySelectorAll('button[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (regionSort.key === key) {
        regionSort.dir *= -1;
      } else {
        regionSort = { key, dir: key === 'name' || key === 'capital' ? 1 : -1 };
      }
      render();
    });
  });
}

function wireData() {
  const search = document.querySelector('#dataset-search');
  if (search) {
    search.addEventListener('input', () => {
      dataQuery = search.value;
      const pos = search.selectionStart;
      render();
      const again = document.querySelector('#dataset-search');
      if (again) {
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }
}

function downloadDataset(id, file) {
  const csv = datasetCsv(id);
  if (!csv) return;
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = file;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

mainEl.addEventListener('click', (event) => {
  const link = event.target.closest('[data-download]');
  if (!link) return;
  event.preventDefault();
  downloadDataset(link.dataset.download, link.dataset.file);
});

export function render() {
  const route = location.hash.replace(/^#\/?/, '').split('/')[0];
  const page = PAGES[route] ?? PAGES[''];
  document.title = page.title;
  mainEl.innerHTML = page.build();
  navLinks.forEach((a) => {
    const r = a.getAttribute('href').replace(/^#\/?/, '');
    if (r === route) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (route === 'economy') wireEconomy();
  if (route === 'regions') wireRegions();
  if (route === 'data') wireData();
}
