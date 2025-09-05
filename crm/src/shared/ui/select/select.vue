<template>
	<select :class='$style.select'>
		<slot />
	</select>
</template>

<style module>
	.select {
		padding-block: 1rem;
		padding-inline-start: 1.2rem;
		padding-inline-end: 2.4rem;

		font-weight: 400;
		font-size: 12px;
		color: var(--black);

		background: #e7e5eb url(/select-arrow.svg) no-repeat calc(100% - 8px) center / 12px 12px;

		border: 1px solid var(--grey);
		outline: none;

		appearance: none;
		transition: border-color var(--transition);

		&:focus-visible {
			border-color: var(--firm);
		}
	}
</style>