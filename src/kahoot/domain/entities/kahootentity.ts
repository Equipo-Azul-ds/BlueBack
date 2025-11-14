import { User } from "src/domain/aggregates/user.aggregate";
import { Slide } from "../entities/slide.entity";
import { IDkahoot } from "../value-object/idKahoot";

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

  constructor(
    id: string,
    title: string,
    description: string,
    visibility: string,
    authorId: string,
    fechaCreacion: Date,
    likes: number = 0,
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
    

}
}