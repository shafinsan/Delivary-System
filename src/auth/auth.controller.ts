import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ForgotDto, LoginDto, RegisterDto, ResetDto } from './dto';
import { JwtAuthGuard } from './jwt.guard';

@Controller('auth')
export class AuthController {
  constructor(private service: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.service.register(dto);
  }

  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.service.login(dto.phone, dto.password);
  }

  @Post('forgot')
  forgot(@Body() dto: ForgotDto) {
    return this.service.forgot(dto.phone);
  }

  @Post('reset')
  reset(@Body() dto: ResetDto) {
    return this.service.reset(dto.phone, dto.code, dto.newPassword);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  me(@Req() req: any) {
    return req.user;
  }
}
