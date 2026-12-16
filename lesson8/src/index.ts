import { Car } from './car';
import { driveCar, getCarInfo, getTruckInfo, driveTruck, towWithTruck } from './car-function';
import { Truck } from './truck';
import { CarClass } from './car-class';
import { FordF150 } from './ford-f150';
import { FordF250 } from './ford-f250';
import { CreateCustomerWithoutAddress } from './customer-functions';
import { VipCustomerClass, GoldVipCustomer } from './customers-abstraction';


const fordFocus: Car = {
    id: '1',
    make: 'Ford',
    model: 'Focus',
    year: 2020,
    color: 'blue',
    fuelType: 'gasoline',
    sitCount: 5
};

console.log(getCarInfo(fordFocus));

const mazdaCX5: Car = {
    id: '1',
    make: 'Mazda',
    model: 'CX5',
    year: 2014,
    color: 'blue',
    fuelType: 'gasoline',
    sitCount: 3,
    power: 200
};
console.log(getCarInfo(mazdaCX5));

const fordF150: Truck = {
    id: '3',
    make: 'Ford',
    model: 'F150',
    year: 2020,
    color: 'red',
    fuelType: 'diesel',
    sitCount: 6,
    loadCapacity: 1000,
    hasTrailer: true,
    trailerType: 'flatbed'
};

console.log(getTruckInfo(fordF150));

console.log('--------Example of Classes--------');

const toyotaCamry = new CarClass('4', 'Toyota', 'Camry', 2021, 'white', 'hybrid', 5, 200);
console.log(toyotaCamry.getCarInfo());
toyotaCamry.drive();

driveCar(toyotaCamry);


console.log('--------Example of Abstract Classes--------');
const f150 = new FordF150({
    id: '5',
    make: 'Ford',
    model: 'F150',
    year: 2021,
    color: 'red',
    fuelType: 'diesel',
    sitCount: 5,
    loadCapacity: 1000,
    hasTrailer: true,
    trailerType: 'flatbed'
});

const f250 = new FordF250({
    id: '6',
    make: 'Ford',
    model: 'F250',
    year: 2022,
    color: 'black',
    fuelType: 'diesel',
    sitCount: 5,
    loadCapacity: 1500,
    hasTrailer: false
});


driveTruck(f150);
driveTruck(f250);

towWithTruck(f150);
towWithTruck(f250);

console.log('-----------------Example of Customer Functions-----------------');
console.log('Customers without address and company info:', await CreateCustomerWithoutAddress());

console.log('-----------------Example of Customer Classes and methods-----------------');

const vipCustomer = new GoldVipCustomer({
    id: 7,
    name: 'John Doe',
    username: 'johndoe',
    email: 'john.doe@example.com',
    address: {
        street: '123 Main St',
        suite: 'Apt. 4',
        city: 'New York',
        zipcode: '10001',
        geo: {
            lat: '40.7128',
            lng: '-74.0060'
        }
    },
    phone: '555-1234',
    website: 'https://johndoe.example.com',
    company: {
        name: 'Example Inc.',
        catchPhrase: 'Making life easier through technology',
        bs: 'innovative enterprise solutions'
    },
    isVip: true,
    vipLevel: 5,
    vipBenefits: ['priority support', 'exclusive discounts']
} as VipCustomerClass);
vipCustomer.provideVipService();
