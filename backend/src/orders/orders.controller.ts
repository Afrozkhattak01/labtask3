import { Body, Controller, Headers, Post } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { AuthService } from '../auth/auth.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrdersService } from './orders.service';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly authService: AuthService,
  ) {}

  @Post()
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Place an order, as a guest or logged in' })
  async create(
    @Body() data: CreateOrderDto,
    @Headers('authorization') authorization?: string,
  ) {
    const user = await this.authService.getOptionalUser(authorization);
    return this.ordersService.create(data, user);
  }
}
