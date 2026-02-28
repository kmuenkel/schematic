import { SearchableDto } from './searchable.dto';
import { MemberDto } from './member.dto';
import { GroupDto } from './group.dto';
import { RelationshipDto } from './relationship.dto';
import { Visibility } from '../models/visibility.enum';
import { Inheritance } from '../models/inheritance.enum';
import { Collection } from '../../collection';

export class ClassifierDto extends SearchableDto {
  public name: string;
  public type: string;
  public style: object;
  public visibility: Visibility;
  public isStatic: boolean;
  public inheritance: Inheritance;
  public members: Collection<MemberDto>;
  public groups: Collection<GroupDto>;
  public relationships: Collection<RelationshipDto>;
}
