import { GroupDto } from '../dtos/group.dto';

export class StructureValidator {
  public constructor(
    private beforeSchematic: GroupDto,
    private afterSchematic: GroupDto,
  ) {}

  private validateLanguage(): boolean {
    return this.beforeSchematic.name === this.afterSchematic.name;
  }

  private validateClassifier(): boolean {
    const beforeClassifiers = this.beforeSchematic.classifiers;
    const afterClassifiers = this.afterSchematic.classifiers;

    if (beforeClassifiers.length !== afterClassifiers.length) {
      return false;
    }

    for (let i = 0; i < beforeClassifiers.length; i++) {
      const beforeClassifier = beforeClassifiers[i];
      const afterClassifier = afterClassifiers[i];

      if (beforeClassifier.name !== afterClassifier.name || beforeClassifier.type !== afterClassifier.type) {
        return false;
      }
    }

    return true;
  }

  private validateRelationship(): boolean {
    const beforeRelationships = this.beforeSchematic.classifiers.flatMap((c) => c.relationships || []);
    const afterRelationships = this.afterSchematic.classifiers.flatMap((c) => c.relationships || []);

    if (beforeRelationships.length !== afterRelationships.length) {
      return false;
    }

    for (let i = 0; i < beforeRelationships.length; i++) {
      const beforeRel = beforeRelationships[i];
      const afterRel = afterRelationships[i];

      if (
        beforeRel.connector !== afterRel.connector ||
        beforeRel.fromClassifier?.name !== afterRel.fromClassifier?.name ||
        beforeRel.toClassifier?.name !== afterRel.toClassifier?.name
      ) {
        return false;
      }
    }

    return true;
  }

  private validateProperty(): boolean {
    const beforeMembers = this.beforeSchematic.classifiers.flatMap((c) => c.members || []);
    const afterMembers = this.afterSchematic.classifiers.flatMap((c) => c.members || []);

    if (beforeMembers.length !== afterMembers.length) {
      return false;
    }

    for (let i = 0; i < beforeMembers.length; i++) {
      const beforeMember = beforeMembers[i];
      const afterMember = afterMembers[i];

      if (
        beforeMember.name !== afterMember.name ||
        beforeMember.type !== afterMember.type ||
        beforeMember.isOptional !== afterMember.isOptional ||
        beforeMember.isStatic !== afterMember.isStatic ||
        beforeMember.isReadonly !== afterMember.isReadonly
      ) {
        return false;
      }
    }

    return true;
  }

  private validateMethod(): boolean {
    const beforeMethods = this.beforeSchematic.classifiers
      .flatMap((c) => c.members || [])
      .filter((m) => m.type === 'method');
    const afterMethods = this.afterSchematic.classifiers
      .flatMap((c) => c.members || [])
      .filter((m) => m.type === 'method');

    if (beforeMethods.length !== afterMethods.length) {
      return false;
    }

    for (let i = 0; i < beforeMethods.length; i++) {
      const beforeMethod = beforeMethods[i];
      const afterMethod = afterMethods[i];

      if (beforeMethod.name !== afterMethod.name || beforeMethod.isStatic !== afterMethod.isStatic) {
        return false;
      }
    }

    return true;
  }

  private validateDeclaration(): boolean {
    const beforeDeclarations = this.beforeSchematic.classifiers
      .flatMap((c) => c.members || [])
      .filter((m) => m.declaration)
      .map((m) => m.declaration);

    const afterDeclarations = this.afterSchematic.classifiers
      .flatMap((c) => c.members || [])
      .filter((m) => m.declaration)
      .map((m) => m.declaration);

    if (beforeDeclarations.length !== afterDeclarations.length) {
      return false;
    }

    for (let i = 0; i < beforeDeclarations.length; i++) {
      const beforeDecl = beforeDeclarations[i];
      const afterDecl = afterDeclarations[i];

      if (beforeDecl.type !== afterDecl.type || beforeDecl.combinator !== afterDecl.combinator) {
        return false;
      }
    }

    return true;
  }

  private validateAttributes(): boolean {
    const beforeClassifiers = this.beforeSchematic.classifiers;
    const afterClassifiers = this.afterSchematic.classifiers;

    if (beforeClassifiers.length !== afterClassifiers.length) {
      return false;
    }

    for (let i = 0; i < beforeClassifiers.length; i++) {
      const beforeClassifier = beforeClassifiers[i];
      const afterClassifier = afterClassifiers[i];

      if (
        beforeClassifier.visibility !== afterClassifier.visibility ||
        beforeClassifier.isStatic !== afterClassifier.isStatic ||
        beforeClassifier.inheritance !== afterClassifier.inheritance
      ) {
        return false;
      }
    }

    return true;
  }
}
