<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
</script>

<template>
  <div>
    <h2>Counter</h2>
    <button type="button" @click="count--">-</button>
    <span>{{ count }}</span>
    <button type="button" @click="count++">+</button>
  </div>
</template>

<style scoped>
div {
  display: flex;
  align-items: center;
  gap: 8px;
}
button {
  width: 28px;
  height: 28px;
}
span {
  min-width: 24px;
  text-align: center;
}
</style>
