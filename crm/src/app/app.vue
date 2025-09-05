<script setup lang="ts">
	import { MainPage } from '@pages/main'
</script>

<template>
	<MainPage />
</template>

<style>
	:root {
		--green: #34c759;
		--orange: #e6b127;
		--red: #f06a4d;
		--firm: #9873ff;
		--grey: #c8c5d1;
		--txt-grey: #b0b0b0;
		--black: #333;

		--layout-width: 984px;

		--modal-z-index: 2;
		--overlay-z-index: 1;
		--label-z-index: -1;
		--background-color-z-index: -1;

		--transition: .2s ease-in-out;
	}

	html {
		font-size: 10px;
	}

	body {
		font-family: "Open Sans", sans-serif;

		background-color: #f5f5f5;
	}

	ul {
		margin: 0;

		list-style: none;
	}

	#app {
		display: flex;
		flex-direction: column;
		gap: 4rem;
	}

	.container {
		padding-inline: calc((100vw - var(--layout-width)) / 2);
	}

	@media (width < 1024px) {
		:root {
			--layout-width: 728px;
		}
	}

	@media (width < 768px) {
		#app {
			gap: 3rem;
		}

		.container {
			padding-inline: 1rem;
		}
	}
</style>