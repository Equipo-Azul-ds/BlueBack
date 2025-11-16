import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindManyOptions, Like, In, FindOptionsOrder } from 'typeorm';
import { Kahoot } from 'src/kahoot/domain/entities/kahootentity'; 
import { KahootFinderParams } from 'src/kahoot/application/dtos/KahootFinderParams';
import { IKahootRepository } from 'src/kahoot/domain/repositories/IKahootRepository'; 



interface FindResult {
  kahoots: Kahoot[];
  totalCount: number;
}



@Injectable()
export class KahootRepository implements IKahootRepository {

  constructor(
    @InjectRepository(Kahoot)
    private readonly repository: Repository<Kahoot>,
  ) {}

  
  async findFeatured(limit: number = 10): Promise<Kahoot[]> {
    
    const entities = await this.repository.find({
      take: limit, 
      order: {
        
        likesCount: 'DESC', 
        createdAt: 'DESC',  
      }as FindOptionsOrder<Kahoot>,

    });


    return entities;
  }

  async findAndCountByFilters(params: KahootFinderParams): Promise<FindResult> {
    

    const findOptions: FindManyOptions<Kahoot> = {
      take: params.limit, 
      skip: (params.page - 1) * params.limit, 
      order: {
        [params.orderBy || 'createdAt']: params.order, 
      },
      where: this.buildWhereClause(params),
    };


    const [entities, totalCount] = await this.repository.findAndCount(findOptions);


    const kahoots = entities;

    return {
      kahoots,
      totalCount,
    };
  }



  private buildWhereClause(params: KahootFinderParams) {
      const where: any = {};
      

      if (params.q) {
          where.title = Like(`%${params.q}%`);
      }
      

      if (params.themes && params.themes.length > 0) {
    
          where.theme = In(params.themes);
      }
      
      //where.status = params.status;
      where.visibility = params.visibility;
      
      return where;
  }
}