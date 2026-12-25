import { useEffect, useState } from 'react';
import CountryDetails from './components/CountryDetails';
import type { Country, CountryInfo } from './interfaces';

const URL = 'https://countries.dev/countries?fields=name,alpha3Code';

const App = () => {
    const [countries, setCountries] = useState<Country[]>([]);
    const [countryCode, setCountryCode] = useState('');
    const [country, setCountry] = useState<CountryInfo>();

    useEffect(() => {
        const countryAPI = async () => {
            try {
                const response = await fetch(URL);
                if (!response.ok) {
                    throw new Error('Ошибка загрузки стран');
                }

                const data: Country[] = await response.json();
                setCountries(data);
            } catch (error) {
                console.error(error);
            }
        };

        void countryAPI();
    }, []);

    useEffect(() => {
        if (!countryCode) return;
        const fetchCountry = async () => {
            try {
                const response = await fetch(
                    `https://countries.dev/alpha/${countryCode}`
                );

                if ( !response.ok ) {
                    throw new Error('Ошибка загрузки страны');
                }
                const data: CountryInfo = await response.json();
                setCountry(data);
            } catch (error) {
                console.error(error);
            }
        };
        void fetchCountry();
    }, [countryCode]);

    return (
        <main>
            <h1>Страны мира</h1>
            <div className="layout">
                <div className="country-list">
                    <h2>Список стран</h2>
                    <ul>
                        { countries.map(( country) => (
                            <li key={ country.alpha3Code }>
                                <button onClick={() => setCountryCode( country.alpha3Code )}>
                                    { country.name }
                                    { countryCode === country.alpha3Code && ' ✓' }
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="country-details">
                    <CountryDetails
                        country={ country }
                        countries={ countries }
                    />
                </div>
            </div>
        </main>
    );
};

export default App;