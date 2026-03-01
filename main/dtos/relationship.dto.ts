import { SearchableDto } from './searchable.dto';
import { ClassifierDto } from './classifier.dto';
import { Connector } from '../models/connector.enum';

export class RelationshipDto extends SearchableDto {
  public connector: Connector;
  public style: object;
  public fromClassifier: ClassifierDto;
  public toClassifier: ClassifierDto;

  constructor(connector: Connector, fromClassifier: ClassifierDto, toClassifier: ClassifierDto) {
    super();
    this.connector = connector;
    this.fromClassifier = fromClassifier;
    this.toClassifier = toClassifier;
    this.style = {};
  }

  public setStyle(style: object): this {
    this.style = style;
    return this;
  }

  public setFromClassifier(classifier: ClassifierDto): this {
    this.fromClassifier = classifier;
    return this;
  }

  public setToClassifier(classifier: ClassifierDto): this {
    this.toClassifier = classifier;
    return this;
  }
}
