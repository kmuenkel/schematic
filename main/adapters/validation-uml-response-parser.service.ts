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
    this.schematicDto = new GroupDto();
  }

  public parse(): GroupDto {
    const language = this.parseLanguage();
    const classifier = this.parseClassifier();
    const relationships = this.parseRelationships();
    const members = this.parseMembers();

    if (classifier) {
      classifier.relationships = relationships;
      classifier.members = members;
    }

    return this.schematicDto;
  }

  private parseLanguage(): string {
    // Extract language from scaffold
    const match = this.scaffold.match(/language:\s*["']([^"']*)/i);
    return match ? match[1] : '';
  }

  private parseClassifier(): ClassifierDto | null {
    // Parse classifier information
    const classifierMatch = this.scaffold.match(/class\s+([A-Za-z0-9_]+)/);
    if (!classifierMatch) return null;

    const classifier = new ClassifierDto();
    classifier.name = classifierMatch[1];
    classifier.type = 'class';

    // Extract attributes and methods
    const attributes = this.parseClassifierAttributes();
    const properties = this.parseProperties();
    const methods = this.parseMethods();

    classifier.members = [...properties, ...methods];

    return classifier;
  }

  private parseClassifierAttributes(): string[] {
    // Parse classifier attributes from scaffold
    const attrRegex = /(?:public|private|protected)\s+([A-Za-z0-9_]+(?:\s*[<][^>]*[>])?)\s+([A-Za-z0-9_]+)/g;
    const matches = [];
    let match;

    while ((match = attrRegex.exec(this.scaffold)) !== null) {
      matches.push(match[0]);
    }

    return matches;
  }

  private parseRelationships(): RelationshipDto[] {
    // Parse relationships from scaffold
    const relationships: RelationshipDto[] = [];

    // Look for relationship patterns like "A -- B" or similar
    const relRegex = /([A-Za-z0-9_]+)\s*--\s*([A-Za-z0-9_]+)/g;
    let match;

    while ((match = relRegex.exec(this.scaffold)) !== null) {
      const relationship = new RelationshipDto();
      relationship.fromClassifier = new ClassifierDto();
      relationship.toClassifier = new ClassifierDto();

      if (match[1]) relationship.fromClassifier.name = match[1];
      if (match[2]) relationship.toClassifier.name = match[2];

      relationships.push(relationship);
    }

    return relationships;
  }

  private parseMembers(): MemberDto[] {
    // Parse all members (properties and methods)
    const properties = this.parseProperties();
    const methods = this.parseMethods();

    return [...properties, ...methods];
  }

  private parseProperties(): MemberDto[] {
    // Parse properties from scaffold
    const properties: MemberDto[] = [];

    // Match property patterns like "private String name"
    const propRegex = /(?:public|private|protected)\s+([A-Za-z0-9_]+(?:\s*[<][^>]*[>])?)\s+([A-Za-z0-9_]+)/g;
    let match;

    while ((match = propRegex.exec(this.scaffold)) !== null) {
      const property = new MemberDto();
      property.name = match[2];
      property.type = match[1];
      properties.push(property);
    }

    return properties;
  }

  private parsePropertyAttributes(): string[] {
    // Parse property attributes
    const attrRegex = /(?:public|private|protected)\s+([A-Za-z0-9_]+(?:\s*[<][^>]*[>])?)\s+([A-Za-z0-9_]+)/g;
    const matches = [];
    let match;

    while ((match = attrRegex.exec(this.scaffold)) !== null) {
      matches.push(match[0]);
    }

    return matches;
  }

  private parseMethods(): MemberDto[] {
    // Parse methods from scaffold
    const methods: MemberDto[] = [];

    // Match method patterns like "public void methodName()"
    const methodRegex =
      /(?:public|private|protected)\s+([A-Za-z0-9_]+(?:\s*[<][^>]*[>])?)\s+([A-Za-z0-9_]+)\s*$([^)]*)$/g;
    let match;

    while ((match = methodRegex.exec(this.scaffold)) !== null) {
      const method = new MemberDto();
      method.name = match[2];
      method.type = match[1];

      // Parse parameters
      if (match[3]) {
        const params = this.parseMethodParameters();
        // Set parameters on method if needed
      }

      methods.push(method);
    }

    return methods;
  }

  private parseMethodAttributes(): string[] {
    // Parse method attributes from scaffold
    const attrRegex =
      /(?:public|private|protected)\s+([A-Za-z0-9_]+(?:\s*[<][^>]*[>])?)\s+([A-Za-z0-9_]+)\s*$([^)]*)$/g;
    const matches = [];
    let match;

    while ((match = attrRegex.exec(this.scaffold)) !== null) {
      matches.push(match[0]);
    }

    return matches;
  }

  private parseMethodParameters(): ParameterDto[] {
    // Parse method parameters
    const parameters: ParameterDto[] = [];

    // Simple parsing for now - could be enhanced based on format
    const paramRegex = /([A-Za-z0-9_]+(?:\s*[<][^>]*[>])?)\s+([A-Za-z0-9_]+)/g;
    let match;

    while ((match = paramRegex.exec(this.scaffold)) !== null) {
      const parameter = new ParameterDto();
      parameter.name = match[2];
      parameter.declaration = new DeclarationDto(); // Placeholder
      parameters.push(parameter);
    }

    return parameters;
  }

  private parseDeclarationGroup(): DeclarationDto[] {
    // Parse declaration groups if present
    return [];
  }

  private parseDeclaration(): DeclarationDto[] {
    // Parse declarations from scaffold
    const declarations: DeclarationDto[] = [];

    // Look for declaration patterns (e.g., type definitions)
    const declRegex = /([A-Za-z0-9_]+(?:\s*[<][^>]*[>])?)\s+([A-Za-z0-9_]+)/g;
    let match;

    while ((match = declRegex.exec(this.scaffold)) !== null) {
      const declaration = new DeclarationDto();
      declaration.type = match[1];
      declarations.push(declaration);
    }

    return declarations;
  }
}
