// app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppointmentsModule } from './appointments/appointments.module';
import { UsineBedouiMeriemModule } from './usine_bedoui_meriem/usine_bedoui_meriem.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mongodb',
      url: 'mongodb://localhost:27017/AppointmentTest',
      autoLoadEntities: true,
      synchronize: true,
    }),
    AppointmentsModule,
    UsineBedouiMeriemModule,
  ],
})
export class AppModule {}
