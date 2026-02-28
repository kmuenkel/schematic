import { SearchableDto } from './searchable.dto';
import { ClassifierDto } from './classifier.dto';
import { Connector } from '../models/connector.enum';

export class RelationshipDto extends SearchableDto {
  public connector: Connector;
  public style: object;
  public fromClassifier: ClassifierDto;
  public toClassifier: ClassifierDto;
}
