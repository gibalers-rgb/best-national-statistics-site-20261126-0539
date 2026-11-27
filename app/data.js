// Nusaraya in figures — the one place every number on this site comes from.
//
// Nusaraya is an invented country, so every figure here is invented too, by
// the site's author. What matters is that the figures agree with each other:
// the population on the home page is the population in the age table, the
// region table and the downloads. Money is in US dollars; people are counted
// in millions unless a table says otherwise. Years run 2015-2025.

export const META = {
  country: 'Nusaraya',
  office: 'National Statistics Office of Nusaraya',
  short: 'NSO Nusaraya',
  updated: '14 November 2025',
  nextRelease: '12 December 2025',
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// Headline indicators, one row per year. GDP is in USD billions, trade in
// USD billions, the rest in percent or millions of people.
export const HEADLINE = [
  { year: 2015, pop: 62.1, gdp: 312.0, gdpGrowth: 4.1, cpi: 3.2, unemp: 5.8, exports: 141.2, imports: 132.8 },
  { year: 2016, pop: 62.8, gdp: 324.0, gdpGrowth: 3.9, cpi: 2.9, unemp: 5.6, exports: 146.5, imports: 138.1 },
  { year: 2017, pop: 63.5, gdp: 338.0, gdpGrowth: 4.3, cpi: 2.4, unemp: 5.4, exports: 152.9, imports: 144.0 },
  { year: 2018, pop: 64.2, gdp: 356.0, gdpGrowth: 5.1, cpi: 2.1, unemp: 5.1, exports: 161.4, imports: 150.6 },
  { year: 2019, pop: 64.9, gdp: 371.0, gdpGrowth: 4.2, cpi: 2.6, unemp: 4.9, exports: 168.8, imports: 157.3 },
  { year: 2020, pop: 65.4, gdp: 352.0, gdpGrowth: -3.8, cpi: 1.8, unemp: 6.8, exports: 149.6, imports: 141.9 },
  { year: 2021, pop: 66.0, gdp: 378.0, gdpGrowth: 5.6, cpi: 2.2, unemp: 5.9, exports: 169.2, imports: 158.4 },
  { year: 2022, pop: 66.7, gdp: 396.0, gdpGrowth: 4.4, cpi: 4.6, unemp: 5.2, exports: 178.5, imports: 166.0 },
  { year: 2023, pop: 67.4, gdp: 404.0, gdpGrowth: 3.1, cpi: 3.4, unemp: 4.7, exports: 181.7, imports: 168.9 },
  { year: 2024, pop: 67.9, gdp: 408.0, gdpGrowth: 2.4, cpi: 2.9, unemp: 4.4, exports: 183.9, imports: 170.1 },
  { year: 2025, pop: 68.4, gdp: 412.6, gdpGrowth: 2.9, cpi: 2.8, unemp: 4.1, exports: 186.4, imports: 171.2 },
];

export function latest() {
  return HEADLINE[HEADLINE.length - 1];
}

export function yearRow(year) {
  return HEADLINE.find((r) => r.year === year) ?? latest();
}

// Who Nusaraya is, by broad age group, in 2025. The millions and the
// shares are the same fact twice: 15.3m is 22.4% of 68.4m, and so on.
export const AGE_GROUPS_2025 = [
  { group: '0–14 years', millions: 15.3, share: 22.4 },
  { group: '15–24 years', millions: 11.5, share: 16.8 },
  { group: '25–54 years', millions: 28.8, share: 42.1 },
  { group: '55–64 years', millions: 7.0, share: 10.2 },
  { group: '65+ years', millions: 5.8, share: 8.5 },
];

// Population by five-year band, 2025, in millions. The bands add to 68.4
// and each broad group above is the sum of its bands: 0–14 is 5.3 + 5.1 +
// 4.9 = 15.3m; 15–24 is 5.4 + 6.1 = 11.5m; 25–54 is 6.2 + 5.3 + 5.0 +
// 4.5 + 4.2 + 3.6 = 28.8m; 55–64 is 3.8 + 3.2 = 7.0m; 65+ is 2.3 +
// 1.6 + 1.0 + 0.9 = 5.8m. The bulge is the 25–29 band, at 6.2 million.
export const AGE_BANDS_2025 = [
  { band: '0–4', value: 5.3 }, { band: '5–9', value: 5.1 }, { band: '10–14', value: 4.9 },
  { band: '15–19', value: 5.4 }, { band: '20–24', value: 6.1 }, { band: '25–29', value: 6.2 },
  { band: '30–34', value: 5.3 }, { band: '35–39', value: 5.0 }, { band: '40–44', value: 4.5 },
  { band: '45–49', value: 4.2 }, { band: '50–54', value: 3.6 }, { band: '55–59', value: 3.8 },
  { band: '60–64', value: 3.2 }, { band: '65–69', value: 2.3 }, { band: '70–74', value: 1.6 },
  { band: '75–79', value: 1.0 }, { band: '80+', value: 0.9 },
];

// The twelve regions. Their populations add to 68.4 million. Aldara earns
// the most per person ($9,200), ahead of Harbour Province ($8,800).
export const REGIONS = [
  { name: 'Aldara', capital: 'Aldara City', pop: 14.2, gdpPc: 9200, unemp: 3.6, density: 412 },
  { name: 'Bintan Coast', capital: 'Port Bintan', pop: 9.8, gdpPc: 7400, unemp: 4.0, density: 288 },
  { name: 'Caldera Highlands', capital: 'Tarn', pop: 4.1, gdpPc: 4800, unemp: 5.2, density: 61 },
  { name: 'Damar Delta', capital: 'Kuala Damar', pop: 8.6, gdpPc: 6100, unemp: 4.4, density: 354 },
  { name: 'Eastmarch', capital: 'Vostok', pop: 3.4, gdpPc: 5300, unemp: 5.0, density: 44 },
  { name: 'Faroe Isles', capital: 'Havn', pop: 1.2, gdpPc: 8100, unemp: 3.1, density: 96 },
  { name: 'Greenvale', capital: 'Millbrook', pop: 5.5, gdpPc: 5900, unemp: 4.2, density: 118 },
  { name: 'Harbour Province', capital: 'Newhaven', pop: 7.9, gdpPc: 8800, unemp: 3.4, density: 402 },
  { name: 'Ironwood', capital: 'Furnace', pop: 2.8, gdpPc: 6700, unemp: 4.8, density: 73 },
  { name: 'Juniper Plains', capital: 'Sable', pop: 4.6, gdpPc: 5100, unemp: 4.9, density: 52 },
  { name: 'Kestrel Bay', capital: 'Kestrel', pop: 3.9, gdpPc: 6900, unemp: 3.9, density: 167 },
  { name: 'Lumen Valley', capital: 'Lumen', pop: 2.4, gdpPc: 5600, unemp: 4.6, density: 88 },
];

// What the economy is made of: each sector's share of GDP, in percent.
// The four shares add to 100 in every year shown.
export const SECTORS = {
  2015: [['Services', 55.1], ['Industry', 28.9], ['Agriculture', 11.2], ['Construction', 4.8]],
  2020: [['Services', 56.8], ['Industry', 27.1], ['Agriculture', 10.6], ['Construction', 5.5]],
  2025: [['Services', 58.2], ['Industry', 26.4], ['Agriculture', 9.8], ['Construction', 5.6]],
};

// The consumer price basket: each item's weight in the index (the weights
// add to 100) and how much its price moved in the last year, in percent.
export const CPI_BASKET = [
  { item: 'Food and non-alcoholic drinks', weight: 24.1, change: 3.4 },
  { item: 'Housing, water and energy', weight: 18.6, change: 2.1 },
  { item: 'Transport', weight: 12.4, change: 3.9 },
  { item: 'Recreation and culture', weight: 7.3, change: 2.8 },
  { item: 'Health', weight: 6.2, change: 2.4 },
  { item: 'Education', weight: 5.8, change: 1.9 },
  { item: 'Clothing and footwear', weight: 4.9, change: 1.2 },
  { item: 'Furnishings and household goods', weight: 4.4, change: 2.6 },
  { item: 'Communication', weight: 3.8, change: -0.6 },
  { item: 'Restaurants and hotels', weight: 5.9, change: 3.1 },
  { item: 'Other goods and services', weight: 6.6, change: 2.2 },
];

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
export const PARTNERS = [
  { country: 'Meridia', exports: 34.2, imports: 29.8 },
  { country: 'Southerland', exports: 27.6, imports: 24.1 },
  { country: 'Kestrel Union', exports: 21.9, imports: 23.5 },
  { country: 'Ostara', exports: 18.4, imports: 15.2 },
  { country: 'Tarnovia', exports: 12.7, imports: 11.9 },
];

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
export function datasetCsv(id) {
  if (id === 'population') {
    return 'year,population_millions\n' + HEADLINE.map((r) => `${r.year},${r.pop}`).join('\n');
  }
  if (id === 'gdp') {
    return 'year,gdp_usd_billions,gdp_growth_percent\n' + HEADLINE.map((r) => `${r.year},${r.gdp},${r.gdpGrowth}`).join('\n');
  }
  if (id === 'cpi') {
    return 'item,weight_percent,price_change_percent\n' + CPI_BASKET.map((r) => `"${r.item}",${r.weight},${r.change}`).join('\n');
  }
  if (id === 'regions') {
    return 'region,capital,population_millions,gdp_per_person_usd,unemployment_percent,people_per_sq_km\n' +
      REGIONS.map((r) => `${r.name},${r.capital},${r.pop},${r.gdpPc},${r.unemp},${r.density}`).join('\n');
  }
  if (id === 'labour') {
    return 'group,unemployment_percent\n' + UNEMP_BY_AGE.map((r) => `"${r.group}",${r.rate}`).join('\n') +
      '\nsector,share_of_jobs_percent\n' + JOBS_BY_SECTOR.map((r) => `${r.sector},${r.share}`).join('\n');
  }
  if (id === 'trade') {
    return 'partner,exports_usd_billions,imports_usd_billions\n' + PARTNERS.map((r) => `${r.country},${r.exports},${r.imports}`).join('\n');
  }
  return '';
}
