import { defineConfig, triggers } from 'cf/config'

/** Path the site is served from. Also Vite's `base`. */
export const base = '/cad-nauseam'

export default defineConfig({
	worker: {
		assets: {
			basePath: base,
			htmlHandling: 'drop-trailing-slash',
		},
		compatibilityDate: '2026-12-17',
		name: 'cad-nauseam',
		observability: {
			enabled: true,
		},
		previewUrls: false,
		triggers: [
			triggers.fetch({
				pattern: `frontiernerds.com${base}*`,
			}),
		],
		workersDev: false,
	},
})
