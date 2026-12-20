import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';

import { User } from '../auth/user.entity';
import { Product } from '../products/product.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order } from './order.entity';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepository: Repository<Order>,
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) {}

  findAll() {
    return this.orderRepository.find({
      relations: { items: true },
      order: { id: 'DESC', items: { id: 'ASC' } },
    });
  }

  findForUser(userId: number) {
    return this.orderRepository.find({
      where: { userId },
      relations: { items: true },
      order: { id: 'DESC', items: { id: 'ASC' } },
    });
  }

  async create(data: CreateOrderDto, user: User | null) {
    const products = await this.productRepository.findBy({
      id: In(data.items.map((item) => item.productId)),
    });
    const productsById = new Map(products.map((p) => [p.id, p]));

    let totalCents = 0;
    const items = data.items.map(({ productId, quantity }) => {
      const product = productsById.get(productId);
      if (!product) {
        throw new BadRequestException(
          'A product in your cart is no longer available',
        );
      }
      // Postgres decimals arrive as strings; add up in cents to avoid float drift.
      totalCents += Math.round(Number(product.price) * 100) * quantity;
      return {
        productId,
        quantity,
        productName: product.name,
        unitPrice: product.price,
      };
    });

    // save() writes the order and its items in one transaction.
    const order = await this.orderRepository.save(
      this.orderRepository.create({
        ...data,
        items,
        userId: user?.id ?? null,
        total: totalCents / 100,
      }),
    );

    return { id: order.id, total: order.total };
  }
}
