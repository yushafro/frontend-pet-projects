<script setup lang="ts">
	import { Logo } from '@shared/ui/logo'

	import Search from './search.vue'
</script>

<template>
	<header class='container' :class='$style.header'>
		<Logo :class='$style.logo' />
		<Search :class='$style.search' />
	</header>
</template>

<style module>
	.header {
		display: flex;
		align-items: center;
		gap: 5rem;
		padding-block: 2rem;

		background-color: #fff;
		box-shadow: 0 3px 6px 0 rgba(176, 190, 197, 0.32), 0 9px 27px 0 rgba(176, 190, 197, 0.32);
	}

	@media (width < 768px) {
		.header {
			justify-content: center;
			padding-block: 0.8rem;
		}

		.search {
			display: none;
		}

		.logo {
			inline-size: 24px;
			block-size: 24px;
		}
	}
</style>