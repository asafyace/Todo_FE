<script setup>
import { onMounted, ref } from 'vue';
import * as api from './api.js';
import AddTodo from './components/AddTodo.vue';
import Todos from './components/Todos.vue';

const todos = ref([]);
const problem = ref('');

// The list changes only after the API said yes, so the page never shows something that isn't saved.
async function run(action, whenItFails) {
  try {
    problem.value = '';
    await action();
    return true;
  } catch {
    problem.value = whenItFails;
    return false;
  }
}

const load = () => run(async () => { todos.value = await api.list(); }, 'The list can’t be loaded. Is the API running?');

const add = (title) => run(async () => { todos.value.push(await api.add(title)); }, 'That wasn’t saved. Try again.');

const change = (todo) => run(async () => {
  await api.change(todo);
  todos.value = todos.value.map((t) => (t.id === todo.id ? todo : t));
}, 'The change wasn’t saved. Try again.');

const remove = (id) => run(async () => {
  await api.remove(id);
  todos.value = todos.value.filter((t) => t.id !== id);
}, 'It wasn’t deleted. Try again.');

onMounted(load);
</script>

<template>
  <main>
    <h1>My to do list</h1>
    <AddTodo :add="add" />
    <p v-if="problem" role="alert">{{ problem }}</p>
    <Todos :todos="todos" :change="change" @remove="remove" />
  </main>
</template>
