import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
    private product = [
        { 'id': 1, "product": "Phone", "cost": 20000 },
        { 'id': 2, "product": "Tablet", "cost": 30000 },
        { 'id': 3, "product": "Laptop", "cost": 80000 }
    ]

    getProduct() {
        return this.product;
    }

    getProductById(id: number) {
        return this.product.find((product) => product.id === id)            // Used to search for the particular id inside the array. 
    }
}
