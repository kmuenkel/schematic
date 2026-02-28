import { SearchableDto } from './searchable.dto';
import { ClassifierDto } from './classifier.dto';

export class GroupDto extends SearchableDto {
  public name: string;
  public type: string;
  public classifiers: Collection<ClassifierDto>;
}
