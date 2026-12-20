import {
  Body,
  Controller,
  Get,
  Headers,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

import { AuthService } from '../auth/auth.service';
import { User } from '../auth/user.entity';
import { AdminGuard, AuthGuard, CurrentUser } from '../common/auth.guard';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrdersService } from './orders.service';

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
  constructor(
    private readonly ordersService: OrdersService,
    private readonly authService: AuthService,
  ) {}

  @Get()
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get every order (admin only)' })
  findAll() {
    return this.ordersService.findAll();
  }

  @Get('mine')
  @UseGuards(AuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: "Get the logged-in user's orders" })
  findMine(@CurrentUser() user: User) {
    return this.ordersService.findForUser(user.id);
  }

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
