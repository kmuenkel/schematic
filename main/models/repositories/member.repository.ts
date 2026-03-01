import { Repository } from './repository';
import { MemberDto } from '../../dtos/member.dto';
import { Member } from '../entities/member.model';

export class MemberRepository extends Repository {
  public constructor(member: MemberDto) {
    super(member);
  }

  protected getModel(): Member {
    const model = new Member();
    model.setId(this.dto.id);
    model.setName(this.dto.name);
    model.setDefault(this.dto.default);
    model.setType(this.dto.type);
    model.setClassifierId(this.dto.classifierId);
    model.setStatic(this.dto.isStatic);
    model.setOptional(this.dto.isOptional);
    model.setReadonly(this.dto.isReadonly);
    model.setDeclarationId(this.dto.declarationId);
    model.setAttribute(this.dto.attribute);
    return model;
  }
}
