import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    console.log('================ LOGIN DEBUG =================');
    console.log('EMAIL INPUT:', JSON.stringify(email));
    console.log('PASSWORD INPUT:', JSON.stringify(password));

    const user = await this.usersService.findByEmail(email);

    console.log('USER FROM DB:', user);

    if (!user) {
      console.log('❌ Usuario no existe');
      throw new UnauthorizedException('Usuario no existe');
    }

    console.log('HASH IN DB:', user.password);

    const ok = await bcrypt.compare(password, user.password);

    console.log('BCRYPT RESULT:', ok);

    if (!ok) {
      console.log('❌ Password incorrecta');
      throw new UnauthorizedException('Credenciales inválidas');
    }

    console.log('✅ LOGIN OK');

    const payload = {
      sub: user.id,
      email: user.email,
    };

    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
