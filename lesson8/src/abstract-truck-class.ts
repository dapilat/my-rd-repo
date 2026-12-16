import { CarClass } from './car-class';
import { Truck } from './truck';


export abstract class TruckClass extends CarClass{
    public loadCapacity: number;
    public hasTrailer: boolean;
    public trailerType?: 'flatbed' | 'box' | 'tanker' | 'refrigerated';

    public constructor(truck: Truck) {
        super(truck.id, truck.make, truck.model, truck.year, truck.color, truck.fuelType, truck.sitCount, truck.power);

        this.loadCapacity = truck.loadCapacity;
        this.hasTrailer = truck.hasTrailer;
        this.trailerType = truck.trailerType;
    }
    public getTruckInfo(): string {
        return `${this.getCarInfo()}\nIt has a load capacity of ${this.loadCapacity} kg and ${this.hasTrailer ? 'has' : 'does not have'} a trailer.`;
    }

    public abstract tow(): void;

    protected hitchTrailer(): void {
        if (this.hasTrailer) {
            console.log(`The ${this.make} ${this.model} is hitching a ${this.trailerType} trailer.`);
        } else {
            console.log(`The ${this.make} ${this.model} does not have a trailer to hitch.`);
        }
    }
}
