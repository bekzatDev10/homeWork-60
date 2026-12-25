import type { CountryInfo } from '../interfaces';

interface Props {
    country?: CountryInfo;
}

const CountryDetails = (props: Props) => {
    if ( !props.country ) {
        return <h2>Выберите страну</h2>;
    }

    return (
        <div>
            <h2>{ props.country.name }</h2>
            <p>Столица: { props.country.capital || 'Нет данных о стране' }</p>
            <p>Население: { props.country.population }</p>
        </div>
    );
};

export default CountryDetails;