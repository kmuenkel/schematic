import { Repository } from './repository';
import { GroupDto } from '../../dtos/group.dto';
import { Group } from '../entities/group.model';

export class GroupRepository extends Repository {
  public constructor(member: GroupDto) {
    super(member);
  }

  protected getModel(): Group {
    const model = new Group();
    model.setId(this.dto.id);
    model.setName(this.dto.name);
    model.setGroupType(this.dto.type);
    model.setParentId(this.dto.parentId);
    model.setStyle(this.dto.style);
    return model;
  }
}
