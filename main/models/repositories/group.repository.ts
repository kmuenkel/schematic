import { Repository } from './repository';
import { GroupDto } from '../../dtos/group.dto';
import { Group } from '../entities/group.model';

export class GroupRepository extends Repository {
  public constructor(member: GroupDto) {
    super(member);
  }

  protected getModel(): Group {
    // TODO: Implement this
    return new Group();
  }
}
