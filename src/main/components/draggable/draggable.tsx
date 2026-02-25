import React, { Component, RefObject } from 'react';
import { DraggableContext } from './draggable-context';
import { DropEvent } from './drop-event';
import { withDraggable } from './with-draggable';
import isMobile from 'is-mobile';
import { convertTouchEndIntoPointerUp } from '../../utils/touch-event';

type Props = {
  onDrop?: (event: DropEvent) => void;
  children: React.ReactNode;
  nodeRef: RefObject<SVGSVGElement>;
} & DraggableContext;

const enhance = withDraggable;

class DraggableComponent extends Component<Props> {
  componentDidMount() {
    if (isMobile({ tablet: true })) {
      this.props.nodeRef.current!.addEventListener('touchstart', this.onDragStart);
      this.props.nodeRef.current!.addEventListener('touchend', convertTouchEndIntoPointerUp);
    } else {
      this.props.nodeRef.current!.addEventListener('pointerdown', this.onDragStart);
    }
  }

  componentWillUnmount() {
    if (isMobile({ tablet: true })) {
      this.props.nodeRef.current!.removeEventListener('touchstart', this.onDragStart);
    } else {
      this.props.nodeRef.current!.removeEventListener('pointerdown', this.onDragStart);
    }
  }

  render() {
    return this.props.children;
  }

  /**
   * connects drag start to drop event. After the promise of onDragStart is resolved -> the onDrop method given to this component is invoked
   * @param event pointer event which starts the dragging
   */
  private onDragStart = async (event: PointerEvent | TouchEvent) => {
    try {
      const dropEvent = await this.props.onDragStart(event);
      if (this.props.onDrop) {
        this.props.onDrop(dropEvent);
      }
    } catch (error) {}
  };
}

export const Draggable = enhance(DraggableComponent);
