import { Repository } from './repository';
import { DeclarationDto } from '../../dtos/declaration.dto';

export class DeclarationRepository extends Repository {
  public constructor(member: DeclarationDto) {
    super(member);
  }

  protected getModel(): Declaration {
    // TODO: Implement this
    return new Declaration();
  }
}
