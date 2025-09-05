<script setup lang='ts'>
	import AddContact from './add-contact.vue'
	import Contact from './contact.vue'
</script>

<template>
	<div :class='$style.contacts'>
		<ul :class='$style.list'>
			<li v-for='_ of 10' :class='$style.contact'>
				<Contact />
			</li>
		</ul>
		<AddContact />
	</div>
</template>

<style module>
	.contacts {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 2.5rem;
		padding-block: 2.5rem;
		margin-block-end: 2.5rem;

		inline-size: 100%;

		&::before {
			content: '';
			position: absolute;
			z-index: var(--background-color-z-index);
			inset-block: 0;
			inset-inline-start: -50%;

			inline-size: 200%;

			background: rgb(from var(--grey) r g b / 0.3);
		}
	}

	.list {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;

		inline-size: 100%;
		block-size: 15dvh;

		overflow: hidden scroll;
	}

	.contact {
		--border: 1px solid var(--grey);

		display: grid;
		grid-template-columns: max-content 1fr 27px;
		grid-template-rows: 37px;

		background: #e7e5eb;
	}

</style>