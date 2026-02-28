import { Model } from './model';
import { Classifier } from './classifier.model';
import { Combinator } from '../combinator.enum';
import { Relation } from '../relation.enum';
import { Collection } from '../../../collection';

export class Declaration extends Model {
  private id: number;
  private combinator: string;
  private parentRelation: string;
  private indexName: string | null;
  private parentId: number;

  public getId(): number {
    // TODO: Implement this
    return 0;
  }

  public getIndexName(): string | null {
    // TODO: Implement this
    return null;
  }

  public getCombinator(): Combinator {
    // TODO: Implement this
    return new Combinator();
  }

  public getRelation(): Relation {
    // TODO: Implement this
    return new Relation();
  }

  public getClassifiers(): Collection<Classifier> {
    // TODO: Implement this
    return new Collection<Classifier>();
  }

  public getSiblings(): Collection<Declaration> {
    // TODO: Implement this
    return new Collection<Declaration>();
  }

  public getChildren(): Collection<Declaration> {
    // TODO: Implement this
    return new Collection<Declaration>();
  }
}
