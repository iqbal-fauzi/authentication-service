import { Controller, Get, Post, Body, UseGuards, Request, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guard/jwt.guard';
import { LoginDto, RegisterDto } from './user.dto';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/login')
  public async login(
    @Body() data: LoginDto,
  ) {
    return await this.authService.login(data);
  }


  @Get('/profile')
  @UseGuards(JwtAuthGuard)
  profile(
    @Request() req
  ) {
    return this.authService.getProfile(req.user);
  }


  @Post('/register')
  register(
    @Body() data: RegisterDto,
  ) {
    return this.authService.register(data);
  }
}
