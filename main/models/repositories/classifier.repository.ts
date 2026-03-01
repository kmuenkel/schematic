import { Repository } from './repository';
import { ClassifierDto } from '../../dtos/classifier.dto';
import { Relationship } from '../entities/relationship.model';

export class ClassifierRepository extends Repository {
  public constructor(member: ClassifierDto) {
    super(member);
  }

  protected getModel(): Relationship {
    const model = new Relationship();
    model.setId(this.dto.id);
    model.setName(this.dto.name);
    model.setType(this.dto.type);
    model.setStyle(this.dto.style);
    model.setVisibility(this.dto.visibility);
    model.setStatic(this.dto.isStatic);
    model.setInheritance(this.dto.inheritance);
    return model;
  }
}
