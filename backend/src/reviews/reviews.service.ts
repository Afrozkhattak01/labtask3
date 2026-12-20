import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { ProductsService } from '../products/products.service';
import { CreateReviewDto } from './dto/create-review.dto';
import { Review } from './review.entity';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
    private readonly productsService: ProductsService,
  ) {}

  findAll() {
    return this.reviewRepository.find({
      relations: { product: true },
      order: { id: 'DESC' },
    });
  }

  async create(data: CreateReviewDto) {
    if (data.productId) {
      await this.productsService.findOne(data.productId);
    }
    return this.reviewRepository.save(this.reviewRepository.create(data));
  }
}
