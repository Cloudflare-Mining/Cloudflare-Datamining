import { defineStratusNodeProject } from '@stratus/vitest-preset';
import type { TestProjectInlineConfiguration } from 'vitest/config';
import { defineConfig } from 'vitest/config';

export default defineConfig(
  defineStratusNodeProject({
    test: {
      globals: false,
      include: ['src/**/*.{test,spec}.{js,jsx,ts,tsx}', 'src/**/__tests__/**/*.{js,jsx,ts,tsx}']
    }
  } satisfies TestProjectInlineConfiguration)
);
