import { ReactNode, Ref } from 'react';

export type UMLElementComponentProps = {
  id: string;
  children?: ReactNode;
  nodeRef?: Ref<SVGSVGElement>;
};
