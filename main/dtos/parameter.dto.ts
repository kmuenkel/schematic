import { SearchableDto } from './searchable.dto';
import { DeclarationDto } from './declaration.dto';

export class ParameterDto extends SearchableDto {
  public name: string;
  public nullable: boolean;
  public default: unknown;
  public order: number;
  public declaration: DeclarationDto;

  constructor(name: string, declaration: DeclarationDto) {
    super();
    this.name = name;
    this.nullable = false;
    this.default = undefined;
    this.order = 0;
    this.declaration = declaration;
  }

  public setNullable(nullable: boolean): this {
    this.nullable = nullable;
    return this;
  }

  public setDefault(defaultValue: unknown): this {
    this.default = defaultValue;
    return this;
  }

  public setOrder(order: number): this {
    this.order = order;
    return this;
  }
}
