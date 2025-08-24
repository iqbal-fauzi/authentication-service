import { Injectable, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserSchema } from './schema/user.schema';
import { verify} from 'argon2';
import { UserType, ResponseType, ProfileType, AuthCredential } from '../interface';

@Injectable()
export class AuthService {

  constructor(
    private readonly jwtService: JwtService,
    private readonly userSchema: UserSchema,
    private readonly logger: Logger
  ) {}

  public async createToken(data: UserType): Promise<string> {
    let result = await this.jwtService.sign(data);
    return result
  }

  public async getProfile(data: UserType): Promise<ResponseType> {
    const getUser = await this.userSchema.findOne(data);
    if (!getUser) {
      this.logger.error({
        ctx: '[Get Profile] getProfile',
        message: `No user found with id: ${data.email}`
      });
      throw new HttpException('No user found', HttpStatus.NOT_FOUND);
    }

    const profileData: ProfileType = {
        id: getUser.id,
        email: getUser.email
    }
    return {
      statusCode: HttpStatus.OK,
      message: 'User found',
      data: profileData
    };
  }

  public async register(data: AuthCredential): Promise<ResponseType> {
    const getUser = await this.userSchema.findOne(data);
    if (getUser) {
      this.logger.error({
        ctx: '[Register] register',
        message: `User already exists with email: ${data.email}`
      })
      throw new HttpException('User already exists', HttpStatus.CONFLICT);
    }

    const savedUser = await this.userSchema.insertOne(data);
    if (!savedUser) {
      this.logger.error({
        ctx: '[Register] register',
        message: `Error in registering user with email: ${data.email}`
      })
      throw new HttpException('Error in registering user', HttpStatus.INTERNAL_SERVER_ERROR);
    }

    return {
      statusCode: HttpStatus.CREATED,
      message: 'User registered successfully'
    };
  }

  public async verifyPassowrd(password: string, profilePassword: string): Promise<boolean> {
    const isValid = await verify(profilePassword, password);
    if (isValid) {
        return true;
    } else {
        return false;
    }
  }

  public async login(data: AuthCredential): Promise<ResponseType> {
    const user = await this.userSchema.findOne(data);
    if (!user) {
      this.logger.error({
        ctx: '[Login] login',
        message: `User not found with email: ${data.email}`
      })
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    const isValid = await this.verifyPassowrd(data.password, user.password);
    if (!isValid) {
      this.logger.error({
        ctx: '[Login] login',
        message: `Invalid password for email: ${data.email}`
      })
      throw new HttpException('invalid password', HttpStatus.UNAUTHORIZED);
    }
    
    const token = await this.createToken(user);
    return {
      statusCode: HttpStatus.OK,
      message: 'Login successful',
      data: { token }
    };
  }
}
