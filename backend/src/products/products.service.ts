
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class ProductsService {
  private products = [
    { id: 1, name: 'Cappuccino', price: 450, category: 'Coffee' },
    { id: 2, name: 'Latte', price: 500, category: 'Coffee' },
    { id: 3, name: 'Chocolate Cake', price: 650, category: 'Dessert' },
  ];

  findAll() {
    return this.products;
  }

  findOne(id: number) {
    const product = this.products.find(p => p.id === id);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  create(product: { name: string; price: number; category: string }) {
    const newProduct = {
      id: Math.max(0, ...this.products.map(p => p.id)) + 1,
      ...product,
    };

    this.products.push(newProduct);
    return newProduct;
  }

  update(id: number, data: Partial<{ name: string; price: number; category: string }>) {
    const product = this.findOne(id);
    Object.assign(product, data);
    return product;
  }

  remove(id: number) {
    this.findOne(id);
    this.products = this.products.filter(p => p.id !== id);
    return { message: 'Product deleted successfully' };
  }
}
