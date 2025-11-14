import { Test, TestingModule } from '@nestjs/testing';
import { KahootController } from './kahoot.controller';

describe('KahootController', () => {
  let controller: KahootController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [KahootController],
    }).compile();

    controller = module.get<KahootController>(KahootController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
