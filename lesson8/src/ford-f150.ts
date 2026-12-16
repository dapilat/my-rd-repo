import { TruckClass } from './abstract-truck-class';

export class FordF150 extends TruckClass {
    public tow(): void {
        this.hitchTrailer();
        console.log(`The ${this.make} ${this.model} is towing a trailer with delay.`);
    }
}
