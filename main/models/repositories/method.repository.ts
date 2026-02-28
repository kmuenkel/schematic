import { Repository } from './repository';
import { MemberDto } from '../../dtos/member.dto';
import { Method } from '../entities/method.model';

export class MethodRepository extends Repository {
  public constructor(member: MemberDto) {
    super(member);
  }

  protected getModel(): Method {
    // TODO: Implement this
    return new Method();
  }
}
