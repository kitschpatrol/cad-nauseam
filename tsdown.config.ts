import { defineConfig } from 'tsdown'

export default defineConfig({
	dts: { sourcemap: true },
	entry: 'src/cad-nauseam.ts',
	platform: 'browser',
	sourcemap: true,
	target: 'es2021',
})
