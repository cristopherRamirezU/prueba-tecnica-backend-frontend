import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() body: any) {
    console.log('🔥🔥🔥 LOGIN ENDPOINT HIT 🔥🔥🔥');
    console.log('BODY:', body);
    return this.authService.login(body.email, body.password);
  }
}
