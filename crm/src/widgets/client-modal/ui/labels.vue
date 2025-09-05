<script setup lang='ts'>
	import { Input } from '@shared/ui/input'
	import { Label, type LabelReference } from '@shared/ui/label'
	import { reactive, useCssModule } from 'vue'

	const labels = reactive<LabelReference[]>([{
		label: 'Фамилия',
		value: '',
		required: true,
	},
	{
		label: 'Имя',
		value: '',
		required: true
	},
	{
		label: 'Отчество',
		value: '',
		required: false
	}
	])

	function labelClasses(index: number) {
		return [
			useCssModule().label,
			index === labels.length - 1 && useCssModule().latest,
		]
	}
</script>

<template>
	<Label v-for='({ label, required }, index) of labels' :key='label' :minimized='Boolean(labels[index].value)' :required
		:class='labelClasses(index)'>

		<Input v-model.trim='labels[index].value' theme="form" :required />

		<template #label>{{ label }}</template>
	</Label>
</template>

<style module>
	.label {
		margin-block-end: 3rem;
	}

	.latest {
		margin-block-end: 2.5rem;
	}
</style>