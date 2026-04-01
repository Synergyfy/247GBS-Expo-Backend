import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit
{
  constructor() {
    super(); // Prisma 6 automatically reads .env
  }

  async onModuleInit() {
    await this.$connect();
  }
}