import { Model } from './model';
import { Classifier } from './classifier.model';
import { Connector } from '../connector.enum';

export class Relationship extends Model {
  private id: number;
  private name: string;
  private type: string;
  private from_connector_id: number;
  private to_connector_id: number;
  private style: string;

  public getId(): number {
    // TODO: Implement this
    return 0;
  }

  public getName(): string {
    // TODO: Implement this
    return '';
  }

  public getConnectorType(): Connector {
    // TODO: Implement this
    return new Connector();
  }

  public getFromClassifier(): Classifier {
    // TODO: Implement this
    return new Classifier();
  }

  public getToClassifier(): Classifier {
    // TODO: Implement this
    return new Classifier();
  }

  public getStyle(): object {
    // TODO: Implement this
    return {};
  }
}
