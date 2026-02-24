import React from 'react';

export type UMLElementComponentProps = {
  id: string;
  children?: React.ReactNode;
  nodeRef?: React.RefObject<SVGSVGElement | HTMLElement>;
};
