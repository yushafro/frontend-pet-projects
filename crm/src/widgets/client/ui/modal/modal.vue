<script setup lang='ts'>
	import { Modal } from '@shared/ui/modal'
</script>

<template>
	<Modal :is-open='true' primary-button-text='Сохранить' secondary-button-text='Отмена ' />
</template>

<style module>
	.id {
		font-weight: 400;
		font-size: 1.2rem;
		color: var(--txt-grey);
	}
</style>