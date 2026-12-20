import { BadRequestException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';

import { Product } from '../products/product.entity';
import { Order } from './order.entity';
import { OrdersService } from './orders.service';

const customer = {
  name: 'Test Buyer',
  email: 'buyer@example.com',
  phone: '03001234567',
  address: '1 Main Road',
  city: 'Peshawar',
  country: 'Pakistan',
  zip: '25000',
};

describe('OrdersService', () => {
  let service: OrdersService;
  const save = jest.fn(async (order) => ({ id: 1, ...order }));

  beforeEach(async () => {
    save.mockClear();
    const module = await Test.createTestingModule({
      providers: [
        OrdersService,
        {
          provide: getRepositoryToken(Order),
          useValue: { create: (order: unknown) => order, save },
        },
        {
          provide: getRepositoryToken(Product),
          useValue: {
            findBy: async () => [
              { id: 1, name: 'Mug', price: '0.10' },
              { id: 2, name: 'Kettle', price: '59.99' },
            ],
          },
        },
      ],
    }).compile();

    service = module.get(OrdersService);
  });

  it('totals the order from database prices', async () => {
    const items = [
      { productId: 1, quantity: 3 },
      { productId: 2, quantity: 2 },
    ];

    expect(await service.create({ ...customer, items }, null)).toEqual({
      id: 1,
      total: 120.28,
    });
    expect(save.mock.calls[0][0].items[1]).toMatchObject({
      productName: 'Kettle',
      unitPrice: '59.99',
    });
  });

  it('rejects a product that does not exist', async () => {
    const items = [{ productId: 99, quantity: 1 }];

    await expect(service.create({ ...customer, items }, null)).rejects.toThrow(
      BadRequestException,
    );
    expect(save).not.toHaveBeenCalled();
  });
});
