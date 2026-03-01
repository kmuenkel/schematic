import { ResponseParser } from './response-parser.interface';
import { GroupDto } from '../dtos/group.dto';
import { ClassifierDto } from '../dtos/classifier.dto';
import { MemberDto } from '../dtos/member.dto';
import { DeclarationDto } from '../dtos/declaration.dto';
import { RelationshipDto } from '../dtos/relationship.dto';

export class ValidationErdResponseParser implements ResponseParser {
  public constructor(private scaffold: string) {}

  public parse(): GroupDto {
    const language = this.parseLanguage();
    const classifier = this.parseClassifier();
    const properties = this.parseProperties();
    const propertyAttributes = this.parsePropertyAttributes();
    const declarationGroup = this.parseDeclarationGroup();
    const declaration = this.parseDeclaration();
    const relationship = this.parseRelationship();

    // Construct and return the GroupDto
    const groupDto = new GroupDto();
    groupDto.name = language;
    groupDto.type = 'erd';

    // Add classifiers, relationships, properties etc. to the group
    // This is a simplified implementation - actual implementation would
    // depend on how these objects are structured in the scaffold

    return groupDto;
  }

  private parseLanguage(): string {
    // Extract language from scaffold (assuming it's in JSON format)
    try {
      const parsed = JSON.parse(this.scaffold);
      return parsed.language || 'unknown';
    } catch (error) {
      return 'unknown';
    }
  }

  private parseClassifier(): ClassifierDto {
    // Parse classifier information
    const classifierDto = new ClassifierDto();

    try {
      const parsed = JSON.parse(this.scaffold);

      if (parsed.classifier && typeof parsed.classifier === 'object') {
        classifierDto.name = parsed.classifier.name || '';
        classifierDto.type = parsed.classifier.type || '';
        // Set other properties as needed
      }
    } catch (error) {
      // Return default or empty classifier on error
    }

    return classifierDto;
  }

  private parseProperties(): MemberDto[] {
    const properties: MemberDto[] = [];

    try {
      const parsed = JSON.parse(this.scaffold);

      if (Array.isArray(parsed.properties)) {
        for (const prop of parsed.properties) {
          const memberDto = new MemberDto();

          memberDto.name = prop.name || '';
          memberDto.type = prop.type || 'string';
          memberDto.isOptional = prop.optional || false;
          memberDto.isStatic = prop.static || false;
          memberDto.isReadonly = prop.readonly || false;

          properties.push(memberDto);
        }
      }
    } catch (error) {
      // Return empty array on error
    }

    return properties;
  }

  private parsePropertyAttributes(): MemberDto[] {
    const attributes: MemberDto[] = [];

    try {
      const parsed = JSON.parse(this.scaffold);

      if (Array.isArray(parsed.propertyAttributes)) {
        for (const attr of parsed.propertyAttributes) {
          const memberDto = new MemberDto();

          memberDto.name = attr.name || '';
          memberDto.type = attr.type || 'string';
          memberDto.isOptional = attr.optional || false;
          memberDto.isStatic = attr.static || false;
          memberDto.isReadonly = attr.readonly || false;

          attributes.push(memberDto);
        }
      }
    } catch (error) {
      // Return empty array on error
    }

    return attributes;
  }

  private parseDeclarationGroup(): DeclarationDto {
    const declarationDto = new DeclarationDto();

    try {
      const parsed = JSON.parse(this.scaffold);

      if (parsed.declarationGroup && typeof parsed.declarationGroup === 'object') {
        declarationDto.type = parsed.declarationGroup.type || '';
        declarationDto.combinator = parsed.declarationGroup.combinator || '';
        // Set other properties as needed
      }
    } catch (error) {
      // Return default or empty declaration on error
    }

    return declarationDto;
  }

  private parseDeclaration(): DeclarationDto {
    const declarationDto = new DeclarationDto();

    try {
      const parsed = JSON.parse(this.scaffold);

      if (parsed.declaration && typeof parsed.declaration === 'object') {
        declarationDto.type = parsed.declaration.type || '';
        declarationDto.combinator = parsed.declaration.combinator || '';
        // Set other properties as needed
      }
    } catch (error) {
      // Return default or empty declaration on error
    }

    return declarationDto;
  }

  private parseRelationship(): RelationshipDto {
    const relationshipDto = new RelationshipDto();

    try {
      const parsed = JSON.parse(this.scaffold);

      if (parsed.relationship && typeof parsed.relationship === 'object') {
        relationshipDto.connector = parsed.relationship.connector || null;
        // Set other properties as needed
      }
    } catch (error) {
      // Return default or empty relationship on error
    }

    return relationshipDto;
  }
}
