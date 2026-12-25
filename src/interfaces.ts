export interface Country {
    name: string;
    alpha3Code: string;
}

export interface CountryDetails extends Country {
    capital?: string;
    population: number;
    borders?: string[];
}