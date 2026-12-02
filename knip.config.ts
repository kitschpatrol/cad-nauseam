import { knipConfig } from '@kitschpatrol/knip-config'

export default knipConfig({
	ignore: ['archive/**'],
	ignoreDependencies: [
		'modern-web-guidance', // Provides an agent skill through pnpm's skill linking.
	],
})
