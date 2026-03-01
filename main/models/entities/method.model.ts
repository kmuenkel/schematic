import { Model } from './model';
import { Classifier } from './classifier.model';
import { Parameter } from './parameter.model';
import { Visibility } from '../visibility.enum';
import { Inheritance } from '../inheritance.enum';
import { Collection } from 'typescript-collections';

export class Method extends Model {
  private id: number;
  private name: string;
  private classifierId: number;
  private isStatic: boolean;
  private inheritance: string;
  private visibility: string;
  private classifier: Classifier;
  private parameters: Collection<Parameter>;

  public getId(): number {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getClassifier(): Classifier {
    return this.classifier;
  }

  public getInheritance(): Inheritance {
    return this.inheritance as Inheritance;
  }

  public getIsStatic(): boolean {
    return this.isStatic;
  }

  public getVisibility(): Visibility {
    return this.visibility as Visibility;
  }

  public getParameters(): Collection<Parameter> {
    return this.parameters;
  }
}
