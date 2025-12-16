import { IsString, IsBoolean, IsNumber, IsDate, IsInt, Min, Max  } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateUsineBedouiMeriemDto {
  @IsString()
  nom: string;

  @IsDate()
  @Type(() => Date)
  dateConstruction: Date;

  @IsBoolean()
  statut: boolean;

 @IsInt()
  @Min(1)
  @Max(100)
  nbrEmployee: number;
}
