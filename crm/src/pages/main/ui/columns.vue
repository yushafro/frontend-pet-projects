<template>
	<thead>
		<tr>
			<th scope='col'>
				<span :class='[$style.column, $style.id]'>ID</span>
			</th>
			<th scope='col'>
				<span :class='[$style.column, $style.fullname]'>
					Фамилия Имя Отчество
				</span>
				<span :class='$style[`alphabet-sort`]'>А-Я</span>
			</th>
			<th scope='col'>
				<span :class='[$style.column, $style.date]'>Дата и время создания</span>
			</th>
			<th scope='col'>
				<span :class='[$style.column, $style[`last-date`]]'>
					Последние изменения
				</span>
			</th>
			<th scope='col'><span :class='$style.column'>Контакты</span></th>
			<th scope='col'><span :class='$style.column'>Действия</span></th>
		</tr>
	</thead>
</template>

<style module>
	.column {
		display: inline-block;
	}

	.id,
	.fullname,
	.date,
	.last-date {
		padding-inline-end: 1.2rem;

		background: url(/arrow-bottom.svg) no-repeat right bottom / 1.2rem 1.2rem;

		transition: var(--color-transition);
		cursor: pointer;

		&:hover {
			color: var(--firm);
		}
	}

	.id {
		background-image: url(/arrow-top.svg);
	}

	.date {
		background-position: 40% bottom;
	}

	.last-date {
		background-position: 50% bottom;
	}

	.alphabet-sort {
		font-weight: 600;
		font-size: 1rem;
		color: var(--firm);

		opacity: 0.7;
	}

	@media (width < 1024px) {
		.fullname {
			background-position: 50% bottom;
		}

		.date {
			background-position: 56% bottom;
		}

		.last-date {
			background-position: 68% bottom;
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