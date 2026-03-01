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
  private classifiers: Collection<Classifier>;
  private siblings: Collection<Declaration>;
  private children: Collection<Declaration>;

  public getId(): number {
    return this.id;
  }

  public getIndexName(): string | null {
    return this.indexName;
  }

  public getCombinator(): Combinator {
    return this.combinator as Combinator;
  }

  public getRelation(): Relation {
    return this.parentRelation as Relation;
  }

  public getClassifiers(): Collection<Classifier> {
    return this.classifiers;
  }

  public getSiblings(): Collection<Declaration> {
    return this.siblings;
  }

  public getChildren(): Collection<Declaration> {
    return this.children;
  }
}
