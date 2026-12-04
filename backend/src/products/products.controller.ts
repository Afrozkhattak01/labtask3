
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';

import { ProductsService } from './products.service';
import { AuthGuard } from '../common/auth.guard';
import { PositiveNumberPipe } from '../common/positive-number.pipe';
import { LoggingInterceptor } from '../common/logging.interceptor';

@Controller('products')
@UseGuards(AuthGuard)
@UseInterceptors(LoggingInterceptor)
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll() {
    return this.productsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', PositiveNumberPipe) id: number) {
    return this.productsService.findOne(id);
  }

  @Post()
  create(@Body() product: { name: string; price: number; category: string }) {
    return this.productsService.create(product);
  }

  @Put(':id')
  update(
    @Param('id') id: string,
    @Body() data: { name?: string; price?: number; category?: string },
  ) {
    return this.productsService.update(Number(id), data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(Number(id));
  }
}
