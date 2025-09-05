<script setup lang='ts'>
	import { computed, inject } from 'vue'
	import { Button } from '../button'
	import { Overlay } from '../overlay'
	import { modalKey } from './key'
	import type { Emits, Properties } from './types'

	const { open } = defineProps<Properties>()
	const emits = defineEmits<Emits>()
	const modal = inject(modalKey)

	const show = computed(() => modal?.open ?? open)
</script>

<template>
	<Overlay v-show='show' />
	<div v-show='show' v-bind='$attrs' :class='$style.modal'>
		<h2 :class='$style.title'>
			<slot name='title' />
		</h2>
		<slot />

		<Button @click="modal?.close() ?? emits('close')" :class='$style.close' theme='simple' />
	</div>
</template>

<style module>
	.modal {
		position: absolute;
		inset-block-start: 50%;
		inset-inline-start: 50%;
		z-index: var(--modal-z-index);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 3rem;

		inline-size: 45rem;

		padding-block: 2.4rem;
		padding-inline: 3rem;

		box-shadow: 0 0 35px 0 rgba(0, 0, 0, 0.15);
		background: #fff;

		overflow-x: hidden;
		transform: translate(-50%, -50%);
	}

	.title {
		align-self: start;

		font-weight: 700;
		font-size: 1.8rem;
		color: var(--black);
	}

	.close {
		position: absolute;
		inset-inline-end: 15px;
		inset-block-start: 15px;

		inline-size: 20px;
		block-size: 20px;

		&:hover,
		&:focus-visible {
			background: transparent;

			&::before,
			&::after {
				background-color: var(--firm);
			}
		}

		&::before {
			content: '';
			position: absolute;
			inset-inline-start: 0;
			inset-block-start: 50%;

			inline-size: 100%;
			block-size: 1px;

			background: var(--grey);

			transform: translateY(-50%) rotate(45deg);
			transition: background-color var(--transition);
		}

		&::after {
			content: '';
			position: absolute;
			inset-inline-start: 0;
			inset-block-start: 50%;

			inline-size: 100%;
			block-size: 1px;

			background: var(--grey);

			transform: translateY(-50%) rotate(-45deg);
			transition: background-color var(--transition);
		}
	}

	@media (width < 768px) {
		.modal {
			padding-inline: 1.5rem;

			inline-size: 30rem;
		}

		.close {
			inset-inline-end: 4px;
			inset-block-start: 4px;
		}
	}
</style>