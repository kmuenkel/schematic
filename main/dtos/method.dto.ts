import { Parameter } from './parameter.dto';
import { Member } from './member.dto';

export type Method = Member & { parameters: Parameter[] };
