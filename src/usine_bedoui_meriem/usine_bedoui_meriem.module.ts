import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsineController } from './usine_bedoui_meriem.controller';
import { UsineBedouiMeriemService } from './usine_bedoui_meriem.service';
import { Usine } from './usine_bedoui_meriem.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Usine])],
  controllers: [UsineController],
  providers: [UsineBedouiMeriemService],
})
export class UsineBedouiMeriemModule {}
