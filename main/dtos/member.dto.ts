import { SearchableDto } from './searchable.dto';
import { DeclarationDto } from './declaration.dto';

export class MemberDto extends SearchableDto {
  public name: string;
  public type: string;
  public declaration: DeclarationDto;
  public isOptional: boolean;
  public default: DeclarationDto;
  public isStatic: boolean;
  public isReadonly: boolean;
  public classifier: boolean;
}
