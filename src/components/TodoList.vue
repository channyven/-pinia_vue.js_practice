<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '../stores/todoStore.ts'
const todoStore = useTodoStore()
const text = ref('')
</script>

<template>
  <div>
    <h2>Todos</h2>
    <form @submit.prevent="todoStore.add(text); text = '' ">
      <input v-model="text" placeholder="Todo text" />
      <button type="submit">Add</button>
    </form>
    <ul>
      <li
        v-for="todo in todoStore.todos"
        :key="todo.id"
        @click="todoStore.toggle(todo.id)"
        :style="{ cursor: 'pointer', opacity: todo.done ? 0.5 : 1 }"
      >
        {{ todo.text }} - {{ todo.done ? 'done' : 'todo' }}
      </li>
    </ul>
    <p>Remaining: {{ todoStore.remaining }}</p>
  </div>
</template>

<style scoped>
div {
  margin-top: 16px;
}
</style>
