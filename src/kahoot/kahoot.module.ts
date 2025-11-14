import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KahootRepository } from './Infrastructure/typeORM/KahootRepository'
import { KahootController } from './Infrastructure/controller/kahoot.controller';
import { KahootService } from './application/kahoot.service';

@Module({
  controllers: [KahootController],
  providers: [KahootRepository,KahootService,
  
    {
      provide: 'IKahootRepository', 
      useClass: KahootRepository,
    },
  ]
})
export class KahootModule {}
