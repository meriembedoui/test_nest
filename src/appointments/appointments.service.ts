// appointments/appointments.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './appointment.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private readonly appointmentRepo: Repository<Appointment>,
  ) {}

  create(dto: CreateAppointmentDto) {
    const appointment = this.appointmentRepo.create(dto);
    return this.appointmentRepo.save(appointment);
  }

  findAll() {
    return this.appointmentRepo.find({
      order: { date: 'ASC' },
    });
  }
  findAllSorted() {
  return this.appointmentRepo.find({
    order: { date: 'ASC' },
  });
}

}
