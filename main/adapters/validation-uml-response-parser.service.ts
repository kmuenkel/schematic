import { ResponseParser } from './response-parser.interface';
import { GroupDto } from '../dtos/group.dto';
import { ClassifierDto } from '../dtos/classifier.dto';
import { RelationshipDto } from '../dtos/relationship.dto';
import { MemberDto } from '../dtos/member.dto';
import { ParameterDto } from '../dtos/parameter.dto';
import { DeclarationDto } from '../dtos/declaration.dto';

export class ValidationUmlResponseParser implements ResponseParser {
  private schematicDto: GroupDto;

  public constructor(private scaffold: string) {
    // TODO: Implement this
  }

  public parse(): GroupDto {
    // TODO: Implement this
    return null;
  }

  private parseLanguage(): string {
    // TODO: Implement this
    return '';
  }

  private parseClassifier(): ClassifierDto {
    // TODO: Implement this
    return null;
  }

  private parseClassifierAttributes(): string[] {
    // TODO: Implement this
    return [];
  }

  private parseRelationships(): RelationshipDto[] {
    // TODO: Implement this
    return [];
  }

  private parseMembers(): MemberDto[] {
    // TODO: Implement this
    return [];
  }

  private parseProperties(): MemberDto[] {
    // TODO: Implement this
    return [];
  }

  private parsePropertyAttributes(): string[] {
    // TODO: Implement this
    return [];
  }

  private parseMethods(): MemberDto[] {
    // TODO: Implement this
    return [];
  }

  private parseMethodAttributes(): string[] {
    // TODO: Implement this
    return [];
  }

  private parseMethodParameters(): ParameterDto[] {
    // TODO: Implement this
    return [];
  }

  private parseDeclarationGroup(): DeclarationDto[] {
    // TODO: Implement this
    return [];
  }

  private parseDeclaration(): DeclarationDto[] {
    // TODO: Implement this
    return [];
  }
}
