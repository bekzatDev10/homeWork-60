import type { Country, CountryInfo } from '../interfaces';

interface Props {
    country?: CountryInfo;
    countries: Country[];
}
const CountryDetails = (props: Props) => {
    if ( !props.country ) {
        return <h2>Выберите страну</h2>;
    }

    const borders = props.country.borders || [];

    const neighbors = props.countries.filter((item) =>
        borders.includes(item.alpha3Code)
    );

    return (
        <div>
            <h2>{ props.country.name }</h2>
            <p>Столица: { props.country.capital || 'Нет данных о стране' }</p>
            <p>Население: { props.country.population }</p>
            <h3>Соседние страны</h3>

            {neighbors.length === 0 ? (
                <p>Нет сухопутных соседей</p>
            ) : (
                <ul>
                    {neighbors.map((item) => (
                        <li key={item.alpha3Code}>{item.name}</li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default CountryDetails;