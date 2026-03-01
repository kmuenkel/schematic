import { SearchableDto } from './searchable.dto';
import { ClassifierDto } from './classifier.dto';
import { Collection } from '../../collection';

export class DeclarationDto extends SearchableDto {
  public classifiers: Collection<ClassifierDto>;
  public indexName?: string;
  public type: string;
  public declaration?: DeclarationDto;
  public combinator: string;
  public children: Collection<DeclarationDto>;

  constructor(type: string, combinator: string = 'and') {
    super();
    this.type = type;
    this.combinator = combinator;
    this.classifiers = new Collection<ClassifierDto>();
    this.children = new Collection<DeclarationDto>();
  }

  public addClassifier(classifier: ClassifierDto): this {
    this.classifiers.add(classifier);
    return this;
  }

  public removeClassifier(classifier: ClassifierDto): this {
    this.classifiers.remove(classifier);
    return this;
  }

  public addChild(child: DeclarationDto): this {
    this.children.add(child);
    return this;
  }

  public removeChild(child: DeclarationDto): this {
    this.children.remove(child);
    return this;
  }

  public setDeclaration(declaration: DeclarationDto): this {
    this.declaration = declaration;
    return this;
  }

  public setIndexName(indexName: string): this {
    this.indexName = indexName;
    return this;
  }
}
