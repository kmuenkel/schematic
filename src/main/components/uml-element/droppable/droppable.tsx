import React, { Component, ComponentClass, ComponentType } from 'react';
import { Droppable as DragDroppable } from '../../draggable/droppable';
import { UMLElementComponentProps } from '../uml-element-component-props';
import { Ref } from '../../../utils/merge-refs';

type Props = UMLElementComponentProps;

export const droppable = (
  WrappedComponent: ComponentType<UMLElementComponentProps>,
): ComponentClass<UMLElementComponentProps> => {
  return class Droppable extends Component<Props> {
    private nodeRef = new Ref<SVGSVGElement>();

    render() {
      const { nodeRef: parentNodeRef, ...props } = this.props;

      return (
        <DragDroppable owner={props.id} nodeRef={this.nodeRef}>
          <WrappedComponent nodeRef={this.nodeRef.merge(parentNodeRef)} {...props} />
        </DragDroppable>
      );
    }
  };
};
