import { SearchableDto } from './searchable.dto';
import { DeclarationDto } from './declaration.dto';

export class ParameterDto extends SearchableDto {
  public name: string;
  public nullable: boolean;
  public default: unknown;
  public order: number;
  public declaration: DeclarationDto;
}
