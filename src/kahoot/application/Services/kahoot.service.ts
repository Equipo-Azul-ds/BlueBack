import { Inject, Injectable } from '@nestjs/common';
import { Kahoot } from 'src/domain/aggregates/kahoot.aggregate';
import type { IKahootRepository } from 'src/kahoot/domain/repositories/IKahootRepository';
import { KahootFinderParams } from 'src/kahoot/application/dtos/KahootFinderParams';
import { Theme } from '../../domain/entities/theme';

interface PaginatedKahootResponse {
  data: Kahoot[];
  pagination: {
    page: number;
    limit: number;
    totalCount: number;
    totalPages: number;
  };
}

@Injectable()
export class KahootService {}

@Injectable()
export class GetFeaturedKahoots {
  constructor(
    @Inject('IKahootRepository') 
    private readonly kahootRepository: IKahootRepository,
  ) {}

  async execute(limit: number = 10): Promise<Kahoot[]> {
    const featuredKahoots = await this.kahootRepository.findFeatured(limit);
    
    return featuredKahoots;
  }
}



export class SearchKahoots {
  constructor(private readonly kahootRepository: IKahootRepository) {}


  async execute(params: KahootFinderParams): Promise<PaginatedKahootResponse> {
    const queryParams: KahootFinderParams = {
      ...params,
      status: 'published',
      visibility: 'public',
    };


    const result = await this.kahootRepository.findAndCountByFilters(queryParams);
    

    const totalPages = Math.ceil(result.totalCount / params.limit);

    return {
      data: result.kahoots, 
      pagination: {
        page: params.page,
        limit: params.limit,
        totalCount: result.totalCount,
        totalPages: totalPages,
      },
    };
  }
}


