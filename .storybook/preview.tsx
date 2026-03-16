import React from 'react';
import type { Preview } from '@storybook/react-webpack5';
import { Provider } from 'react-redux';
import { I18nProvider } from '../src/main/components/i18n/i18n-provider';
import { Theme } from '../src/main/components/theme/theme';
import { createReduxStore } from '../src/main/components/store/model-store';
import { Locale } from '../src/main';

const store = createReduxStore();

const preview: Preview = {
  decorators: [
    (Story, context) => {
      return context.parameters.apollonProviders ? (
        <Provider store={store}>
          <I18nProvider locale={Locale.en}>
            <Theme>
              <Story />
            </Theme>
          </I18nProvider>
        </Provider>
      ) : (
        <Story />
      );
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;