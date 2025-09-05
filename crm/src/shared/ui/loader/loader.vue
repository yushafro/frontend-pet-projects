<template>
	<span :class='$style.loader'></span>
</template>

<style module>
	.loader {
		display: inline-block;
		inline-size: 40px;
		block-size: 40px;

		border: 4px solid var(--firm);
		border-block-end-color: transparent;
		border-radius: 50%;

		animation: rotation 1s linear infinite;
	}

	@keyframes rotation {
		0% {
			transform: rotate(0deg);
		}

		100% {
			transform: rotate(360deg);
		}
	}
</style>