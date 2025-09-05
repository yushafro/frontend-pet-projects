<script setup lang="ts">
  import { Form } from '@shared/ui/form'
  import { Modal } from '@shared/ui/modal'
  import Contacts from './contacts.vue'
  import Labels from './labels.vue'
</script>

<template>
  <Modal :class="$style.modal">
    <template #title>Новый клиент</template>
    <span :class="$style.id">ID:</span>

    <Form :class="$style.form">
      <Labels />
      <Contacts />

      <template #submit-button>Сохранить</template>
      <template #remove-button>Отмена</template>
    </Form>
  </Modal>
</template>

<style module>
  .modal {
    display: grid;
    grid-template-columns: max-content 1fr;

    column-gap: 1rem;
  }

  .id {
    align-self: flex-end;

    font-weight: 400;
    font-size: 1.2rem;
    color: var(--txt-grey);
  }

  .form {
    grid-column: span 2;
  }

</style>
