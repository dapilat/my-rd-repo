export interface Car {
    id: string;
    make: string;
    model: string;
    year: number;
    color: string;
    fuelType: 'gasoline' | 'diesel' | 'electric' | 'hybrid';
    sitCount: number;
    power?: number;
}

export interface ICar {
    id: string;
    make: string;
    model: string;
    year: number;
    color: string;
    fuelType: 'gasoline' | 'diesel' | 'electric' | 'hybrid';
    sitCount: number;
    power?: number;
    drive: () => void;
    getCarInfo(): string;
}
