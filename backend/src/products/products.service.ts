
import {
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Product } from './product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService implements OnModuleInit {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  async onModuleInit() {
    const count = await this.productRepository.count();

    if (count === 0) {
      const sampleProducts = [
        { name: 'Cappuccino', price: 450, category: 'Coffee' },
        { name: 'Latte', price: 500, category: 'Coffee' },
        { name: 'Chocolate Cake', price: 650, category: 'Dessert' },
      ];

      await this.productRepository.save(sampleProducts);
      console.log('Sample products added successfully');
    }
  }

  findAll() {
    return this.productRepository.find();
  }

  async findOne(id: number) {
    const product = await this.productRepository.findOneBy({ id });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async create(data: CreateProductDto) {
    const product = this.productRepository.create(data);
    return this.productRepository.save(product);
  }

  async update(id: number, data: UpdateProductDto) {
    const product = await this.findOne(id);

    Object.assign(product, data);

    return this.productRepository.save(product);
  }

  async remove(id: number) {
    const product = await this.findOne(id);

    await this.productRepository.remove(product);

    return {
      message: 'Product deleted successfully',
    };
  }
}
