import { Repository } from './repository';
import { ClassifierDto } from '../../dtos/classifier.dto';
import { Relationship } from '../entities/relationship.model';

export class ClassifierRepository extends Repository {
  public constructor(member: ClassifierDto) {
    super(member);
  }

  protected getModel(): Relationship {
    // TODO: Implement this
    return new Relationship();
  }
}
