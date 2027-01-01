import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MakananModule } from './makanan/makanan.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, MakananModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
