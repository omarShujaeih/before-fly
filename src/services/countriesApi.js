const COUNTRIES_BASE_URL = 'https://restcountries.com/v3.1';

function normalizeCountry(country) {
    return {
        code: country.cca2,
        code3: country.cca3,
        commonName: country.name.common,
        officialName: country.name.official,
        flag: country.flags.png,
        capital: country.capital?.[0] || 'Unknown',
        population: country.population,
        area: country.area,
        languages: Object.values(country.languages || {}),
        currencies: country.currencies,
        latlng: country.latlng || [],
        lat: country.latlng?.[0],
        lng: country.latlng?.[1],
        timezones: country.timezones || [],
        tld: country.tld?.[0] || '',
        region: country.region,
        subregion: country.subregion,
    }
}

export async function searchCountryByName(query) {
    const searchText = query.trim();

    if (!searchText){
        throw new Error('Please enter a country name.');
    }

    const response = await fetch(`${COUNTRIES_BASE_URL}/name/${encodeURIComponent(searchText)}`)

    if (response.status === 404) {
        throw new Error('Country not found.');
    }

    if (!response.ok) {
        throw new Error('Could not load country data.');
    }

    const countries = await response.json();
    const country = countries[0];

    return normalizeCountry(country);
}

export async function getCountryByCode(code) {
    if (!code) {
        throw new Error('No country code provided.');
    }

    const response = await fetch(`${COUNTRIES_BASE_URL}/alpha/${encodeURIComponent(code.trim())}`)

    if (response.status === 404) {
        throw new Error('Country not found.');
    }

    if (!response.ok) {
        throw new Error('Could not load country data.');
    }

    const countries = await response.json();
    const country = Array.isArray(countries) ? countries[0] : countries;
    return normalizeCountry(country);
}