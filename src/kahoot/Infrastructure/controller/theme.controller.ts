import { Controller, Get, HttpStatus } from '@nestjs/common';
import { ThemeDto } from 'src/kahoot/application/dtos/themeDTO';
import { ThemesService } from 'src/kahoot/application/Services/theme.service';


@Controller('themes')
export class ThemeController {
  constructor(private readonly themesService: ThemesService) {}

  @Get()
  async getThemes(): Promise<ThemeDto[]> {
    try {
      const themes = await this.themesService.execute();
      return themes.map(ThemeDto.fromDomain);
    } catch (error) {

      console.error("Error al recuperar temas:", error);
      throw new Error('Error al recuperar temas'); 
    }
  }
}