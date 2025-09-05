<script setup lang='ts'>
	import type { Properties } from './types'

	const { theme = 'full-border' } = defineProps<Properties>()
	const model = defineModel()
</script>

<template>
	<input v-model='model' :class='[$style.input, $style[theme]]' type="text">
</template>

<style module>
	.input {
		--border: 1px solid rgba(51, 51, 51, 0.2);

		padding-block: 12px;
		padding-inline: 16px;

		inline-size: 100%;

		font-weight: 400;
		font-size: 14px;
		color: var(--black);

		border: none;
		outline: none;

		transition: border-color var(--transition);

		&:focus-visible {
			border-color: var(--firm);
		}

		&::placeholder {
			color: var(--txt-grey);
		}
	}

	.full-border {
		border: var(--border);
	}

	.form {
		padding: 0;
		padding-block-end: 0.4rem;

		border-block-end: var(--border);
	}
</style>