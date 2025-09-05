<script setup lang='ts'>
  import { computed, useCssModule } from 'vue'
  import type { Properties } from './types'

  const { minimized, required } = defineProps<Properties>()

  const labelClasses = computed(() => [
    minimized && useCssModule().minimized,
    required && useCssModule().required
  ]) 
</script>

<template>
  <label :class='$style.label'>
    <slot />

    <span :class='labelClasses'>
      <slot name="label">Пометка</slot>
    </span>
  </label>
</template>

<style module>
  .label {
    position: relative;

    width: 100%;

    & span {
      position: absolute;
      inset-inline-start: 0;
      inset-block-start: 0;

      font-weight: 400;
      font-size: 14px;
      color: var(--txt-grey);

      pointer-events: none;
      transition: transform var(--transition);
    }
  }

  .minimized {
    transform: translate(-15%, -100%) scale(0.7);
  }

  .required::after {
    content: "*";
    position: absolute;
    inset-inline-end: -0.8rem;
    inset-block-start: 0;

    color: var(--firm)
  }
</style>