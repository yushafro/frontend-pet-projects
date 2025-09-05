<script setup lang="ts">
	import Clients from './clients.vue'

	import Columns from './columns/columns.vue'
</script>

<template>
	<table :class="$style.table"> <!-- //NOSONAR -->
		<caption :class="$style.title">
			Клиенты
		</caption>
		<Columns :class="$style.columns" />
		<Clients />
	</table>
</template>

<style module>
	.table {
		inline-size: 100%;
		min-inline-size: 728px;

		font-weight: 400;
		font-size: 1.2rem;
		color: var(--txt-grey);

		border-collapse: collapse;
		border-spacing: 0;

		outline: none;
		border: none;
	}

	.title {
		margin-block-end: 1rem;

		text-align: start;
		font-weight: 700;
		font-size: 2.4rem;
		color: var(--black);
	}

	.columns {
		position: sticky;
		inset-block-start: 0;

		background-color: #f5f5f5;
	}
</style>
