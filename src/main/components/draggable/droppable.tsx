import React, { Component, RefObject } from 'react';
import { DraggableContext } from './draggable-context';
import { withDraggable } from './with-draggable';

type Props = {
  owner?: string;
  children: React.ReactNode;
  nodeRef?: RefObject<SVGSVGElement>;
} & DraggableContext;

const enhance = withDraggable;

/**
 * This component adds events listener to determine when a drop is done
 */
class DroppableComponent extends Component<Props> {
  componentDidMount() {
    // not distinguished between mobile and non mobile
    // when a touchend is fired, we fire our own pointerup event which triggers the drop
    // we do this, because firing own touchend is initialized with wrong coordinates
    this.props.nodeRef?.current!.addEventListener('pointerup', this.props.onDragEnd(this.props.owner));
  }

  componentWillUnmount() {
    // not distinguished between mobile and non mobile
    this.props.nodeRef?.current!.removeEventListener('pointerup', this.props.onDragEnd(this.props.owner));
  }

  render() {
    return this.props.children;
  }
}

export const Droppable = enhance(DroppableComponent);
