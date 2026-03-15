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
  private type: (typeof ClassifierType)[keyof typeof ClassifierType];
  private style: string;
  private visibility: (typeof Visibility)[keyof typeof Visibility];
  private isStatic: boolean;
  private inheritance: (typeof Inheritance)[keyof typeof Inheritance];
  private groups: Collection<Group> = new Collection<Group>();
  private members: Collection<Member> = new Collection<Member>();
  private methods: Collection<Method> = new Collection<Method>();

  public getId(): number {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getType(): ClassifierType {
    return this.type as ClassifierType;
  }

  public getStyle(): object {
    return JSON.parse(this.style);
  }

  public getVisibility(): Visibility {
    return this.visibility as Visibility;
  }

  public getIsStatic(): boolean {
    return this.isStatic;
  }

  public getInheritance(): Inheritance {
    return this.inheritance as Inheritance;
  }

  public getGroups(): Collection<Group> {
    return this.groups;
  }

  public getMembers(): Collection<Member> {
    return this.members;
  }

  public getMethods(): Collection<Method> {
    return this.methods;
  }
}
