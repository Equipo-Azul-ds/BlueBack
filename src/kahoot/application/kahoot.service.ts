import { Inject, Injectable } from '@nestjs/common';
import { Kahoot } from 'src/domain/aggregates/kahoot.aggregate';
import type { IKahootRepository } from 'src/kahoot/domain/repositories/IKahootRepository';
import { KahootFinderParams } from 'src/kahoot/application/dtos/KahootFinderParams';

// Definición de la estructura de la respuesta paginada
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
  // Inyectamos la interfaz del repositorio (DI)
  constructor(
    @Inject('IKahootRepository') // Usamos un token si no usamos el nombre de la clase
    private readonly kahootRepository: IKahootRepository,
  ) {}

  async execute(limit: number = 10): Promise<Kahoot[]> {
    // Aquí podrías agregar lógica de negocio adicional si fuera necesaria
    
    // Llamamos al método del repositorio para obtener los datos
    const featuredKahoots = await this.kahootRepository.findFeatured(limit);
    
    return featuredKahoots;
  }
}

export class SearchKahoots {
  constructor(private readonly kahootRepository: IKahootRepository) {}


  async execute(params: KahootFinderParams): Promise<PaginatedKahootResponse> {
    
    // --- 1. Aplicación de Reglas de Negocio Implícitas (si no están en el DTO) ---
    // Aunque el DTO ya los tiene, se reconfirma que solo se buscarán publicados y públicos.
    // Esto asegura que el CU siempre cumpla con el requisito H6.1/H6.3.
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


