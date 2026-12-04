import { defineConfig } from 'astro/config';

// Configuración principal de Astro para NOVACARE Clínica Integral
export default defineConfig({
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
