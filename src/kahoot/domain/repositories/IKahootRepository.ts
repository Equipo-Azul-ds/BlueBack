import { Kahoot } from 'src/kahoot/domain/entities/kahootentity'; 
import { KahootFinderParams } from 'src/kahoot/application/dtos/KahootFinderParams';


interface FindResult {
  kahoots: Kahoot[];
  totalCount: number;
}


export interface IKahootRepository {
  
  findAndCountByFilters(params: KahootFinderParams): Promise<FindResult>;

  findFeatured(limit: number): Promise<Kahoot[]>;
  
}