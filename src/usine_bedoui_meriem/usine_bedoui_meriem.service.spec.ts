import { Test, TestingModule } from '@nestjs/testing';
import { UsineBedouiMeriemService } from './usine_bedoui_meriem.service';

describe('UsineBedouiMeriemService', () => {
  let service: UsineBedouiMeriemService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsineBedouiMeriemService],
    }).compile();

    service = module.get<UsineBedouiMeriemService>(UsineBedouiMeriemService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
