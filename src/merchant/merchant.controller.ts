import { Body, Controller, Post, UploadedFile, UseGuards, UseInterceptors, Req } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt.guard';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { MerchantService } from './merchant.service';
import { UpdateMerchantDto } from './dto';
import { UserRole } from 'src/common/enums';
import { RolesGuard } from 'src/common/roles/roles.guard';
import { Roles } from 'src/common/roles/roles.decorator';


@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.MERCHANT)
@Controller('merchant')
export class MerchantController {
  constructor(private service: MerchantService) {}

  @Post('profile')
  updateProfile(@Body() dto: UpdateMerchantDto, @Req() req: any) {
    const userId = req.user.sub;
    return this.service.update(userId, dto);
  }

  @Post('profile/logo')
  @UseInterceptors(FileInterceptor('file', {
    storage: diskStorage({
      destination: 'uploads/logos',
      filename: (req, file, cb) => {
        const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, unique + extname(file.originalname));
      }
    })
  }))
  async uploadLogo(@UploadedFile() file: Express.Multer.File, @Req() req: any) {
    const userId = req.user.sub;
    const url = `/uploads/logos/${file.filename}`;
    const updated = await this.service.update(userId, { logoUrl: url });
    return { logoUrl: url, profile: updated };
  }
}
