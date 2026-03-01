import Collection from 'collections';
import { PromptFormatter } from './prompt-formatter.interface';
import { GroupDto } from '../dtos/group.dto';
import { Classifier } from '../models/entities/classifier.model';
import { ClassifierDto } from '../dtos/classifier.dto';
import { MemberDto } from '../dtos/member.dto';
import { DeclarationDto } from '../dtos/declaration.dto';
import { RelationshipDto } from '../dtos/relationship.dto';

export class ScaffoldErdPromptFormatter implements PromptFormatter {
  private static readonly PROMPT: string = `
You are an expert database schema designer. Given a JSON structure representing a database schema, generate the appropriate ERD (Entity-Relationship Diagram) notation.

The input will include:
- Classifiers (entities)
- Properties (attributes)
- Relationships between entities
- Declaration groups and declarations

Generate clear, well-formatted ERD notation that represents the relationships and attributes properly.
`;

  public constructor(private schematic: GroupDto) {
    // Initialize with the provided schematic
  }

  public transform(): string {
    const classifiers = this.transformClassifiers(this.schematic);
    const relationships = this.schematic.classifiers.flatMap((classifier) =>
      classifier.relationships.map((rel) => this.transformRelationship(rel)),
    );

    return `
${this.schematic.name || 'Schema'}
========================

${classifiers.join('\n\n')}

${relationships.join('\n\n')}
`;
  }

  private transformClassifiers(schematic: GroupDto): string[] {
    return schematic.classifiers.map((classifier) => {
      const attributes = this.transformProperties(classifier);
      return `
${classifier.name} {
  ${attributes.join('\n  ')}
}`;
    });
  }

  private orderClassifierAttributes(classifier: Classifier): string[] {
    // Order classifier attributes in a consistent way
    const ordered: string[] = [];

    if (classifier.id) ordered.push(`id: int`);
    if (classifier.name) ordered.push(`name: string`);
    if (classifier.type) ordered.push(`type: string`);
    if (classifier.style) ordered.push(`style: object`);

    return ordered;
  }

  private transformProperties(classifier: ClassifierDto): string[] {
    const properties = classifier.members || [];
    return properties.map((property) => {
      const attributeLines = this.transformPropertyAttributes(property);
      return attributeLines.join('\n');
    });
  }

  private transformPropertyAttributes(property: MemberDto): string[] {
    const lines: string[] = [];

    // Add the property name and type
    if (property.name) {
      let line = `${property.name}: ${property.type || 'unknown'}`;

      // Add optional indicator if needed
      if (property.isOptional) {
        line += ' (optional)';
      }

      lines.push(line);
    }

    return lines;
  }

  private orderPropertyAttributes(property: MemberDto): string[] {
    const ordered: string[] = [];

    if (property.name) ordered.push(`name: ${property.name}`);
    if (property.type) ordered.push(`type: ${property.type}`);
    if (property.isOptional) ordered.push(`optional: true`);
    if (property.default !== undefined) ordered.push(`default: ${property.default}`);

    return ordered;
  }

  private transformDeclarationGroup(declarationGroup: DeclarationDto): string {
    // Format declaration group as a section
    const groupName = declarationGroup.type || 'group';
    const declarations = declarationGroup.children.map((child) => this.transformDeclaration(child));

    return `
${groupName}:
  ${declarations.join('\n  ')}
`;
  }

  private transformDeclaration(declaration: DeclarationDto): string {
    // Format a single declaration
    let result = '';

    if (declaration.type) {
      result += declaration.type;
    }

    if (declaration.combinator) {
      result += ` ${declaration.combinator}`;
    }

    if (declaration.indexName) {
      result += ` (${declaration.indexName})`;
    }

    return result;
  }

  private transformRelationship(relationship: RelationshipDto): string {
    // Format relationship between classifiers
    const from = relationship.fromClassifier?.name || 'unknown';
    const to = relationship.toClassifier?.name || 'unknown';
    const connector = relationship.connector ? ` ${relationship.connector}` : '';

    return `${from} --${connector}--> ${to}`;
  }
}
