import { Injectable } from '@nestjs/common';
import { hash } from 'argon2';
import { UserType, ProfileType, AuthCredential } from '../../interface';

@Injectable()
export class UserSchema {
    private users = []

  public async insertOne(data: AuthCredential): Promise<UserType> | null {
    let id = 1;
    if (this.users.length > 0) {
        id = this.users[this.users.length - 1].id + 1
    }

    data.password = await hash(data.password);
    
    this.users.push({
        id,
        ...data
    });
    return this.users[id - 1];
  }

  public async findOne(payload: Partial<UserType>): Promise<UserType> | null {
    let getUser = this.users.find(user => user.email === payload.email);
    if (!getUser) {
        return null;
    }
    return getUser;
  }

}
