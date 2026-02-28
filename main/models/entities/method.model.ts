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

  public getId(): number {
    // TODO: Implement this
    return 0;
  }

  public getName(): string {
    // TODO: Implement this
    return '';
  }

  public getClassifier(): Classifier {
    // TODO: Implement this
    return new Classifier();
  }

  public getInheritance(): Inheritance {
    // TODO: Implement this
    return new Inheritance();
  }

  public getIsStatic(): boolean {
    // TODO: Implement this
    return false;
  }

  public getVisibility(): Visibility {
    // TODO: Implement this
    return new Visibility();
  }

  public getParameters(): Collection<Parameter> {
    // TODO: Implement this
    return new Collection<Parameter>();
  }
}
