import { CustomerClass } from './customer-class-dz';

export class CustomerSummary {
    public id: number;
    public name: string;

    public constructor(customer: CustomerClass) {
        this.id = customer.id;
        this.name = customer.name;
    }
}
