import { Transformer } from './transformer.interface';
import { ClassifierResponseDto } from '../../adapters/dtos/classifier-response.dto';

export class BehaviorTransformer implements Transformer {
  private schematic: ClassifierResponseDto;

  public constructor(schematic: ClassifierResponseDto) {
    this.schematic = schematic;
  }

  public transform(): object[] {
    // TODO: Implement this
    return [];
  }
}
