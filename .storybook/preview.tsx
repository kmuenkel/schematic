import React, { ReactElement } from 'react';
import type { Preview } from '@storybook/react-webpack5';
import { Provider } from 'react-redux';
import { I18nProvider } from '../src/main/components/i18n/i18n-provider';
import { Theme } from '../src/main/components/theme/theme';
import { createReduxStore } from '../src/main/components/store/model-store';
import { Locale } from '../src/main';
import { light, dark } from '../public/themings.json';
import { defaults } from '../src/main/components/theme/styles';
import { ModelState } from '../src/main/components/store/model-state';
import { Store } from 'redux';
// import { withThemeByClassName, withThemeFromJSXProvider } from '@storybook/addon-themes';
// import { ThemeProvider } from 'styled-components';
import '../public/styles.css';
import { Actions } from '../src/main/services/actions';

type ThemeName = 'light' | 'dark';
type LocaleName = keyof typeof Locale;

type Wrappers = {
  theme?: boolean | ThemeName;
  locale?: boolean | LocaleName;
  store?: boolean | Store<ModelState, Actions>;
};

const store = createReduxStore();

const preview: Preview = {
  decorators: [
    (Story, context) => {
      // let element: ReactElement = <div className={"container"} style={{height: '100vh', width: '100vw'}} ><Story {...context.args} /></div>;
      let element: ReactElement = <Story {...context.args} />;
      const wrappers: Wrappers = context.parameters.wrappers ?? {};

      if (wrappers.theme !== false) {
        const wrapperTheme: ThemeName = ([true, undefined] as any[]).includes(wrappers.theme) ? context.globals.backgrounds?.value : wrappers.theme;
        const theming = wrapperTheme == 'light' ? light : dark;
        element = <Theme styles={defaults()}>{element}</Theme>;
        const overrideStyle = (styleVar: string) => document.documentElement.style.setProperty(styleVar, theming[styleVar as keyof typeof theming]);
        Object.keys(theming).map(overrideStyle);
      }

      if (wrappers.locale !== false) {
        const wrappersLocale = wrappers.locale === true || !wrappers.locale ? 'en' : wrappers.locale;
        element = <I18nProvider locale={Locale[wrappersLocale]}>{element}</I18nProvider>;
      }

      if (wrappers.store !== false) {
        const wrapperStore = wrappers.store === true || !wrappers.store ? store : wrappers.store;
        element = <Provider store={wrapperStore}>{element}</Provider>;
      }

      return element;
    },
    // withThemeByClassName({
    //   themes: { light: 'container', dark: 'container' },
    //   defaultTheme: 'dark',
    // }),
    // withThemeFromJSXProvider({
    //   themes: { light: light, dark: dark },
    //   defaultTheme: 'dark',
    //   Provider: ThemeProvider,
    // }),
  ],
  parameters: {
    backgrounds: {
      options: {
        light: { name: 'light', value: light['--apollon-background'] },
        dark: { name: 'dark',  value: dark['--apollon-background'] }
      }
    },
    // darkMode: {
    //   darkClass: 'container',
    //   lightClass: 'container',
    //   classTarget: 'body',
    // },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  initialGlobals: {
    backgrounds: {
      value: 'dark'
    }
  }
};

export default preview;