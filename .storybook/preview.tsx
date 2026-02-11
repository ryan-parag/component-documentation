import type { Preview } from '@storybook/react';
import '../src/styles/globals.css';
import '../tokens.css';

const preview: Preview = {
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#FFFFFF' },
        { name: 'dark', value: '#222222' },
      ],
    },
  },
};

export default preview;
