import { Car } from './car';
export class CarClass implements Car {
    public id: string;
    public make: string;
    public model: string;
    public year: number;
    public color: string;
    public fuelType: 'gasoline' | 'diesel' | 'electric' | 'hybrid';
    public sitCount: number;
    public power?: number;

    public constructor(
        id: string,
        make: string,
        model: string,
        year: number,
        color: string,
        fuelType: 'gasoline' | 'diesel' | 'electric' | 'hybrid',
        sitCount: number,
        power?: number
    ) {
        this.id = id;
        this.make = make;
        this.model = model;
        this.year = year;
        this.color = color;
        this.fuelType = fuelType;
        this.sitCount = sitCount;
        this.power = power;
    }

    public getCarInfo(): string {
        return `We just bought a ${this.year} ${this.make} ${this.model} that runs on ${this.fuelType} and has ${this.sitCount} seats` + '\n' + (this.power ? `It has a power of ${this.power}` : '');
    }

    public drive(): void {
        console.log(`The ${this.make} ${this.model} is driving.`);
    }

}


