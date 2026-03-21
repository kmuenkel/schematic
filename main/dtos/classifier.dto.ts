import { ClassElementType } from '../../src/main/packages/uml-class-diagram';
import { Member } from './member.dto.ts';
import { Method } from './method.dto.ts';

export type ClassifierElement = keyof typeof ClassElementType;

export type ClassifierNames = {
  id: string;
  classifier_name: string;
  namespace: string;
  attributes: string[];
};

export type ClassifierType = 'enum' | 'interface' | 'abstract' | 'class';

export const classifierTypeMap = {
  [ClassElementType.Enumeration]: 'enum',
  [ClassElementType.Interface]: 'interface',
  [ClassElementType.AbstractClass]: 'abstract',
  [ClassElementType.Class]: 'class',
} as Record<ClassifierElement, ClassifierType>;

export type Classifier = {
  id: string;
  classifier_name: string;
  namespace: string;
  attributes: string[];
  classifier_type: ClassifierType;
  imports: ClassifierNames[];
  inherits: ClassifierNames[];
  properties: Member[];
  methods: Method[];
};
