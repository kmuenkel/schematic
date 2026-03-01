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
  private static readonly PROMPT: string = `
You are an expert software architect. Based on the following UML schema, generate clean and well-structured code in the specified programming language.

SCHEMA:
{schema}

INSTRUCTIONS:
1. Generate only the code for the classes and interfaces defined in the schema
2. Do not include any explanations or comments outside of the generated code
3. Use appropriate visibility modifiers (public/private/protected) as indicated
4. Include all necessary imports for types used in the schema
5. Follow standard conventions for the target programming language
6. Ensure that relationships between classes are properly represented through inheritance, composition, or associations

CODE:
`;

  public constructor(private schematic: GroupDto) {}

  public transform(): string {
    const classifiers = this.transformClassifiers(this.schematic);
    const imports = this.transformImports(this.schematic);
    const namespace = this.transformNamespace(this.schematic);

    return ScaffoldUmlPromptFormatter.PROMPT.replace('{schema}', [namespace, ...imports, ...classifiers].join('\n\n'));
  }

  private transformClassifiers(schematic: GroupDto): string[] {
    if (!schematic.classifiers) {
      return [];
    }

    return schematic.classifiers.map((classifier) => {
      const attributes = this.transformClassifierAttributes(classifier);
      const ancestors = this.transformAncestors(classifier);
      const properties = this.transformProperties(classifier);
      const methods = this.transformMethods(classifier);

      const allParts = [...ancestors, ...attributes, ...properties, ...methods];

      return `class ${classifier.name} {
${allParts.map((part) => `  ${part}`).join('\n')}
}`;
    });
  }

  private transformClassifierAttributes(classifier: Classifier): string[] {
    const attributes = [];

    if (classifier.type) {
      attributes.push(`type: ${classifier.type}`);
    }

    if (classifier.visibility) {
      attributes.push(`visibility: ${classifier.visibility}`);
    }

    if (classifier.isStatic !== undefined) {
      attributes.push(`isStatic: ${classifier.isStatic}`);
    }

    if (classifier.inheritance) {
      attributes.push(`inheritance: ${classifier.inheritance}`);
    }

    return attributes;
  }

  private orderClassifierAttributes(classifier: Classifier): string[] {
    const ordered = [];

    if (classifier.type) {
      ordered.push(`type: ${classifier.type}`);
    }

    if (classifier.visibility) {
      ordered.push(`visibility: ${classifier.visibility}`);
    }

    if (classifier.isStatic !== undefined) {
      ordered.push(`isStatic: ${classifier.isStatic}`);
    }

    if (classifier.inheritance) {
      ordered.push(`inheritance: ${classifier.inheritance}`);
    }

    return ordered;
  }

  private transformImports(schematic: GroupDto): string[] {
    const imports = new Collection<string>();

    if (!schematic.classifiers) {
      return [];
    }

    schematic.classifiers.forEach((classifier) => {
      if (classifier.members) {
        classifier.members.forEach((member) => {
          if (member.declaration && member.declaration.type) {
            imports.add(member.declaration.type);
          }
        });
      }

      if (classifier.groups) {
        classifier.groups.forEach((group) => {
          if (group.classifiers) {
            group.classifiers.forEach((subClassifier) => {
              if (subClassifier.name) {
                imports.add(subClassifier.name);
              }
            });
          }
        });
      }
    });

    return Array.from(imports).map((importName) => `import ${importName};`);
  }

  private groupByToClassifier(schematic: GroupDto): Collection<RelationshipDto> {
    if (!schematic.relationships) {
      return new Collection<RelationshipDto>();
    }

    const grouped = new Collection<RelationshipDto>();

    schematic.relationships.forEach((relationship) => {
      if (relationship.toClassifier && relationship.toClassifier.name) {
        grouped.add(relationship);
      }
    });

    return grouped;
  }

  private transformAncestors(classifier: ClassifierDto): string[] {
    const ancestors = [];

    if (!classifier.members || classifier.members.length === 0) {
      return ancestors;
    }

    classifier.members.forEach((member) => {
      if (member.type && member.type.includes('extends')) {
        ancestors.push(`extends ${member.type.split(' ')[1]}`);
      }
    });

    return ancestors;
  }

  private transformProperties(classifier: ClassifierDto): string[] {
    if (!classifier.members) {
      return [];
    }

    const properties = classifier.members
      .filter((member) => member.type === 'property')
      .map((property) => {
        const attributes = this.transformPropertyAttributes(property);
        const ordered = this.orderPropertyAttributes(property);

        return `${ordered.join(' ')} ${property.name}`;
      });

    return properties;
  }

  private transformPropertyAttributes(property: MemberDto): string[] {
    const attributes = [];

    if (property.visibility) {
      attributes.push(property.visibility);
    }

    if (property.isStatic !== undefined && property.isStatic) {
      attributes.push('static');
    }

    if (property.isReadonly !== undefined && property.isReadonly) {
      attributes.push('readonly');
    }

    return attributes;
  }

  private orderPropertyAttributes(property: MemberDto): string[] {
    const ordered = [];

    if (property.visibility) {
      ordered.push(property.visibility);
    }

    if (property.isStatic !== undefined && property.isStatic) {
      ordered.push('static');
    }

    if (property.isReadonly !== undefined && property.isReadonly) {
      ordered.push('readonly');
    }

    return ordered;
  }

  private transformMethods(classifier: ClassifierDto): string[] {
    if (!classifier.members) {
      return [];
    }

    const methods = classifier.members
      .filter((member) => member.type === 'method')
      .map((method) => {
        const attributes = this.transformMethodAttributes(method);
        const ordered = this.orderMethodAttributes(method);
        const parameters = this.transformParameters(method);

        return `${ordered.join(' ')} ${method.name}(${parameters.join(', ')})`;
      });

    return methods;
  }

  private transformMethodAttributes(method: MethodDto): string[] {
    const attributes = [];

    if (method.visibility) {
      attributes.push(method.visibility);
    }

    if (method.isStatic !== undefined && method.isStatic) {
      attributes.push('static');
    }

    if (method.inheritance) {
      attributes.push(method.inheritance);
    }

    return attributes;
  }

  private transformParameters(method: MethodDto): string[] {
    if (!method.parameters) {
      return [];
    }

    return method.parameters.map((param) => {
      let paramStr = `${param.name}`;

      if (param.nullable !== undefined && !param.nullable) {
        paramStr += `?: ${param.declaration?.type || 'any'}`;
      } else {
        paramStr += `: ${param.declaration?.type || 'any'}`;
      }

      return paramStr;
    });
  }

  private orderMethodAttributes(method: MemberDto): string[] {
    const ordered = [];

    if (method.visibility) {
      ordered.push(method.visibility);
    }

    if (method.isStatic !== undefined && method.isStatic) {
      ordered.push('static');
    }

    if (method.inheritance) {
      ordered.push(method.inheritance);
    }

    return ordered;
  }

  private transformDeclarationGroup(declarationGroup: DeclarationDto): string {
    return `group ${declarationGroup.type} {`;
  }

  private transformDeclaration(declaration: DeclarationDto): string {
    return `${declaration.type}${declaration.combinator ? ' ' + declaration.combinator : ''}`;
  }

  private transformNamespace(schematic: GroupDto): string {
    if (!schematic.name) {
      return '';
    }

    return `namespace ${schematic.name}`;
  }
}
