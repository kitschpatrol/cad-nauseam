import { cloudflare } from '@cloudflare/vite-plugin'
import metascope from 'unplugin-metascope/vite'
import { defineConfig } from 'vitest/config'
import { base } from './cloudflare.config.ts'

export default defineConfig({
	base,
	build: {
		sourcemap: true,
		target: 'es2021',
	},
	plugins: [cloudflare(), metascope()],
	server: {
		open: process.env.CI === undefined,
	},
	test: {
		environment: 'happy-dom',
		include: ['test/**/*.test.ts'],
	},
})
