import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import { CreateReviewDto } from './dto/create-review.dto';
import { ReviewsService } from './reviews.service';

@ApiTags('Reviews')
@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get()
  @ApiOperation({ summary: 'Get all reviews, newest first' })
  findAll() {
    return this.reviewsService.findAll();
  }

  @Post()
  @ApiOperation({ summary: 'Write a review' })
  create(@Body() data: CreateReviewDto) {
    return this.reviewsService.create(data);
  }
}
