import { Repository } from './repository';
import { DeclarationDto } from '../../dtos/declaration.dto';
import { Declaration } from '../entities/declaration.model';

export class DeclarationRepository extends Repository {
  public constructor(member: DeclarationDto) {
    super(member);
  }

  protected getModel(): Declaration {
    const model = new Declaration();
    model.setId(this.dto.id);
    model.setCombinator(this.dto.combinator);
    model.setParentRelation(this.dto.parentRelation);
    model.setIndexName(this.dto.indexName);
    model.setParentId(this.dto.parentId);
    return model;
  }
}
