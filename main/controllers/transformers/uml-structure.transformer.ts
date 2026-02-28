import { StructureTransformer } from './structure-transformer.abstract';
import { GroupDto } from '../../dtos/group.dto';

export class UmlStructureTransformer extends StructureTransformer {
  protected transformClassifiers(schematic: GroupDto): object[] {
    // TODO: Implement this
    return [];
  }

  protected transformRelationships(schematic: GroupDto): object[] {
    // TODO: Implement this
    return [];
  }

  protected transformGroups(schematic: GroupDto): object[] {
    // TODO: Implement this
    return [];
  }
}
