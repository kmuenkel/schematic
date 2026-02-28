import Collection from 'collections';
import { PromptFormatter } from './prompt-formatter.interface';
import { GroupDto } from '../dtos/group.dto';
import { Classifier } from '../models/entities/classifier.model';
import { RelationshipDto } from '../dtos/relationship.dto';
import { ClassifierDto } from '../dtos/classifier.dto';
import { MemberDto } from '../dtos/member.dto';
import { MethodDto } from '../dtos/method.dto';
import { DeclarationDto } from '../dtos/declaration.dto';

export class ScaffoldUmlPromptFormatter implements PromptFormatter {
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

  private transformClassifierAttributes(classifier: Classifier): string[] {
    // TODO: Implement this
    return [];
  }

  private orderClassifierAttributes(classifier: Classifier): string[] {
    // TODO: Implement this
    return [];
  }

  private transformImports(schematic: GroupDto): string[] {
    // TODO: Implement this
    return [];
  }

  private groupByToClassifier(schematic: GroupDto): Collection<RelationshipDto> {
    // TODO: Implement this
    return new Collection<RelationshipDto>();
  }

  private transformAncestors(classifier: ClassifierDto): string[] {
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

  private transformMethods(classifier: ClassifierDto): string[] {
    // TODO: Implement this
    return [];
  }

  private transformMethodAttributes(method: MethodDto): string[] {
    // TODO: Implement this
    return [];
  }

  private transformParameters(method: MethodDto): string[] {
    // TODO: Implement this
    return [];
  }

  private orderMethodAttributes(method: MemberDto): string[] {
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

  private transformNamespace(schematic: GroupDto): string {
    // TODO: Implement this
    return '';
  }
}
