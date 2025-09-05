<script setup lang='ts'>
	import { Button } from '../button'
	import type { Emits } from './types'

	const emits = defineEmits<Emits>()
</script>

<template>
	<form @submit.prevent="emits('submit')" :class='$style.form'>
		<slot />

		<Button type='submit' theme='secondary' :class='$style.submit'>
			<slot name='submit-button'>Отправить</slot>
		</Button>
		<Button @click="emits('remove')" theme='underline'>
			<slot name='remove-button'>Сбросить</slot>
		</Button>
	</form>
</template>

<style module>
	.form {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.submit {
		margin-block-end: 0.5rem;
	}
</style>