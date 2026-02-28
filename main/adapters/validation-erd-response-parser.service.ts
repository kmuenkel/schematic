import { ResponseParser } from './response-parser.interface';
import { GroupDto } from '../dtos/group.dto';
import { ClassifierDto } from '../dtos/classifier.dto';
import { MemberDto } from '../dtos/member.dto';
import { DeclarationDto } from '../dtos/declaration.dto';
import { RelationshipDto } from '../dtos/relationship.dto';

export class ValidationErdResponseParser implements ResponseParser {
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

  private parseProperties(): MemberDto[] {
    // TODO: Implement this
    return [];
  }

  private parsePropertyAttributes(): MemberDto[] {
    // TODO: Implement this
    return [];
  }

  private parseDeclarationGroup(): DeclarationDto {
    // TODO: Implement this
    return null;
  }

  private parseDeclaration(): DeclarationDto {
    // TODO: Implement this
    return null;
  }

  private parseRelationship(): RelationshipDto {
    // TODO: Implement this
    return null;
  }
}
