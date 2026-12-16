import { Car } from './car';
import { Truck } from './truck';
import { CarClass } from './car-class';
import { TruckClass } from './abstract-truck-class';


export function getCarInfo(car: Car): string {
    return `We just bought a ${car.year} ${car.make} ${car.model} that runs on ${car.fuelType} and has ${car.sitCount} seats${car.power ? ` It has a power of ${car.power}` : ''}`;
}

export function getTruckInfo(truck: Truck): string {
    return `${getCarInfo(truck)}It has a load capacity of ${truck.loadCapacity} kg and ${truck.hasTrailer ? 'has' : 'does not have'} a trailer.`;
}

export function driveCar(car: CarClass): void {
    console.log(`We are getting the car: ${car.getCarInfo()} and we are starting to drive it...`);
    car.drive();
}

export function driveTruck(truck: TruckClass): void {
    console.log(`We are getting the truck: ${truck.getTruckInfo()} and we are starting to drive it...`);
    truck.drive();
}

export function towWithTruck(truck: TruckClass): void {
    console.log(`We are getting the truck: ${truck.getTruckInfo()} and we are starting to tow with it...`);
    truck.tow();
}

