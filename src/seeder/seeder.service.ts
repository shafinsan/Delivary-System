import { Injectable, OnModuleInit } from '@nestjs/common';
import { UsersService } from '../users/users.service';

@Injectable()
export class SeederService implements OnModuleInit {
  constructor(private users: UsersService) {}
  async onModuleInit() {
    await this.users.createAdminIfNotExists();
  }
}
