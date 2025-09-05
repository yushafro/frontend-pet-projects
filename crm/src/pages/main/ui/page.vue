<script setup lang='ts'>
	import AddClient from './add-client.vue'
	import Header from './header.vue'

	import ClientTable from './table.vue'
</script>

<template>
	<Header />
	<main class='container' :class='$style.main'>
		<div :class='$style[`table-wrapper`]'>
			<ClientTable />
		</div>
		<AddClient :class='$style.button' />
	</main>
</template>

<style module>
	.table-wrapper {
		block-size: 50dvh;
		overflow-y: scroll;
		margin-block-end: 4rem;

		outline: 1px solid transparent;

		transition: outline-color var(--transition);

		&:focus-visible {
			outline-color: var(--firm);
		}
	}

	.button {
		margin-inline: auto;
	}

	@media (width < 768px) {
		.table-wrapper {
			overflow: scroll;
		}
	}
</style>