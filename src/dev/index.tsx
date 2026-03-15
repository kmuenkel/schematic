import React from 'react';
import { createRoot } from 'react-dom/client';
import { Application } from '../main/scenes/application';
import { Patcher } from '../main/services/patcher';
import { UMLModel, UMLDiagramType } from '../main';
import { DevSupport } from '@react-buddy/ide-toolbox';
import { ComponentPreviews, useInitial } from './index';

const patcher = new Patcher<UMLModel>();

function DevApp() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Application patcher={patcher} state={{ diagram: { type: UMLDiagramType.ClassDiagram } as any }} />
    </div>
  );
}

const container = document.getElementById('root')!;

createRoot(container).render(
  <DevSupport ComponentPreviews={ComponentPreviews} useInitialHook={useInitial}>
    <DevApp />
  </DevSupport>,
);
