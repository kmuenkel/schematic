import React, { Component, ComponentType } from 'react';
import { connect, ConnectedComponent } from 'react-redux';
import { UMLElementRepository } from '../../../services/uml-element/uml-element-repository';
import { ModelState } from '../../store/model-state';
import { UMLElementComponentProps } from '../uml-element-component-props';
import { Ref } from '../../../utils/merge-refs';

type StateProps = {
  hovered: boolean;
  selected: boolean;
};

type DispatchProps = {
  select: typeof UMLElementRepository.makeInteractive;
  deselect: typeof UMLElementRepository.unmakeInteractive;
};

type Props = UMLElementComponentProps & StateProps & DispatchProps;

const enhance = connect<StateProps, DispatchProps, UMLElementComponentProps, ModelState>(
  (state, props) => ({
    hovered: state.hovered[0] === props.id,
    selected: state.interactive.includes(props.id),
  }),
  {
    select: UMLElementRepository.makeInteractive,
    deselect: UMLElementRepository.unmakeInteractive,
  },
);

export const interactable = (
  WrappedComponent: ComponentType<UMLElementComponentProps>,
): ConnectedComponent<ComponentType<Props>, UMLElementComponentProps> => {
  class Interactable extends Component<Props> {
    private nodeRef = new Ref<SVGSVGElement>();

    componentDidMount() {
      this.nodeRef.current!.addEventListener('pointerdown', this.select);
    }

    componentWillUnmount() {
      this.nodeRef.current!.removeEventListener('pointerdown', this.select);
    }

    render() {
      const { hovered, selected, select, deselect, nodeRef: parentNodeRef, ...props } = this.props;

      return <WrappedComponent nodeRef={this.nodeRef.merge(parentNodeRef)} {...props} />;
    }

    private select = (event: PointerEvent) => {
      if ((event.button !== 0) || !this.props.hovered) {
        return;
      }
      if (this.props.selected) {
        this.props.deselect(this.props.id);
        return;
      }

      this.props.select(this.props.id);
    };
  }

  return enhance(Interactable);
};
