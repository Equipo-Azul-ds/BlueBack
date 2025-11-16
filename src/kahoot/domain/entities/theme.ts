// src/themes/domain/theme.entity.ts
export class Theme {
    private readonly id: string;
    private name: string;
    private description: string;
    private kahootCount: number;
  
    constructor(
      id: string,
      name: string,
      description: string,
      kahootCount: number,
    ) {
      this.id = id;
      this.name = name;
      this.description = description;
      this.kahootCount = kahootCount;
    }
  
    public getId(): string {
      return this.id;
    }
  
    public getName(): string {
      return this.name;
    }
  
    public getDescription(): string {
      return this.description;
    }
  
    public getKahootCount(): number {
      return this.kahootCount;
    }
  
    static create({ id, name, description, kahootCount }: { id: string, name: string, description: string, kahootCount: number }): Theme {
        return new Theme(id, name, description, kahootCount);
    }
  }