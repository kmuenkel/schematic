import { Parameter } from '../entities/parameter.model';
import { Repository } from './repository';
import { ParameterDto } from '../../dtos/parameter.dto';

export class ParameterRepository extends Repository {
  public constructor(member: ParameterDto) {
    super(member);
  }

  protected getModel(): Parameter {
    // TODO: Implement this
    return new Parameter();
  }
}
