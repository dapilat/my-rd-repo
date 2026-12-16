import { Car } from './car';
export interface Truck extends Car {
    loadCapacity: number;
    hasTrailer: boolean;
    trailerType?: 'flatbed' | 'box' | 'tanker' | 'refrigerated';
}


