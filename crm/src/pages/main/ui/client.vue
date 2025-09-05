<script setup lang='ts'>
	import { Button } from '@shared/ui/button'
</script>

<template>
	<tr>
		<td :class='$style.id'>123455</td>
		<td :class='$style.fullname'>Скворцов Денис Юрьевич</td>
		<td>
			<span :class='$style.date'>21.02.2021</span>
			<span :class='$style.time'>12:41</span>
		</td>
		<td>
			<span :class='$style[`last-date`]'>21.02.2021</span>
			<span :class='$style[`last-time`]'>14:50</span>
		</td>
		<td>
			<div :class='$style.contacts'>
				<img src="/vk.svg" alt="vk">
				<img src="/vk.svg" alt="vk">
				<img src="/vk.svg" alt="vk">
				<img src="/vk.svg" alt="vk">
				<img src="/vk.svg" alt="vk">
				<img src="/vk.svg" alt="vk">
				<img src="/vk.svg" alt="vk">
			</div>
		</td>
		<td :class='$style.actions'>
			<Button :class='$style.edit' theme='simple'>Изменить</Button>
			<Button :class='$style.remove' theme='simple'>Удалить</Button>
		</td>
	</tr>
</template>

<style module>

	.fullname,
	.date,
	.last-date {
		font-size: 1.4rem;
		color: var(--black);
	}

	.date,
	.last-date {
		margin-inline-end: 1rem;
	}

	.contacts {
		display: grid;
		grid-template-columns: repeat(5, 16px);
		gap: 0.8rem;
	}

	.edit,
	.remove {
		padding-inline-start: 1.8rem;
	}

	.edit {
		margin-block-end: 0.6rem;

		background-image: url(/edit.svg);
	}

	.remove {
		background-image: url(/remove.svg);
	}

	@media (width < 1024px) {

		.date,
		.last-date {
			display: block;
			margin: 0;
		}
	}
</style>

<style scoped>
	tr {
		border-block-end: 1px solid var(--grey);
	}

	td {
		padding-block: 1rem;
		padding-inline: 2rem;
	}

	@media (width < 1024px) {
		td {
			padding: 1rem;
		}
	}
</style>