import { useEffect, useState } from 'react';
import CountryList from './components/countryList';
import CountryDetails from './components/CountryDetails';
import type { Country } from './interfaces';

const URL = 'https://countries.dev/countries?fields=name,alpha3Code'

const App = () => {
    const [countries, setCountries] = useState<Country[]>([]);

    useEffect(() => {
        const CountriesAPI = async () => {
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

        void CountriesAPI();
    }, []);

    return (
        <main>
            <h1>Страны мира</h1>
            <CountryList countries={ countries } />
            <CountryDetails />
        </main>
    );
};

export default App;