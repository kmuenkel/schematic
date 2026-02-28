import { Repository } from './repository';
import { RelationshipDto } from '../../dtos/relationship.dto';
import { Classifier } from '../entities/classifier.model';

export class RelationshipRepository extends Repository {
  public constructor(member: RelationshipDto) {
    super(member);
  }

  protected getModel(): Classifier {
    // TODO: Implement this
    return new Classifier();
  }
}
