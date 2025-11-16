import { User } from "src/domain/aggregates/user.aggregate";
import { Slide } from "../entities/slide.entity";
import { IDkahoot } from "src/kahoot/domain/value-object/IDkahoot";

export class Kahoot {
  id: IDkahoot;
  title: string;
  description: string;
  visibility: string;
  kahootImage?: URL;
  authorId: string;
  slides?: Slide[];
  fechaCreacion: Date;
  likes: number;
  theme: string;

  constructor(
    id: string,
    title: string,
    description: string,
    visibility: string,
    authorId: string,
    fechaCreacion: Date,
    likes: number = 0,
    theme: string,
    kahootImage?: URL,
    slides: Slide[] = [],
    

) {
    this.id= new IDkahoot(id);
    this.title= title;
    this.description = description;
    this.kahootImage = kahootImage;
    this.visibility = visibility;
    this.authorId = authorId;
    this.slides = slides;
    this.fechaCreacion = fechaCreacion;
    this.likes = likes;
    this.theme;
    
}
}