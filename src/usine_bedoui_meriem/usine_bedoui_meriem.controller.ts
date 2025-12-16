import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Body,
  Param,UseInterceptors
} from '@nestjs/common';
import { UsineBedouiMeriemService } from './usine_bedoui_meriem.service';
import { CreateUsineBedouiMeriemDto } from './dto/create-usine_bedoui_meriem.dto';
import { UpdateUsineBedouiMeriemDto } from './dto/update-usine_bedoui_meriem.dto';
import { UsineStatutBedouiMeriemInterceptor } from './usine-statut-bedoui-meriem.interceptor';

@Controller('usines')
@UseInterceptors(UsineStatutBedouiMeriemInterceptor)
export class UsineController {
  constructor(private readonly usineService: UsineBedouiMeriemService) {}


  @Post()
  create(@Body() dto: CreateUsineBedouiMeriemDto) {
    return this.usineService.create(dto);
  }

  
  @Get()
  findAll() {
    return this.usineService.findAll();
  }

  
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usineService.findOne(id);
  }

  
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdateUsineBedouiMeriemDto,
  ) {
    return this.usineService.update(id, dto);
  }

 
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usineService.remove(id);
  }
}
