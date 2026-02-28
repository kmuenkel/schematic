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
  }

  public getName(): string {
    // TODO: Implement this
  }

  public getType(): ClassifierType {
    // TODO: Implement this
  }

  public getStyle(): object {
    // TODO: Implement this
  }

  public getVisibility(): Visibility {
    // TODO: Implement this
  }

  public getIsStatic(): boolean {
    // TODO: Implement this
  }

  public getInheritance(): Inheritance {
    // TODO: Implement this
  }

  public getGroups(): Collection<Group> {
    // TODO: Implement this
  }

  public getMembers(): Collection<Member> {
    // TODO: Implement this
  }

  public getMethods(): Collection<Method> {
    // TODO: Implement this
  }
}
