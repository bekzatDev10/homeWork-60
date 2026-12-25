export interface Country {
    name: string;
    alpha3Code: string;
}

export interface CountryInfo extends Country {
    capital?: string;
    population: number;
    borders?: string[];
}

export interface CountryDetails extends Country {
    capital?: string;
    population: number;
    borders?: string[];
}
