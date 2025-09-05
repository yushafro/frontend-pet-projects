<script setup lang="ts">
	import Client from './client.vue'

</script>

<template>
	<tbody :class='$style.clients'>
		<Client />
		<Client />
		<Client />
		<Client />
		<Client />
		<Client />
		<Client />
		<Client />
	</tbody>
</template>

<style module>
	.clients {
		background-color: #fff;
	}
</style>