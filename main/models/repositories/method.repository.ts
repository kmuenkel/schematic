import { Repository } from './repository';
import { MemberDto } from '../../dtos/member.dto';
import { Method } from '../entities/method.model';

export class MethodRepository extends Repository {
  public constructor(member: MemberDto) {
    super(member);
  }

  protected getModel(): Method {
    const model = new Method();
    model.setId(this.dto.id);
    model.setName(this.dto.name);
    model.setClassifierId(this.dto.classifierId);
    model.setStatic(this.dto.isStatic);
    model.setInheritance(this.dto.inheritance);
    model.setVisibility(this.dto.visibility);
    return model;
  }
}
