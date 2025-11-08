import { Body, Controller, Delete, Get, Param, Patch, Post, UseGuards, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { StoreService } from './store.service';
import { CreateStoreDto } from './dto';
import { UserRole } from 'src/common/enums';
import { RolesGuard } from 'src/common/roles/roles.guard';
import { Roles } from 'src/common/roles/roles.decorator';


@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.MERCHANT)
@Controller('merchant/stores')
export class StoreController {
  constructor(private service: StoreService) {}

  @Post()
  create(@Body() dto: CreateStoreDto, @Req() req: any) {
    return this.service.create(req.user.sub, dto);
  }

  @Get()
  list(@Req() req: any) {
    return this.service.list(req.user.sub);
  }

  @Get(':id')
  get(@Param('id') id: string, @Req() req: any) {
    return this.service.getOne(req.user.sub, id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: Partial<CreateStoreDto>, @Req() req: any) {
    return this.service.update(req.user.sub, id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Req() req: any) {
    return this.service.remove(req.user.sub, id);
  }
}
