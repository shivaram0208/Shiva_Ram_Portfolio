import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use React's automatic JSX runtime so components do not need
// `import React` in every JSX file.
export default defineConfig({
  plugins: [react()],
});
