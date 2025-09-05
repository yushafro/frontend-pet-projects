<script setup lang="ts">
	import { computed, useCssModule } from 'vue'
	import Loader from '../loader/loader.vue'
	import type { Properties } from './types'

	const { loading = false, theme = 'primary' } = defineProps<Properties>()
	const cssModules = useCssModule()

	const buttonClasses = computed(() => [
		cssModules.button,
		theme === 'underline' ? `${cssModules.simple} ${cssModules.underline}` : cssModules[theme],
	])
</script>

<template>
	<button :class='buttonClasses' type='button'>
		<template v-if='$slots.default'>
			<Loader v-show='loading' :class='$style.loader' />
			<slot />
		</template>
	</button>
</template>

<style module>
	.button {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 2px;
		min-block-size: 4.4rem;

		padding-block: 1.4rem;
		padding-inline: 2.6rem;

		font-weight: 600;
		font-size: 1.4rem;

		background: no-repeat left / 16px 16px;

		border: 1px solid var(--firm);
		outline: none;

		cursor: pointer;
		transition: color var(--transition), background-color var(--transition), border-color var(--transition);

		& path {
			transition: fill var(--transition);
		}
	}

	.loader {
		inline-size: 16px;
		block-size: 16px;
	}

	.primary {
		color: var(--firm);

		background: #fff;

		&:hover,
		&:focus-visible {
			background-color: var(--firm);
			color: #fff;
		}
	}

	.secondary {
		color: #fff;

		background: var(--firm);

		&:hover,
		&:focus-visible {
			background-color: #fff;
			color: var(--firm);
		}
	}

	.simple {
		min-block-size: auto;
		padding: 0;

		color: var(--black);

		border: none;
		background-color: transparent;

		&:hover,
		&:focus-visible {
			color: var(--firm)
		}
	}

	.underline {
		font-size: 1.2rem;
		text-decoration: underline;
		text-decoration-skip-ink: none;
	}
</style>
