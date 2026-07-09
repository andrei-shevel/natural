import type { Preview } from '@storybook/react-vite';
import { withThemeByDataAttribute } from '@storybook/addon-themes';

import '../src/tokens/index.scss';

const preview: Preview = {
  decorators: [
    // Drives the same data-theme attribute the token system uses to force a
    // theme (see src/tokens/semantics.scss).
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
    }),
  ],
  parameters: {
    layout: 'centered',
    // The theme decorator + --bg own the canvas background.
    backgrounds: { disable: true },
  },
  tags: ['autodocs'],
};

export default preview;
