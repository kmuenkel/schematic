import { Parameter } from '../entities/parameter.model';
import { Repository } from './repository';
import { ParameterDto } from '../../dtos/parameter.dto';

export class ParameterRepository extends Repository {
  public constructor(member: ParameterDto) {
    super(member);
  }

  protected getModel(): Parameter {
    const model = new Parameter();
    model.setId(this.dto.id);
    model.setName(this.dto.name);
    model.setMethodId(this.dto.methodId);
    model.setOptional(this.dto.isOptional);
    model.setDefault(this.dto.default);
    model.setOrder(this.dto.order);
    model.setDirection(this.dto.direction);
    model.setDeclarationId(this.dto.declarationId);
    return model;
  }
}
