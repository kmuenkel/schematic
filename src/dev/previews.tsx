import React from 'react';
import { ComponentPreview, Previews } from '@react-buddy/ide-toolbox'
import { PaletteTree } from './palette'
import { Theme } from '../main/components/theme/theme';

const ComponentPreviews = () => {
  return (
    <Previews palette={<PaletteTree />}>
      <ComponentPreview path="/Theme">
        <Theme />
      </ComponentPreview>
    </Previews>
  );
}

export default ComponentPreviews