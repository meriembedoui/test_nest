// appointments/appointment.entity.ts
import {
  Entity,
  ObjectIdColumn,
  Column,
  CreateDateColumn,
  AfterInsert,
  AfterLoad,
} from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity()
export class Appointment {
  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  title: string;

  @Column()
  date: Date;

  @CreateDateColumn()
  createdAt: Date;

  @AfterInsert()
  afterInsert() {
    console.log('Rendez-vous ajouté');
  }

  @AfterLoad()
  afterLoad() {
    console.log('Rendez-vous récupéré');
  }
}
