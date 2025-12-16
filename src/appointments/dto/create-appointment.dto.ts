// appointments/dto/create-appointment.dto.ts
import { IsString, IsDate } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateAppointmentDto {
  @IsString()
  title: string;

  @IsDate()
  @Type(() => Date)
  date: Date;
}
