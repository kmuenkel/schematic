import { SearchableDto } from './searchable.dto';
import { ClassifierDto } from './classifier.dto';
import { DeclarationDto } from './declaration.dto';

export class DeclarationDto extends SearchableDto {
  public classifiers: Collection<ClassifierDto>;
  public indexName?: string;
  public type: string;
  public declaration?: DeclarationDto;
  public combinator: string;
  public children: Collection<DeclarationDto>;
}
