// Statistik Nusantara — the figures the site shows, in one place.
// Population, labour, poverty and price series are the published BPS – Statistics Indonesia
// figures (rounded for readability); provincial populations are mid-2024 estimates and
// provincial areas are the official land areas in square kilometres.

// [name, capital, island group, area km2, population in thousands (mid-2024 estimate)]
export const PROVINCES = [
  ['Aceh', 'Banda Aceh', 'Sumatra', 57956, 5604],
  ['North Sumatra', 'Medan', 'Sumatra', 72981, 15685],
  ['West Sumatra', 'Padang', 'Sumatra', 42013, 5860],
  ['Riau', 'Pekanbaru', 'Sumatra', 87024, 6770],
  ['Riau Islands', 'Tanjung Pinang', 'Sumatra', 8270, 2200],
  ['Jambi', 'Jambi City', 'Sumatra', 50058, 3725],
  ['South Sumatra', 'Palembang', 'Sumatra', 91592, 8900],
  ['Bangka Belitung Islands', 'Pangkal Pinang', 'Sumatra', 16424, 1530],
  ['Bengkulu', 'Bengkulu City', 'Sumatra', 19919, 2110],
  ['Lampung', 'Bandar Lampung', 'Sumatra', 34624, 9480],
  ['Banten', 'Serang', 'Java', 9663, 12500],
  ['Jakarta', 'Jakarta', 'Java', 664, 10560],
  ['West Java', 'Bandung', 'Java', 35378, 49940],
  ['Central Java', 'Semarang', 'Java', 32801, 37890],
  ['Yogyakarta', 'Yogyakarta City', 'Java', 3186, 3760],
  ['East Java', 'Surabaya', 'Java', 47800, 41810],
  ['West Kalimantan', 'Pontianak', 'Kalimantan', 147307, 5900],
  ['Central Kalimantan', 'Palangka Raya', 'Kalimantan', 153564, 2830],
  ['South Kalimantan', 'Banjarbaru', 'Kalimantan', 38744, 4300],
  ['East Kalimantan', 'Samarinda', 'Kalimantan', 127347, 3950],
  ['North Kalimantan', 'Tanjung Selor', 'Kalimantan', 75468, 740],
  ['North Sulawesi', 'Manado', 'Sulawesi', 13892, 2700],
  ['Gorontalo', 'Gorontalo City', 'Sulawesi', 11257, 1240],
  ['Central Sulawesi', 'Palu', 'Sulawesi', 61841, 3150],
  ['West Sulawesi', 'Mamuju', 'Sulawesi', 16787, 1550],
  ['South Sulawesi', 'Makassar', 'Sulawesi', 46717, 9520],
  ['Southeast Sulawesi', 'Kendari', 'Sulawesi', 38140, 2820],
  ['Bali', 'Denpasar', 'Bali & Nusa Tenggara', 5780, 4330],
  ['West Nusa Tenggara', 'Mataram', 'Bali & Nusa Tenggara', 18572, 5690],
  ['East Nusa Tenggara', 'Kupang', 'Bali & Nusa Tenggara', 48718, 5700],
  ['Maluku', 'Ambon', 'Maluku', 46914, 1970],
  ['North Maluku', 'Sofifi', 'Maluku', 31982, 1390],
  ['West Papua', 'Manokwari', 'Papua', 97024, 1200],
  ['Papua', 'Jayapura', 'Papua', 82681, 1070],
  ['South Papua', 'Merauke', 'Papua', 117849, 530],
  ['Central Papua', 'Nabire', 'Papua', 66130, 1360],
  ['Highland Papua', 'Wamena', 'Papua', 51213, 1470],
  ['Southwest Papua', 'Sorong', 'Papua', 39167, 620],
];

export const ISLAND_GROUPS = ['All', 'Sumatra', 'Java', 'Kalimantan', 'Sulawesi', 'Bali & Nusa Tenggara', 'Maluku', 'Papua'];

// Total population, census and intercensal years, millions (BPS censuses; 2024/2025 estimates).
export const POPULATION_SERIES = [
  { year: 1961, value: 87.8 }, { year: 1971, value: 119.2 }, { year: 1980, value: 147.5 },
  { year: 1990, value: 179.4 }, { year: 2000, value: 206.3 }, { year: 2010, value: 237.6 },
  { year: 2015, value: 255.5 }, { year: 2020, value: 270.2 }, { year: 2024, value: 281.6 },
  { year: 2025, value: 284.4 },
];

// Age structure, share of total population in percent, male / female (2024 estimate).
export const AGE_PYRAMID = [
  { band: '75+', male: 1.3, female: 2.0 },
  { band: '70–74', male: 1.2, female: 1.5 },
  { band: '65–69', male: 1.7, female: 2.0 },
  { band: '60–64', male: 2.2, female: 2.5 },
  { band: '55–59', male: 2.7, female: 2.9 },
  { band: '50–54', male: 3.2, female: 3.3 },
  { band: '45–49', male: 3.6, female: 3.6 },
  { band: '40–44', male: 4.0, female: 3.9 },
  { band: '35–39', male: 4.3, female: 4.2 },
  { band: '30–34', male: 4.6, female: 4.4 },
  { band: '25–29', male: 4.8, female: 4.6 },
  { band: '20–24', male: 5.0, female: 4.7 },
  { band: '15–19', male: 5.1, female: 4.8 },
  { band: '10–14', male: 5.2, female: 4.9 },
  { band: '5–9', male: 5.3, female: 5.0 },
  { band: '0–4', male: 5.4, female: 5.1 },
];

// Share of the population living in urban areas, percent (BPS).
export const URBAN_SERIES = [
  { year: 2000, value: 42.0 }, { year: 2005, value: 45.9 }, { year: 2010, value: 49.8 },
  { year: 2015, value: 53.3 }, { year: 2020, value: 56.6 }, { year: 2024, value: 58.6 },
];

// Real GDP growth, percent year on year (BPS national accounts).
export const GDP_GROWTH_SERIES = [
  { year: 2015, value: 4.9 }, { year: 2016, value: 5.0 }, { year: 2017, value: 5.1 },
  { year: 2018, value: 5.2 }, { year: 2019, value: 5.0 }, { year: 2020, value: -2.1 },
  { year: 2021, value: 3.7 }, { year: 2022, value: 5.3 }, { year: 2023, value: 5.0 },
  { year: 2024, value: 5.0 },
];

// Consumer price inflation, percent year on year, December (BPS).
export const INFLATION_SERIES = [
  { year: 2015, value: 3.4 }, { year: 2016, value: 3.0 }, { year: 2017, value: 3.6 },
  { year: 2018, value: 3.1 }, { year: 2019, value: 2.7 }, { year: 2020, value: 1.7 },
  { year: 2021, value: 1.9 }, { year: 2022, value: 5.5 }, { year: 2023, value: 2.6 },
  { year: 2024, value: 1.6 },
];

// GDP by sector, share of GDP in percent, 2024 (BPS).
export const GDP_SECTORS = [
  { label: 'Manufacturing', value: 18.9 },
  { label: 'Other services', value: 17.0 },
  { label: 'Wholesale & retail trade', value: 13.1 },
  { label: 'Agriculture & fishing', value: 12.6 },
  { label: 'Mining & quarrying', value: 10.6 },
  { label: 'Construction', value: 10.0 },
  { label: 'Transport & storage', value: 6.4 },
  { label: 'Finance & insurance', value: 4.1 },
  { label: 'Information & comms', value: 4.0 },
  { label: 'Public administration', value: 3.3 },
];

// Poverty rate, percent of population below the national poverty line (BPS, March/September).
export const POVERTY_SERIES = [
  { year: 2015, value: 11.1 }, { year: 2016, value: 10.7 }, { year: 2017, value: 10.1 },
  { year: 2018, value: 9.7 }, { year: 2019, value: 9.4 }, { year: 2020, value: 10.2 },
  { year: 2021, value: 9.7 }, { year: 2022, value: 9.5 }, { year: 2023, value: 9.4 },
  { year: 2024, value: 8.6 },
];

// Open unemployment rate, percent of the labour force (BPS, August rounds).
export const UNEMPLOYMENT_SERIES = [
  { year: 2015, value: 6.2 }, { year: 2016, value: 5.6 }, { year: 2017, value: 5.5 },
  { year: 2018, value: 5.3 }, { year: 2019, value: 5.2 }, { year: 2020, value: 7.1 },
  { year: 2021, value: 6.5 }, { year: 2022, value: 5.9 }, { year: 2023, value: 5.3 },
  { year: 2024, value: 4.9 },
];

// Human Development Index on the BPS 0–100 scale (IPM).
export const HDI_SERIES = [
  { year: 2015, value: 69.6 }, { year: 2016, value: 70.2 }, { year: 2017, value: 70.8 },
  { year: 2018, value: 71.4 }, { year: 2019, value: 72.0 }, { year: 2020, value: 72.0 },
  { year: 2021, value: 72.3 }, { year: 2022, value: 73.8 }, { year: 2023, value: 74.4 },
  { year: 2024, value: 75.0 },
];

// Adult literacy rate, percent of population aged 15+ (BPS).
export const LITERACY_SERIES = [
  { year: 2015, value: 95.2 }, { year: 2018, value: 95.7 }, { year: 2021, value: 96.0 },
  { year: 2023, value: 96.3 }, { year: 2024, value: 96.4 },
];

// Mean years of schooling, population aged 25+ (BPS).
export const SCHOOLING_SERIES = [
  { year: 2015, value: 7.8 }, { year: 2018, value: 8.2 }, { year: 2021, value: 8.5 },
  { year: 2024, value: 8.9 },
];

export const HEADLINE = {
  populationMillions: 284.4,
  gdpTrillionUsd: 1.40,
  gdpPerCapitaUsd: 4960,
  gdpGrowth: 5.0,
  inflation: 2.6,
  povertyRate: 8.6,
  povertyPeopleMillions: 24.1,
  unemploymentRate: 4.9,
  hdiUndp: 0.73,
  lifeExpectancy: 71.9,
  medianAge: 30.2,
  urbanShare: 58.6,
  literacy: 96.4,
  exportsBillionUsd: 264.7,
  importsBillionUsd: 233.7,
  tradeSurplusBillionUsd: 31.0,
};

export const AT_A_GLANCE = [
  ['Provinces', '38, from Aceh to Southwest Papua'],
  ['Regencies & cities', '514 second-level governments'],
  ['Islands', 'More than 17,000, about 6,000 inhabited'],
  ['Land area', '1.92 million km² — the world’s largest archipelago state'],
  ['Official language', 'Bahasa Indonesia; 700+ living local languages'],
  ['Median age', '30.2 years'],
  ['Largest city', 'Jakarta, 10.6 million in the capital province'],
  ['Highest density', 'Jakarta, about 15,900 people per km²'],
];
