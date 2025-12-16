import {
  Entity,
  ObjectIdColumn,
  Column,
  BeforeInsert
} from 'typeorm';
import { ObjectId } from 'mongodb';

@Entity()
export class Usine {

  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  nom: string;

  @Column()
  dateConstruction: Date;

  @Column()
  statut: boolean;

  @Column()
  nbrEmployee: number;

    @BeforeInsert()
  augmenterNbrEmployee() {
    this.nbrEmployee = this.nbrEmployee + 10;
  }

}
