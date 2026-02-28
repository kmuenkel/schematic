import { SearchableDto } from './searchable.dto';
import { ParameterDto } from './parameter.dto';
import { Inheritance } from '../models/inheritance.enum';
import { Visibility } from '../models/visibility.enum';

export class MethodDto extends SearchableDto {
  public name: string;
  public type: string;
  public visibility: Visibility;
  public isStatic: boolean;
  public inheritance: Inheritance;
  public parameters: Collection<ParameterDto>;
}
