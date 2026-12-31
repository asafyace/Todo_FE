<script setup>
import { ref } from 'vue';

const props = defineProps({ add: { type: Function, required: true } });
const title = ref('');

async function submit() {
  const words = title.value.trim();
  if (words && await props.add(words)) title.value = '';
}
</script>

<template>
  <form @submit.prevent="submit">
    <input v-model="title" aria-label="New task" placeholder="What needs to be done?" maxlength="200">
    <button type="submit">Add</button>
  </form>
</template>
