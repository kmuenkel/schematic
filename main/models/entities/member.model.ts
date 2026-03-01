import { Model } from './model';
import { Declaration } from './declaration.model';
import { Classifier } from './classifier.model';
import { MemberType } from '../member-type.enum';
import { FieldAttribute } from '../field-attribute.enum';

export class Member extends Model {
  private id: number;
  private name: string;
  private default: string;
  private type: string;
  private classifierId: number;
  private isStatic: boolean;
  private isOptional: boolean;
  private isReadonly: boolean;
  private declarationId: number;
  private attribute: string;
  private declaration: Declaration;
  private classifier: Classifier;

  public getId(): number {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getDeclaration(): Declaration {
    return this.declaration;
  }

  public getClassifier(): Classifier {
    return this.classifier;
  }

  public getType(): MemberType {
    return this.type as MemberType;
  }

  public getDefault(): unknown {
    try {
      return JSON.parse(this.default);
    } catch (e) {
      return this.default;
    }
  }

  public getIsOptional(): boolean {
    return this.isOptional;
  }

  public getIsStatic(): boolean {
    return this.isStatic;
  }

  public getIsReadonly(): boolean {
    return this.isReadonly;
  }

  public getAttribute(): FieldAttribute | null {
    if (!this.attribute) {
      return null;
    }
    return this.attribute as FieldAttribute;
  }
}
