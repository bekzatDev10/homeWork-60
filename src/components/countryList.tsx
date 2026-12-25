import type { Country } from '../interfaces';

interface CountryListProps {
    countries: Country[];
    countryCode: string;
    onSelect: (code: string) => void;
}

const CountryList = ({ countries }: CountryListProps) => {
    return (
        <section>
            <h2>Список стран</h2>
            <ul>
                {countries.map((country) => (
                    <li
                        key={country.alpha3Code}>
                        {country.name}
                    </li>
                ))}
            </ul>
        </section>
    );
};

export default CountryList;