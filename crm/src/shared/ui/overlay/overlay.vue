<template>
	<div :class='$style.overlay'></div>
</template>

<style module>
	.overlay {
		position: fixed;
		inset: 0;
		z-index: var(--overlay-z-index);

		background: rgba(0, 0, 0, 0.5);
	}
</style>