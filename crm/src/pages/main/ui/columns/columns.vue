<script setup lang='ts'>
	import { Button } from '@shared/ui/button'
	import { reactive, useCssModule } from 'vue'
	import type { HeadReference } from './types'

	const heads: HeadReference[] = reactive([{
		id: 'id',
		head: 'ID'
	},
	{
		id: 'fullname',
		head: 'Фамилия Имя Отчество'
	},
	{
		id: 'date',
		head: 'Дата и время создания'
	},
	{
		id: 'last-date',
		head: 'Последние изменения'
	},
	{
		head: 'Контакты'
	},
	{
		head: 'Действия'
	}])

	function headClasses(id?: string) {
		return [
			useCssModule().column,
			id && useCssModule()[id]
		]
	}
</script>

<template>
	<thead>
		<tr>
			<th v-for='{ id, head } of heads' scope='col'>
				<Button v-if='id' :class='headClasses(id)' theme='simple'>{{ head }}</Button>
				<span v-else :class='headClasses(id)'>{{ head }}</span>

				<span v-if="id === 'fullname'">А-Я</span>
			</th>
		</tr>
	</thead>
</template>

<style module>
	.column {
		display: inline-flex;
		text-align: start;

		font-weight: 400;
		font-size: 12px;
		color: var(--txt-grey);
	}

	.id,
	.fullname,
	.date,
	.last-date {
		padding-inline-end: 1.2rem;

		background: url(/arrow-bottom.svg) no-repeat right bottom / 1.2rem 1.2rem;

		transition: color var(--transition);
		cursor: pointer;

		&:hover {
			color: var(--firm);
		}
	}

	.id {
		background-image: url(/arrow-top.svg);
	}

	.fullname {
		inline-size: max-content;

		&+span {
			font-weight: 600;
			font-size: 1rem;
			color: var(--firm);

			opacity: 0.7;
		}
	}

	@media (width < 1024px) {
		.date {
			background-position: 55% bottom;
		}

		.last-date {
			background-position: 65% bottom;
		}

		.alphabet-sort {
			display: none;
		}
	}
</style>

<style scoped>
	th {
		padding-inline-start: 2rem;
		padding-block-end: 0.8rem;

		text-align: start;
		vertical-align: bottom;
	}

	@media (width < 1024px) {
		th {
			padding-inline-start: 1rem;
		}
	}
</style>