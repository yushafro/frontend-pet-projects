<script setup lang='ts'>
	import { Button } from '@shared/ui/button'
</script>

<template>
	<Button :class='$style.add' theme='simple'>Добавить контакт</Button>
</template>

<style module>
	.add {
		padding-inline-start: 1.8rem;

		background-image: url(/add.svg);
	}
</style>
