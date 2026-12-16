import { CustomerClass } from './customer-class-dz';
import { CustomerSummary } from './customer-summary-class';

export async function getCustomerInfoFromJson(): Promise<CustomerClass[]> {
    const customerAPIResponse = await fetch('https://jsonplaceholder.typicode.com/users/');
    const customerAPIResponseJson = await customerAPIResponse.json();
    return customerAPIResponseJson;
}

export async function PrintCustomerInfo(): Promise<void> {
    const customers = await getCustomerInfoFromJson();

    console.log('All customers:', customers);

    customers.forEach((customer, index) => {
        console.log(`Customer #${index + 1}:`, customer);
        console.log('Customer name:', customer.name);
        console.log('Customer city:', customer.address.city);
        console.log('Company:', customer.company.name);
    });
}

export async function CreateCustomerWithoutAddress(): Promise<CustomerSummary[]> {
    const customers = await getCustomerInfoFromJson();
    const summaries = customers.map(
        customer => new CustomerSummary(customer)
    );
    return summaries;
}


