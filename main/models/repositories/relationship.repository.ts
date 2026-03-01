import { Repository } from './repository';
import { RelationshipDto } from '../../dtos/relationship.dto';
import { Relationship } from '../entities/relationship.model';

export class RelationshipRepository extends Repository {
  public constructor(member: RelationshipDto) {
    super(member);
  }

  protected getModel(): Relationship {
    const model = new Relationship();
    model.setId(this.dto.id);
    model.setName(this.dto.name);
    model.setType(this.dto.type);
    model.setFromConnectorId(this.dto.from_connector_id);
    model.setToConnectorId(this.dto.to_connector_id);
    model.setStyle(this.dto.style);
    return model;
  }
}
