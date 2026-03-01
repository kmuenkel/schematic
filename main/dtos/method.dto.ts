import { SearchableDto } from './searchable.dto';
import { ParameterDto } from './parameter.dto';
import { Inheritance } from '../models/inheritance.enum';
import { Visibility } from '../models/visibility.enum';
import { Collection } from '../../collection';

export class MethodDto extends SearchableDto {
  public name: string;
  public type: string;
  public visibility: Visibility;
  public isStatic: boolean;
  public inheritance: Inheritance;
  public parameters: Collection<ParameterDto>;

  constructor(name: string, type: string, visibility: Visibility, isStatic: boolean, inheritance: Inheritance) {
    super();
    this.name = name;
    this.type = type;
    this.visibility = visibility;
    this.isStatic = isStatic;
    this.inheritance = inheritance;
    this.parameters = new Collection<ParameterDto>();
  }

  public addParameter(parameter: ParameterDto): this {
    this.parameters.add(parameter);
    return this;
  }

  public removeParameter(parameter: ParameterDto): this {
    this.parameters.remove(parameter);
    return this;
  }

  public setVisibility(visibility: Visibility): this {
    this.visibility = visibility;
    return this;
  }

  public setIsStatic(isStatic: boolean): this {
    this.isStatic = isStatic;
    return this;
  }

  public setInheritance(inheritance: Inheritance): this {
    this.inheritance = inheritance;
    return this;
  }
}
