import { TruckClass } from './abstract-truck-class';

export class FordF250 extends TruckClass {
    public tow(): void {
        console.log(`The ${this.make} ${this.model} is towing a trailer without problems.`);
    }
}
