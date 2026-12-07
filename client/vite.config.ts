/**
 * @file vite_config.ts
 * @author Toby Gore
 * AI: 0%
 */

import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { defineConfig } from 'vite';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
	plugins: [react(), babel({ presets: [reactCompilerPreset()] })],
	resolve: {
		alias: {
			'@scss': path.resolve(__dirname, './src/scss'),
		},
	},
	server: {
		host: true,
		port: 5173,
		allowedHosts: true,
	},
});
