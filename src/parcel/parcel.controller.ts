import { Body, Controller, Get, Post, Query, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.guard';

import { UserRole } from '../common/enums';
import { ParcelService } from './parcel.service';
import { CreateParcelDto } from './dto';
import { RolesGuard } from 'src/common/roles/roles.guard';
import { Roles } from 'src/common/roles/roles.decorator';


@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.MERCHANT)
@Controller('merchant/parcels')
export class ParcelController {
  constructor(private service: ParcelService) {}

  @Post()
  create(@Body() dto: CreateParcelDto) { return this.service.create(dto as any); }

  @Get()
  list(@Req() req: any) { return this.service.listByMerchant(req.user.sub); }

  @Get('customer-lookup')
  lookup(@Query('phone') phone: string) { return this.service.customerLookup(phone); }
}
