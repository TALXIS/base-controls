import type { Preview } from '@storybook/react-vite';
import React, { useEffect, useState } from 'react';
import { DocsContainer, DocsContainerProps } from '@storybook/addon-docs/blocks';
import { GLOBALS_UPDATED } from 'storybook/internal/core-events';
import { INITIAL_VIEWPORTS } from 'storybook/viewport';
import 'leaflet/dist/leaflet.css';
import { AppThemeProvider, createThemeBuilder, PcfContextProvider, StateProvider } from '@talxis/base-controls';
import { APPLICATION_THEME_COLORS, FLUENT_THEMES, onSystemColorSchemeChange, resolveColorScheme, THEME_GLOBAL } from './fluentTheme';
import { ModuleRegistry, ValidationModule } from 'ag-grid-community';

//names any AG Grid module a grid uses but the library does not register
ModuleRegistry.registerModules([ValidationModule]);

const APPLICATION_THEMES = {
  light: createThemeBuilder({ colors: APPLICATION_THEME_COLORS.light }).getTheme(),
  dark: createThemeBuilder({ colors: APPLICATION_THEME_COLORS.dark }).getTheme(),
};

/** The scheme the theme toggle stands for, following the system while it is on System. */
const useColorScheme = (setting: unknown) => {
  const [scheme, setScheme] = useState(() => resolveColorScheme(setting));
  useEffect(() => {
    setScheme(resolveColorScheme(setting));
    return onSystemColorSchemeChange(() => setScheme(resolveColorScheme(setting)));
  }, [setting]);
  //preview-head.html paints the page by the attribute
  useEffect(() => {
    document.documentElement.dataset.colorScheme = scheme;
  }, [scheme]);
  return scheme;
};

const StoryProviders = (props: { themeSetting: unknown; children: React.ReactNode }) => {
  const scheme = useColorScheme(props.themeSetting);
  return <PcfContextProvider>
    <StateProvider>
      {/* keyed: the controls read the theme as they mount */}
      <AppThemeProvider key={scheme} theme={APPLICATION_THEMES[scheme]}>
        {props.children}
      </AppThemeProvider>
    </StateProvider>
  </PcfContextProvider>;
};

interface IDocsContextWithStore {
  store?: { userGlobals?: { globals?: Record<string, unknown> } };
}

//docs pages take their theme as a parameter, read once, so the toggle reaches them through the channel
const ThemedDocsContainer = (props: React.PropsWithChildren<DocsContainerProps>) => {
  const [themeSetting, setThemeSetting] = useState<unknown>((props.context as unknown as IDocsContextWithStore).store?.userGlobals?.globals?.[THEME_GLOBAL]);
  const scheme = useColorScheme(themeSetting);
  useEffect(() => {
    const onGlobals = ({ globals }: { globals: Record<string, unknown> }) => setThemeSetting(globals[THEME_GLOBAL]);
    props.context.channel.on(GLOBALS_UPDATED, onGlobals);
    return () => props.context.channel.off(GLOBALS_UPDATED, onGlobals);
  }, [props.context.channel]);
  return <DocsContainer {...props} theme={FLUENT_THEMES[scheme]} />;
};

//Storybook's focus getter throws when read off HTMLElement.prototype, which Fluent v9's keyborg does
const guardPrototypeFocus = () => {
  const descriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'focus');
  if (!descriptor?.get || descriptor.get.name === 'guardedFocus') {
    return {};
  }
  const get = descriptor.get;
  Object.defineProperty(HTMLElement.prototype, 'focus', {
    ...descriptor,
    get: function guardedFocus(this: HTMLElement) {
      return get.call(this === HTMLElement.prototype ? document.createElement('div') : this);
    },
  });
  return {};
};

const preview: Preview = {
  loaders: [guardPrototypeFocus],
  decorators: [
    (Story, context) => <StoryProviders themeSetting={context.globals[THEME_GLOBAL]}><Story /></StoryProviders>,
  ],
  globalTypes: {
    [THEME_GLOBAL]: {
      description: 'Light or dark, for Storybook and the stories',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        dynamicTitle: true,
        items: [
          { value: 'system', title: 'System', icon: 'browser' },
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
      },
    },
  },
  initialGlobals: {
    [THEME_GLOBAL]: 'system',
  },
  parameters: {
    layout: 'fullscreen',
    docs: { container: ThemedDocsContainer },
    viewport: {
      options: {
        ...INITIAL_VIEWPORTS,
        formDesktop: {
          name: 'Form desktop',
          styles: {
            width: '960px',
            height: '100%',
          },
          type: 'desktop',
        },
        formTablet: {
          name: 'Form tablet',
          styles: {
            width: '768px',
            height: '100%',
          },
          type: 'tablet',
        },
        formMobile: {
          name: 'Form mobile',
          styles: {
            width: '390px',
            height: '100%',
          },
          type: 'mobile',
        },
      },
    },
    initialGlobals: {
      viewport: { value: 'responsive', isRotated: false },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      showPanel: false,
      storySort: {
        order: [
          'Introduction',
          'Fields',
          ['Text', 'Number and currency', 'Date and time', 'Duration', 'Lookup', 'Option set', 'Multi-select option set', 'Two options'],
          'Controls',
          [
            'Dataset control', ['Overview', 'Views, search and paging', 'Views your users save', 'Layout of your own', 'Extend it'],
            'Grid', ['Overview', 'Editing and validation', 'Work like a spreadsheet', 'Sort, filter, group and total', 'Rows, columns and selection', 'Big data on the server', 'Extend it'],
            'Task grid and Gantt', ['Overview', 'Planning in the chart', 'People, checklists and custom columns', 'Views and templates', 'Extend it'],
            'Checklist', ['Overview', 'Totals, saving and wording', 'Extend it'],
            'Form', ['Overview', 'Fields that work together', 'Saving your way', 'Forms from Dataverse FormXml', 'Extend it'],
            'Map', ['Overview', 'Pins and popups', 'Map and list together', 'Extend it'],
            'Ribbon', ['Overview', 'Commands that follow state', 'When something fails', 'Extend it'],
            'Runtime',
          ],
          'Customise',
          ['Theming', 'Languages', 'Slots', 'Hooks', 'Modules', 'A control of your own'],
          'Example apps',
          ['Store openings', 'Sales pipeline', 'Office move plan', 'Trip planner', 'Account form', 'Launch checklist'],
          'Playground',
          'Build with AI',
        ],
      },
    },
  },
};

export default preview;
