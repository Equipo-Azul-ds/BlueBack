import { Test, TestingModule } from '@nestjs/testing';
import { KahootService } from './Services/kahoot.service';

describe('KahootService', () => {
  let service: KahootService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [KahootService],
    }).compile();

    service = module.get<KahootService>(KahootService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
