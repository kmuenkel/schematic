import { SearchableDto } from './searchable.dto';
import { ClassifierDto } from './classifier.dto';
import Collection from '../helpers/Collection';

export class GroupDto extends SearchableDto {
  public name: string;
  public type: string;
  public classifiers: Collection<ClassifierDto>;

  constructor(name: string, type: string) {
    super();
    this.name = name;
    this.type = type;
    this.classifiers = new Collection<ClassifierDto>();
  }

  public addClassifier(classifier: ClassifierDto): this {
    this.classifiers.setItem(classifier);
    return this;
  }

  public removeClassifier(classifier: ClassifierDto): this {
    this.classifiers.removeItem(classifier);
    return this;
  }
}
