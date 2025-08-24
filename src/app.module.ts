import { Module, Logger} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { JwtModule} from '@nestjs/jwt';
import { JwtStrategy } from './auth/strategy/jwt.strategy';
import { UserSchema } from './auth/schema/user.schema';

@Module({
  imports: [
    JwtModule.register({
      secret: 'test123',
      signOptions: { expiresIn: '1h' },
    }),
],
  controllers: [AppController, AuthController],
  providers: [AppService, AuthService, JwtStrategy, UserSchema, Logger],
})
export class AppModule {}
