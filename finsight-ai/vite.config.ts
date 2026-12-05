import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base './' = caminhos relativos: funciona em qualquer subdiretório do GitHub Pages.
export default defineConfig({ base: './', plugins: [react()] });
