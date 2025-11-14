import { IsInt, Min, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';

export class KahootFinderParams {

    q?: string; 
  
    themes?: string[];
  
    @Type(() => Number)
    @IsInt({ message: 'El parámetro limit debe ser un número entero.' })
    @Min(1, { message: 'El parámetro limit debe ser mayor o igual a 1.' })
    @IsOptional()
    limit: number = 10; 

    @Type(() => Number)
    @IsInt({ message: 'El parámetro page debe ser un número entero.' })
    @Min(1, { message: 'El parámetro page debe ser mayor o igual a 1.' })
    @IsOptional()
    page: number = 1;

    orderBy?: string;

    order: 'asc' | 'desc';

    status: 'published'; 
  
    visibility: 'public'; 
  }