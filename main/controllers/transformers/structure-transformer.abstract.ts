import { Transformer } from './response-transformer.interface';
import { GroupDto } from '../../dtos/group.dto';

export abstract class StructureTransformer implements Transformer {
  private schematic: GroupDto;

  protected constructor(schematic: GroupDto) {
    this.schematic = schematic;
  }

  public transform(): object[] {
    // TODO: Implement this
    return [];
  }

  protected abstract transformClassifiers(schematic: GroupDto): object[];

  protected abstract transformRelationships(schematic: GroupDto): object[];

  protected abstract transformGroups(schematic: GroupDto): object[];
}
