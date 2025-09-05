<script setup lang='ts'>
	import { Input } from '@shared/ui/input'
	import { Option, type OptionReference } from '@shared/ui/option'
	import { Select } from '@shared/ui/select'
	import { reactive } from 'vue'
	import RemoveContact from './remove-contact.vue'

	const options: OptionReference[] = reactive([{
		value: 'phone',
		option: 'Телефон'
	},
	{
		value: 'email',
		option: 'Email'
	},
	{
		value: 'facebook',
		option: 'Facebook'
	},
	{
		value: 'vk',
		option: 'VK'
	},
	{
		value: 'other',
		option: 'Другое'
	}])
</script>

<template>
	<Select name="contact">
		<Option v-for='{ value, option } of options' :key='value' :value>
			{{ option }}
		</Option>
	</Select>
	<Input :class='$style.input' placeholder='Телефон' />
	<RemoveContact />
</template>

<style module>
	.input {
		border-block: var(--border);
		border-inline: none;
	}
</style>