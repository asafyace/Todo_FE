<script setup>
import { nextTick, ref } from 'vue';

const props = defineProps({ todo: { type: Object, required: true }, change: { type: Function, required: true } });
defineEmits(['remove']);

const editing = ref(false);
const title = ref('');
const field = ref(null);

async function edit() {
  title.value = props.todo.title;
  editing.value = true;
  await nextTick();
  field.value.focus();
}

async function save() {
  const words = title.value.trim();
  if (words && await props.change({ ...props.todo, title: words })) editing.value = false;
}
</script>

<template>
  <li>
    <form v-if="editing" @submit.prevent="save" @keydown.esc="editing = false">
      <input ref="field" v-model="title" aria-label="Task" maxlength="200">
      <button type="submit">Save</button>
    </form>
    <template v-else>
      <label :class="{ done: todo.completed }">
        <input
          type="checkbox" :checked="todo.completed"
          @click.prevent="change({ ...todo, completed: !todo.completed })"
        >
        {{ todo.title }}
      </label>
      <button type="button" :aria-label="`Edit ${todo.title}`" @click="edit">Edit</button>
      <button type="button" :aria-label="`Delete ${todo.title}`" @click="$emit('remove')">Delete</button>
    </template>
  </li>
</template>
