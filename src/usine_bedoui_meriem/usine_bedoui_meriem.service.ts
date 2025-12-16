// usine_bedoui_meriem.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usine } from './usine_bedoui_meriem.entity';
import { CreateUsineBedouiMeriemDto } from './dto/create-usine_bedoui_meriem.dto';
import { UpdateUsineBedouiMeriemDto } from './dto/update-usine_bedoui_meriem.dto';
import { ObjectId } from 'mongodb';

@Injectable()
export class UsineBedouiMeriemService {
  constructor(
    @InjectRepository(Usine)
    private readonly usineRepo: Repository<Usine>,
  ) {}

  // CREATE
  create(dto: CreateUsineBedouiMeriemDto) {
    const usine = this.usineRepo.create(dto);
    return this.usineRepo.save(usine);
  }

  // READ ALL
  findAll() {
    return this.usineRepo.find();
  }

  // READ ONE
  findOne(id: string) {
    return this.usineRepo.findOne({
      where: { id: new ObjectId(id) },
    });
  }

  // UPDATE
  update(id: string, dto: UpdateUsineBedouiMeriemDto) {
    return this.usineRepo.update(
      { id: new ObjectId(id) },
      dto,
    );
  }

  // DELETE
  remove(id: string) {
    return this.usineRepo.delete({
      id: new ObjectId(id),
    });
  }
}
