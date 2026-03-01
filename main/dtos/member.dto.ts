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

  constructor(name: string, type: string, declaration: DeclarationDto) {
    super();
    this.name = name;
    this.type = type;
    this.declaration = declaration;
    this.isOptional = false;
    this.isStatic = false;
    this.isReadonly = false;
    this.classifier = false;
  }

  public setIsOptional(isOptional: boolean): this {
    this.isOptional = isOptional;
    return this;
  }

  public setDefault(defaultDeclaration: DeclarationDto): this {
    this.default = defaultDeclaration;
    return this;
  }

  public setIsStatic(isStatic: boolean): this {
    this.isStatic = isStatic;
    return this;
  }

  public setIsReadonly(isReadonly: boolean): this {
    this.isReadonly = isReadonly;
    return this;
  }

  public setClassifier(classifier: boolean): this {
    this.classifier = classifier;
    return this;
  }
}
