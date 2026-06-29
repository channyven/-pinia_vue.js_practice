<script setup ts>
import Counter from './components/Counter.vue'
import UserProfile from './components/UserProfile.vue'
import TodoList from './components/TodoList.vue'
import ShoppingCart from './components/ShoppingCart.vue'
import ThemeToggle from './components/ThemeToggle.vue'
</script>

<template>
  <div style="padding: 20px; font-family: sans-serif;">
    <h1>🍍 Pinia Lab Exercises Loaded</h1>
    <div style="display: flex; flex-direction: column; gap: 20px;">
      <Counter />
      <UserProfile />
      <TodoList />
      <ShoppingCart />
      <ThemeToggle />
    </div>
  </div>
</template>