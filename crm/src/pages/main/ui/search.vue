<script setup lang='ts'>
	import { Input } from '@shared/ui/input'
</script>

<template>
	<Input :class='$style.search' type='search' placeholder='Введите запрос' autofocus />
</template>

<style module>
	.search {
		inline-size: 100%;
		max-inline-size: 580px;
		block-size: 4.4rem;
	}
</style>