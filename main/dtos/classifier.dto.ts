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

  constructor(
    name: string,
    type: string,
    style: object,
    visibility: Visibility,
    isStatic: boolean,
    inheritance: Inheritance,
  ) {
    super();
    this.name = name;
    this.type = type;
    this.style = style;
    this.visibility = visibility;
    this.isStatic = isStatic;
    this.inheritance = inheritance;
    this.members = new Collection<MemberDto>();
    this.groups = new Collection<GroupDto>();
    this.relationships = new Collection<RelationshipDto>();
  }

  public addMember(member: MemberDto): this {
    this.members.add(member);
    return this;
  }

  public removeMember(member: MemberDto): this {
    this.members.remove(member);
    return this;
  }

  public addGroup(group: GroupDto): this {
    this.groups.add(group);
    return this;
  }

  public removeGroup(group: GroupDto): this {
    this.groups.remove(group);
    return this;
  }

  public addRelationship(relationship: RelationshipDto): this {
    this.relationships.add(relationship);
    return this;
  }

  public removeRelationship(relationship: RelationshipDto): this {
    this.relationships.remove(relationship);
    return this;
  }

  public setVisibility(visibility: Visibility): this {
    this.visibility = visibility;
    return this;
  }

  public setIsStatic(isStatic: boolean): this {
    this.isStatic = isStatic;
    return this;
  }

  public setInheritance(inheritance: Inheritance): this {
    this.inheritance = inheritance;
    return this;
  }
}
