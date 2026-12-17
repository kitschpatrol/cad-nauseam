import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vitest/config'
import { base } from './cloudflare.config.ts'
import { versionPlugin } from './scripts/vite-plugin-version.ts'

export default defineConfig({
	base,
	build: {
		sourcemap: true,
		target: 'es2021',
	},
	plugins: [cloudflare(), versionPlugin()],
	server: {
		open: process.env.CI === undefined,
	},
	test: {
		environment: 'happy-dom',
		include: ['test/**/*.test.ts'],
	},
})
