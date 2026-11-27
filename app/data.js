// Every number on the NSO Nusaraya site lives in this one file.
//
// Nusaraya is an invented country, so every figure here is invented too.
// The point of keeping them in one place is agreement: the population on
// the home page is the population in the age table, the region table and
// the downloads, because all three read the same rows below. Money is in
// US dollars; people are counted in millions unless a table says otherwise.
// Years run 2015–2025.
//
// The rows are stored as compact arrays and shaped into objects by the
// small builders at the bottom of each section, so a figure is typed once
// and read everywhere under its real name.

export const META = {
  country: 'Nusaraya',
  office: 'National Statistics Office of Nusaraya',
  short: 'NSO Nusaraya',
  updated: '14 November 2025',
  nextRelease: '12 December 2025',
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// Headline indicators, one row per year. Columns, in order: year,
// population (millions), GDP (USD billions), GDP growth (%), CPI inflation
// (%), unemployment (%), exports (USD billions), imports (USD billions).
const HEADLINE_ROWS = [
  [2015, 62.1, 312.0, 4.1, 3.2, 5.8, 141.2, 132.8],
  [2016, 62.8, 324.0, 3.9, 2.9, 5.6, 146.5, 138.1],
  [2017, 63.5, 338.0, 4.3, 2.4, 5.4, 152.9, 144.0],
  [2018, 64.2, 356.0, 5.1, 2.1, 5.1, 161.4, 150.6],
  [2019, 64.9, 371.0, 4.2, 2.6, 4.9, 168.8, 157.3],
  [2020, 65.4, 352.0, -3.8, 1.8, 6.8, 149.6, 141.9],
  [2021, 66.0, 378.0, 5.6, 2.2, 5.9, 169.2, 158.4],
  [2022, 66.7, 396.0, 4.4, 4.6, 5.2, 178.5, 166.0],
  [2023, 67.4, 404.0, 3.1, 3.4, 4.7, 181.7, 168.9],
  [2024, 67.9, 408.0, 2.4, 2.9, 4.4, 183.9, 170.1],
  [2025, 68.4, 412.6, 2.9, 2.8, 4.1, 186.4, 171.2],
];

export const HEADLINE = HEADLINE_ROWS.map(
  ([year, pop, gdp, gdpGrowth, cpi, unemp, exports, imports]) =>
    ({ year, pop, gdp, gdpGrowth, cpi, unemp, exports, imports }),
);

export function latest() {
  return HEADLINE[HEADLINE.length - 1];
}

export function yearRow(year) {
  for (const row of HEADLINE) {
    if (row.year === year) return row;
  }
  return latest();
}

// Population by five-year band, 2025, in millions. The bands add to 68.4.
const BAND_ROWS = [
  ['0–4', 5.3], ['5–9', 5.1], ['10–14', 4.9],
  ['15–19', 5.4], ['20–24', 6.1], ['25–29', 6.2],
  ['30–34', 5.3], ['35–39', 5.0], ['40–44', 4.5],
  ['45–49', 4.2], ['50–54', 3.6], ['55–59', 3.8],
  ['60–64', 3.2], ['65–69', 2.3], ['70–74', 1.6],
  ['75–79', 1.0], ['80+', 0.9],
];

export const AGE_BANDS_2025 = BAND_ROWS.map(([band, value]) => ({ band, value }));

// Who Nusaraya is, by broad age group, in 2025. The groups are not typed
// twice: each one is the sum of its bands, so the group table can never
// disagree with the band chart. The bulge is the 25–29 band, at 6.2m.
function sumBands(first, last) {
  let total = 0;
  for (let i = first; i <= last; i += 1) total += BAND_ROWS[i][1];
  return Math.round(total * 10) / 10;
}

const GROUP_SPANS = [
  ['0–14 years', 0, 2],
  ['15–24 years', 3, 4],
  ['25–54 years', 5, 10],
  ['55–64 years', 11, 12],
  ['65+ years', 13, 16],
];

export const AGE_GROUPS_2025 = GROUP_SPANS.map(([group, first, last]) => {
  const millions = sumBands(first, last);
  return {
    group,
    millions,
    share: Math.round((millions / latest().pop) * 1000) / 10,
  };
});

// The twelve regions. Columns: name, capital, population (millions), GDP
// per person (USD), unemployment (%), people per square kilometre. Their
// populations add to 68.4 million. Aldara earns the most per person.
const REGION_ROWS = [
  ['Aldara', 'Aldara City', 14.2, 9200, 3.6, 412],
  ['Bintan Coast', 'Port Bintan', 9.8, 7400, 4.0, 288],
  ['Caldera Highlands', 'Tarn', 4.1, 4800, 5.2, 61],
  ['Damar Delta', 'Kuala Damar', 8.6, 6100, 4.4, 354],
  ['Eastmarch', 'Vostok', 3.4, 5300, 5.0, 44],
  ['Faroe Isles', 'Havn', 1.2, 8100, 3.1, 96],
  ['Greenvale', 'Millbrook', 5.5, 5900, 4.2, 118],
  ['Harbour Province', 'Newhaven', 7.9, 8800, 3.4, 402],
  ['Ironwood', 'Furnace', 2.8, 6700, 4.8, 73],
  ['Juniper Plains', 'Sable', 4.6, 5100, 4.9, 52],
  ['Kestrel Bay', 'Kestrel', 3.9, 6900, 3.9, 167],
  ['Lumen Valley', 'Lumen', 2.4, 5600, 4.6, 88],
];

export const REGIONS = REGION_ROWS.map(
  ([name, capital, pop, gdpPc, unemp, density]) =>
    ({ name, capital, pop, gdpPc, unemp, density }),
);

// What the economy is made of: each sector's share of GDP, in percent.
// The four shares add to 100 in every year shown.
export const SECTORS = {
  2015: [['Services', 55.1], ['Industry', 28.9], ['Agriculture', 11.2], ['Construction', 4.8]],
  2020: [['Services', 56.8], ['Industry', 27.1], ['Agriculture', 10.6], ['Construction', 5.5]],
  2025: [['Services', 58.2], ['Industry', 26.4], ['Agriculture', 9.8], ['Construction', 5.6]],
};

// The consumer price basket: each item's weight in the index (the weights
// add to 100) and how much its price moved in the last year, in percent.
const BASKET_ROWS = [
  ['Food and non-alcoholic drinks', 24.1, 3.4],
  ['Housing, water and energy', 18.6, 2.1],
  ['Transport', 12.4, 3.9],
  ['Recreation and culture', 7.3, 2.8],
  ['Health', 6.2, 2.4],
  ['Education', 5.8, 1.9],
  ['Clothing and footwear', 4.9, 1.2],
  ['Furnishings and household goods', 4.4, 2.6],
  ['Communication', 3.8, -0.6],
  ['Restaurants and hotels', 5.9, 3.1],
  ['Other goods and services', 6.6, 2.2],
];

export const CPI_BASKET = BASKET_ROWS.map(
  ([item, weight, change]) => ({ item, weight, change }),
);

// Unemployment by age group, 2025, in percent of that group's labour force.
export const UNEMP_BY_AGE = [
  { group: '15–24 years', rate: 9.8 },
  { group: '25–34 years', rate: 5.1 },
  { group: '35–44 years', rate: 3.4 },
  { group: '45–54 years', rate: 3.0 },
  { group: '55–64 years', rate: 3.8 },
];

// Where people work: each sector's share of all jobs, 2025, in percent.
export const JOBS_BY_SECTOR = [
  { sector: 'Services', share: 61.5 },
  { sector: 'Industry', share: 19.8 },
  { sector: 'Agriculture', share: 12.4 },
  { sector: 'Construction', share: 6.3 },
];

// The five biggest trading partners, 2025, in USD billions.
const PARTNER_ROWS = [
  ['Meridia', 34.2, 29.8],
  ['Southerland', 27.6, 24.1],
  ['Kestrel Union', 21.9, 23.5],
  ['Ostara', 18.4, 15.2],
  ['Tarnovia', 12.7, 11.9],
];

export const PARTNERS = PARTNER_ROWS.map(
  ([country, exports, imports]) => ({ country, exports, imports }),
);

// The latest releases, newest first. Each one links to the page that
// carries its figures.
export const RELEASES = [
  { date: '14 Nov 2025', title: 'Consumer prices, October 2025', note: 'Inflation eased to 2.8% from 2.9% in September.', route: '#/prices' },
  { date: '07 Nov 2025', title: 'Labour force survey, Q3 2025', note: 'Unemployment fell to 4.1%, the lowest since 2015.', route: '#/labour' },
  { date: '31 Oct 2025', title: 'GDP, Q3 2025 (first estimate)', note: 'Economy grew 2.9% on a year earlier; services led.', route: '#/economy' },
  { date: '17 Oct 2025', title: 'Population estimates, mid-2025', note: 'Population reached 68.4 million, up 0.7% on a year earlier.', route: '#/population' },
  { date: '03 Oct 2025', title: 'Regional GDP, 2024', note: 'Aldara still largest; Harbour Province fastest growing.', route: '#/regions' },
  { date: '19 Sep 2025', title: 'International trade, August 2025', note: 'Trade surplus of $1.4bn; exports up 2.1% on the year.', route: '#/economy' },
];

// The datasets offered for download on the Data page.
export const DATASETS = [
  { id: 'population', name: 'Population by year, 2015–2025', rows: 11, updated: '17 Oct 2025', format: 'CSV' },
  { id: 'gdp', name: 'GDP and growth by year, 2015–2025', rows: 11, updated: '31 Oct 2025', format: 'CSV' },
  { id: 'cpi', name: 'Inflation and CPI basket, 2025', rows: 11, updated: '14 Nov 2025', format: 'CSV' },
  { id: 'regions', name: 'Regions: population, GDP per person, unemployment', rows: 12, updated: '03 Oct 2025', format: 'CSV' },
  { id: 'labour', name: 'Unemployment by age group and jobs by sector, 2025', rows: 9, updated: '07 Nov 2025', format: 'CSV' },
  { id: 'trade', name: 'Trade by partner, 2025', rows: 5, updated: '19 Sep 2025', format: 'CSV' },
];

// One CSV string per dataset, built straight from the tables above, so a
// download can never disagree with a page.
function toCsv(header, rows) {
  const lines = rows.map((cells) => cells.map((cell) => {
    const text = String(cell);
    return text.includes(',') || text.includes('"') ? `"${text.replaceAll('"', '""')}"` : text;
  }).join(','));
  return [header, ...lines].join('\n');
}

export function datasetCsv(id) {
  if (id === 'population') {
    return toCsv('year,population_millions', HEADLINE.map((r) => [r.year, r.pop]));
  }
  if (id === 'gdp') {
    return toCsv('year,gdp_usd_billions,gdp_growth_percent', HEADLINE.map((r) => [r.year, r.gdp, r.gdpGrowth]));
  }
  if (id === 'cpi') {
    return toCsv('item,weight_percent,price_change_percent', CPI_BASKET.map((r) => [r.item, r.weight, r.change]));
  }
  if (id === 'regions') {
    return toCsv(
      'region,capital,population_millions,gdp_per_person_usd,unemployment_percent,people_per_sq_km',
      REGIONS.map((r) => [r.name, r.capital, r.pop, r.gdpPc, r.unemp, r.density]),
    );
  }
  if (id === 'labour') {
    return toCsv('group,unemployment_percent', UNEMP_BY_AGE.map((r) => [r.group, r.rate]))
      + '\n' + toCsv('sector,share_of_jobs_percent', JOBS_BY_SECTOR.map((r) => [r.sector, r.share]));
  }
  if (id === 'trade') {
    return toCsv('partner,exports_usd_billions,imports_usd_billions', PARTNERS.map((r) => [r.country, r.exports, r.imports]));
  }
  return '';
}
