import { GroupDto } from './group.dto';
import { ClassifierDto } from './classifier.dto';
import { RelationshipDto } from './relationship.dto';
import { MethodDto } from './method.dto';
import { DeclarationDto } from './declaration.dto';
import { MemberDto } from './member.dto';
import { ParameterDto } from './parameter.dto';

export class SchematicDtoBuilder {
  private schematic: object;
  private schematicDto: GroupDto;

  public constructor(schematic: object) {
    this.schematic = schematic;
    this.schematicDto = new GroupDto('schematic', 'schematic');
  }

  public buildSchematic(schematic: object): GroupDto {
    this.schematic = schematic;
    return this.buildGroup(schematic);
  }

  private buildClassifier(schematic: object): ClassifierDto {
    const classifier = new ClassifierDto(
      schematic.name || '',
      schematic.type || '',
      schematic.style || {},
      schematic.visibility || null,
      schematic.isStatic || false,
      schematic.inheritance || null,
    );

    if (schematic.members) {
      for (const member of schematic.members) {
        classifier.addMember(this.buildMember(member));
      }
    }

    if (schematic.groups) {
      for (const group of schematic.groups) {
        classifier.addGroup(this.buildGroup(group));
      }
    }

    if (schematic.relationships) {
      for (const relationship of schematic.relationships) {
        classifier.addRelationship(this.buildRelationship(relationship));
      }
    }

    return classifier;
  }

  private buildRelationship(schematic: object): RelationshipDto {
    const fromClassifier = this.buildClassifier(schematic.from);
    const toClassifier = this.buildClassifier(schematic.to);

    return new RelationshipDto(schematic.connector, fromClassifier, toClassifier).setStyle(schematic.style || {});
  }

  private buildMethod(schematic: object): MethodDto {
    const method = new MethodDto(
      schematic.name || '',
      schematic.type || '',
      schematic.visibility || null,
      schematic.isStatic || false,
      schematic.inheritance || null,
    );

    if (schematic.parameters) {
      for (const parameter of schematic.parameters) {
        method.addParameter(this.buildParameter(parameter));
      }
    }

    return method;
  }

  private buildDeclaration(schematic: object): DeclarationDto {
    const declaration = new DeclarationDto(
      schematic.type || '',
      schematic.nullable || false,
      schematic.defaultValue || null,
    );

    if (schematic.members) {
      for (const member of schematic.members) {
        declaration.addMember(this.buildMember(member));
      }
    }

    return declaration;
  }

  private buildMember(schematic: object): MemberDto {
    const member = new MemberDto(
      schematic.name || '',
      schematic.type || '',
      schematic.style || {},
      schematic.visibility || null,
      schematic.isStatic || false,
    );

    if (schematic.declaration) {
      member.setDeclaration(this.buildDeclaration(schematic.declaration));
    }

    return member;
  }

  private buildGroup(schematic: object): GroupDto {
    const group = new GroupDto(schematic.name || '', schematic.type || '');

    if (schematic.classifiers) {
      for (const classifier of schematic.classifiers) {
        group.addClassifier(this.buildClassifier(classifier));
      }
    }

    return group;
  }

  private buildParameter(schematic: object): ParameterDto {
    const declaration = this.buildDeclaration(schematic.declaration || {});

    return new ParameterDto(schematic.name || '', declaration)
      .setNullable(schematic.nullable || false)
      .setDefault(schematic.defaultValue || null)
      .setOrder(schematic.order || 0);
  }
}
