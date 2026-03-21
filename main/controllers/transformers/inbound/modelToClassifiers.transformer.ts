import { UMLElement, UMLModel, UMLRelationship } from '../../../../src/main';
import { UMLClassAttribute } from '../../../../src/main/packages/uml-class-diagram/uml-class-attribute/uml-class-attribute';
import { UMLClassMethod } from '../../../../src/main/packages/uml-class-diagram/uml-class-method/uml-class-method';
import Transformer from '../transformer';
import { Accessibility, AccessibilitySymbol, Member, scopeSymbolMap } from '../../../dtos/member.dto.ts';
import { Classifier, ClassifierElement, ClassifierNames, classifierTypeMap } from '../../../dtos/classifier.dto.ts';
import { Parameter } from '../../../dtos/parameter.dto.ts';
import { ClassifierRelationship } from '../../../dtos/relationship.dto.ts';
import Collection, { GroupedBy } from '../../../helpers/Collection.ts';
import { Method } from '../../../dtos/method.dto.ts';

type ElementIds = keyof UMLModel['elements'] & string;
type RelationshipIds = keyof UMLModel['relationships'] & string;

export default class ModelToClassifiersTransformer implements Transformer {
  public transform(data: UMLModel) {
    const elements = data.elements;
    const relationships = data.relationships;
    const elementsByType = Collection.groupBy<UMLElement, [ClassifierElement, ElementIds]>(elements, 'type');
    const relationshipsByType = Collection.groupBy<UMLRelationship, [ClassifierRelationship, RelationshipIds]>(relationships, 'type');

    const elementsByOwnerByType = Object.entries(elementsByType).reduce((elementsByOwnerByType, [type, elements]) => {
      elementsByOwnerByType[type as ClassifierElement] = Collection.groupBy<UMLElement, [ElementIds | '_root', ElementIds]>(elements, 'owner');

      return elementsByOwnerByType;
    }, {} as GroupedBy<UMLElement, [ClassifierElement, ElementIds | '_root', ElementIds]>);

    const relationshipsByTargetByType = Object.entries(relationshipsByType).reduce((relationshipsByTargetByType, [type, relationships]) => {
      relationshipsByTargetByType[type as ClassifierRelationship] = Collection.groupBy<UMLRelationship, [ElementIds, RelationshipIds]>(relationships, 'target.element');

      return relationshipsByTargetByType;
    }, {} as GroupedBy<UMLRelationship, [ClassifierRelationship, ElementIds, RelationshipIds]>);

    return this.mapClassifiers(elementsByOwnerByType, relationshipsByTargetByType);
  }

  private mapClassifiers(
    elementsByOwnerByType: GroupedBy<UMLElement, [ClassifierElement, ElementIds | '_root', ElementIds]>,
    relationshipsByTargetByType: GroupedBy<UMLRelationship, [ClassifierRelationship, ElementIds, ElementIds]>
  ) {
    const classifiersByOwner = Object.entries(classifierTypeMap)
      .reduce((classifiersByOwner, [type]) => {
        return Collection.deepMerge(classifiersByOwner, elementsByOwnerByType[type as ClassifierElement]) as GroupedBy<UMLElement, [ElementIds, ElementIds]>;
        // return { ...classifiersByOwner, ...elementsByOwnerByType[type as ClassifierElement] };
      }, {} as GroupedBy<UMLElement, [ElementIds, ElementIds]>);
    const elements = Collection.collapse(classifiersByOwner);

    return Object.entries(elements).reduce((classifiers, [_, element]) => {
      const { id, classifier_name, namespace, attributes } = this.resolveName(element);
      const classifier_type = classifierTypeMap[element.type as ClassifierElement];
      const inherits = this.mapImports(element, 'ClassInheritance', elementsByOwnerByType, relationshipsByTargetByType);
      const composes = this.mapImports(element, 'ClassComposition', elementsByOwnerByType, relationshipsByTargetByType);
      const imports = [...inherits, ...composes];
      const properties = this.mapProperties(elementsByOwnerByType['ClassAttribute'][element.id] as Record<string, UMLClassAttribute> ?? {});
      const methods = this.mapMethods(elementsByOwnerByType['ClassMethod'][element.id] as Record<string, UMLClassMethod> ?? {});

      classifiers.push({
        id,
        classifier_name,
        namespace,
        attributes,
        classifier_type,
        imports,
        inherits,
        properties,
        methods
      });

      return classifiers;
    }, [] as Classifier[]);
  }

  private mapMethods(methods: Record<string, UMLClassMethod>) {
    return Object.entries(methods).reduce((methods, [_, method]) => {
      const parameterMatch = method.name.match(/^.*\((.*?)\).*$/);
      const paramString = parameterMatch![1];
      const parameters = paramString ? this.mapParameters(paramString.split(',')) : [];
      const sansParameters = method.name.replace(/^(.*)(\(.*?\))(.*)$/, "$1$3");
      const member = this.mapMember(sansParameters);

      methods.push({ ...member, parameters });

      return methods;
    }, [] as Method[]);
  }

  private mapParameters(parameters: string[]) {
    return parameters.map((parameter) => {
      let parts = parameter.split('=');
      const defaultValue = parts.length > 1 ? parts.pop()!.trim() : undefined;

      parts = parts.join('=').split(':');
      const type = parts.length > 1 ? parts.pop()!.trim() : 'mixed';

      let name = parts.join(':').trim();

      return { name, type, ['default']: defaultValue } as Parameter;
    });
  }

  private mapProperties(attributes: Record<string, UMLClassAttribute>) {
    return Object.entries(attributes).reduce((properties, [_, attribute]) => {
      properties.push(this.mapMember(attribute.name));

      return properties;
    }, [] as Member[]);
  }

  private mapMember(memberName: string): Member {
    let parts = memberName.split(':');
    const type = parts.length > 1 ? parts.pop()!.trim() : 'mixed';

    parts = parts.join(':').split(' ');
    let accessibility = parts.shift()?.trim() as Accessibility;
    accessibility = (scopeSymbolMap[accessibility as AccessibilitySymbol] ?? 'public') as Accessibility;
    let name = parts.pop()?.trim() ?? accessibility;
    const attributes = parts.map(part => part.trim().replace(/^<|>$/g, '').trim());

    return { accessibility, name, type, attributes };
  }

  private mapImports(
    element: UMLElement,
    relationshipType: ClassifierRelationship,
    elementsByOwnerByType: GroupedBy<UMLElement, [ClassifierElement, ElementIds | '_root', ElementIds]>,
    relationshipsByTargetByType: GroupedBy<UMLRelationship, [ClassifierRelationship, ElementIds, ElementIds]>
  ) {
    const elementRelationships = relationshipsByTargetByType[relationshipType]?.[element.id] ?? {};
    const elements = Collection.collapse(Collection.collapse(elementsByOwnerByType));

    return Object.entries(elementRelationships).reduce((relationshipNames, [_, elementRelationship]) => {
      const sourceElementId = elementRelationship.source.element;
      const sourceElement = elements[sourceElementId];
      const sourceNames = this.resolveName(sourceElement);

      relationshipNames.push(sourceNames);

      return relationshipNames;
    }, [] as ClassifierNames[]);
  }

  private resolveName(element: UMLElement): ClassifierNames {
    const id = element.id;
    let parts = element.name.split('\\');
    const classifier_name = parts.pop()!;
    const signature = parts.join('\\');
    parts = signature.split(' ');
    const namespace = parts.pop() ?? '';
    const attributes = parts.map(part => part.replace(/^<|>$/g, ''));

    return { id, classifier_name, namespace, attributes };
  }
}
