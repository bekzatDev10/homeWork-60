import { useEffect, useState } from 'react';
import CountryDetails from './components/CountryDetails';
import type { Country } from './interfaces';

const URL = 'https://countries.dev/countries?fields=name,alpha3Code';

const App = () => {
    const [countries, setCountries] = useState<Country[]>([]);
    const [countryCode, setCountryCode] = useState('');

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

    return (
        <main>
            <h1>Страны мира</h1>
            <div>
                <h2>Список стран</h2>
                <ul>
                    {countries.map(( country) => (
                        <li key={ country.alpha3Code }>
                            <button onClick={() => setCountryCode( country.alpha3Code )}>
                                { country.name }
                                { countryCode === country.alpha3Code && ' ✓' }
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
            <CountryDetails/>
        </main>
    );
};

export default App;