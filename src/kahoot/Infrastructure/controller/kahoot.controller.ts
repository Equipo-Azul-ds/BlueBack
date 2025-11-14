import { 
    Controller, 
    Get, 
    Query, 
    HttpStatus, 
    HttpException, 
    ParseIntPipe, 
    DefaultValuePipe 
  } from '@nestjs/common';
  

  import { GetFeaturedKahoots, SearchKahoots } from '../../application/kahoot.service';
  import { Kahoot } from 'src/domain/aggregates/kahoot.aggregate';
  import { KahootFinderParams } from 'src/kahoot/application/dtos/KahootFinderParams';
  

  interface KahootResponse {
    data: Kahoot[];
    pagination: {
      page: number;
      limit: number;
      totalCount: number;
      totalPages: number;
    };
  }
  
  @Controller('kahoots')
  export class KahootController {
  
    constructor(
      private readonly searchKahoots: SearchKahoots,
      private readonly getFeaturedKahoots: GetFeaturedKahoots,
      ) {}
  
    @Get() 
    async findKahoots(

      @Query('limit', new DefaultValuePipe(20), ParseIntPipe) limit: number, 
      @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number, 
      @Query('order', new DefaultValuePipe('asc')) order: 'asc' | 'desc',
      @Query('q') q?: string,
      @Query('themes') themes?: string | string[], 
      @Query('orderBy') orderBy?: string, 
    ): Promise<KahootResponse> { 
  
      try {
        if (limit <= 0 || page <= 0) {
          throw new HttpException(
            'Bad Request: Los parámetros limit y page deben ser números enteros positivos.', 
            HttpStatus.BAD_REQUEST
          );
        }
        
        const parsedThemes = themes 
          ? (Array.isArray(themes) ? themes : themes.toString().split(',').map(t => t.trim())) 
          : undefined;
        

        const params: KahootFinderParams = {
          q,
          themes: parsedThemes,
          limit,
          page,
          orderBy,
          order,
          status: 'published',
          visibility: 'public'
        };
    

        const result: KahootResponse = await this.searchKahoots.execute(params);
    

        return result; 
    
      } catch (error) {

        if (error instanceof Error && error.message.includes('Parámetros de query inválidos')) {
          throw new HttpException(error.message, HttpStatus.BAD_REQUEST);
        }
        
        console.error('Error al buscar Kahoots:', error);
        throw new HttpException('Error interno del servidor al procesar la búsqueda.', HttpStatus.INTERNAL_SERVER_ERROR);
      }
    }

    @Get('featured')
    async findFeatured(
      // limit (opcional): number - Límite de resultados (default: 10) 
      @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    ): Promise<KahootResponse[]> {
      try {
        if (limit <= 0) {
          throw new HttpException(
            'Bad Request: El parámetro limit debe ser un número entero positivo.',
            HttpStatus.BAD_REQUEST
          );
        }
      
        const kahoots: Kahoot[] = await this.getFeaturedKahoots.execute(limit);
      
        // Mapear los Agregados Kahoot a DTOs de Respuesta si es necesario
        // Aquí, asumimos que Kahoot es compatible con KahootResponse
        return kahoots as unknown as KahootResponse[]; 
      
      } catch (error) {
        console.error('Error al recuperar contenido destacado:', error);
        // 500 Internal Server Error: Error al recuperar contenido destacado 
        throw new HttpException(
          'Error interno del servidor al procesar la búsqueda de destacados.', 
          HttpStatus.INTERNAL_SERVER_ERROR
        );
      }
    }
  }