import { Repository } from './repository';
import { MemberDto } from '../../dtos/member.dto';
import { Member } from '../entities/member.model';

export class MemberRepository extends Repository {
  public constructor(member: MemberDto) {
    super(member);
  }

  protected getModel(): Member {
    // TODO: Implement this
    return new Member();
  }
}
