import { Model } from './model';
import { Group } from './group.model';
import { Member } from './member.model';
import { Method } from './method.model';
import { ClassifierType } from '../classifier-type.enum';
import { Visibility } from '../visibility.enum';
import { Inheritance } from '../inheritance.enum';
import { Collection } from 'typescript-collections';

export class Classifier extends Model {
  private id: number;
  private name: string;
  private type: string;
  private style: string;
  private visibility: string;
  private isStatic: boolean;
  private inheritance: string;

  public getId(): number {
    // TODO: Implement this
    return 0;
  }

  public getName(): string {
    // TODO: Implement this
    return '';
  }

  public getType(): ClassifierType {
    // TODO: Implement this
    return new ClassifierType();
  }

  public getStyle(): object {
    // TODO: Implement this
    return {};
  }

  public getVisibility(): Visibility {
    // TODO: Implement this
    return new Visibility();
  }

  public getIsStatic(): boolean {
    // TODO: Implement this
    return false;
  }

  public getInheritance(): Inheritance {
    // TODO: Implement this
    return new Inheritance();
  }

  public getGroups(): Collection<Group> {
    // TODO: Implement this
    return new Collection<Group>();
  }

  public getMembers(): Collection<Member> {
    // TODO: Implement this
    return new Collection<Member>();
  }

  public getMethods(): Collection<Method> {
    // TODO: Implement this
    return new Collection<Method>();
  }
}
