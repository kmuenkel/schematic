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

  public getId(): number {
    // TODO: Implement this
    return 0;
  }

  public getName(): string {
    // TODO: Implement this
    return '';
  }

  public getDeclaration(): Declaration {
    // TODO: Implement this
    return new Declaration();
  }

  public getClassifier(): Classifier {
    // TODO: Implement this
    return new Classifier();
  }

  public getType(): MemberType {
    // TODO: Implement this
    return new MemberType();
  }

  public getDefault(): unknown {
    // TODO: Implement this
    return null;
  }

  public getIsOptional(): boolean {
    // TODO: Implement this
    return false;
  }

  public getIsStatic(): boolean {
    // TODO: Implement this
    return false;
  }

  public getIsReadonly(): boolean {
    // TODO: Implement this
    return false;
  }

  public getAttribute(): FieldAttribute | null {
    // TODO: Implement this
    return null;
  }
}
