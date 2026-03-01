import { Model } from './model';
import { Classifier } from './classifier.model';
import { Connector } from '../connector.enum';

export class Relationship extends Model {
  private id: number;
  private name: string;
  private type: string;
  private from_classifier_id: number;
  private to_classifier_id: number;
  private style: string;
  private fromClassifier: Classifier;
  private toClassifier: Classifier;

  public getId(): number {
    return this.id;
  }

  public getName(): string {
    return this.name;
  }

  public getConnectorType(): Connector {
    return this.type as Connector;
  }

  public getFromClassifier(): Classifier {
    return this.fromClassifier;
  }

  public getToClassifier(): Classifier {
    return this.toClassifier;
  }

  public getStyle(): object {
    return JSON.parse(this.style);
  }
}
