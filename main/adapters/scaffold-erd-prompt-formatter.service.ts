import Collection from 'collections';
import { PromptFormatter } from './prompt-formatter.interface';
import { GroupDto } from '../dtos/group.dto';
import { Classifier } from '../models/entities/classifier.model';
import { ClassifierDto } from '../dtos/classifier.dto';
import { MemberDto } from '../dtos/member.dto';
import { DeclarationDto } from '../dtos/declaration.dto';
import { RelationshipDto } from '../dtos/relationship.dto';

export class ScaffoldErdPromptFormatter implements PromptFormatter {
  private static readonly PROMPT: string = '';

  public constructor(private schematic: GroupDto) {
    // TODO: Implement this
  }

  public transform(): string {
    // TODO: Implement this
    return '';
  }

  private transformClassifiers(schematic: GroupDto): string[] {
    // TODO: Implement this
    return [];
  }

  private orderClassifierAttributes(classifier: Classifier): string[] {
    // TODO: Implement this
    return [];
  }

  private transformProperties(classifier: ClassifierDto): string[] {
    // TODO: Implement this
    return [];
  }

  private transformPropertyAttributes(property: MemberDto): string[] {
    // TODO: Implement this
    return [];
  }

  private orderPropertyAttributes(property: MemberDto): string[] {
    // TODO: Implement this
    return [];
  }

  private transformDeclarationGroup(declarationGroup: DeclarationDto): string {
    // TODO: Implement this
    return '';
  }

  private transformDeclaration(declaration: DeclarationDto): string {
    // TODO: Implement this
    return '';
  }

  private transformRelationship(relationship: RelationshipDto): string {
    // TODO: Implement this
    return '';
  }
}
