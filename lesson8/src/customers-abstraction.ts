import {CustomerClass} from './customer-class-dz';

export abstract class VipCustomerClass extends CustomerClass {
    public isVip: boolean;
    public vipLevel: number;
    public vipBenefits?: string[];

    public constructor(customer: VipCustomerClass) {
        super(
            customer.id,
            customer.name,
            customer.username,
            customer.email,
            customer.address,
            customer.phone,
            customer.website,
            customer.company
        );

        this.isVip = customer.isVip;
        this.vipLevel = customer.vipLevel;
        this.vipBenefits = customer.vipBenefits;
    }

    protected getVipBenefitsInfo(): string[] {
        if (this.isVip && this.vipBenefits) {
            return this.vipBenefits.map((benefit, index) => `${this.name} - Benefit #${index + 1}: ${benefit}`);
        }
        return [];
    }

    public abstract provideVipService(): void;
}


export class GoldVipCustomer extends VipCustomerClass {
    public provideVipService(): void {
        console.log(`${this.name} is a Gold VIP customer with level ${this.vipLevel}.`);
        const benefitsInfo = this.getVipBenefitsInfo();
        benefitsInfo.forEach((info) => console.log(info));
    }
}

export class PlatinumVipCustomer extends VipCustomerClass {
    public provideVipService(): void {
        console.log(`${this.name} is a Platinum VIP customer with level ${this.vipLevel}.`);
        const benefitsInfo = this.getVipBenefitsInfo();
        benefitsInfo.forEach((info) => console.log(info));
    }
}
