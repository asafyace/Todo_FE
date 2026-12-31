<script setup>
import Todo from './Todo.vue';

defineProps({ todos: { type: Array, required: true }, change: { type: Function, required: true } });
defineEmits(['remove']);
</script>

<template>
  <ul>
    <Todo v-for="todo in todos" :key="todo.id" :todo="todo" :change="change" @remove="$emit('remove', todo.id)" />
  </ul>
</template>
