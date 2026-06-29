import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', {
  state: () => ({
    todos: [
      { id: 1, text: 'Sample todo', done: false },
      { id: 2, text: 'Done item', done: true }
    ],
    nextId: 3
  }),
  actions: {
    add(text) {
      this.todos.push({ id: this.nextId++, text, done: false })
    },
    remove(id) {
      this.todos = this.todos.filter((todo) => todo.id !== id)
    },
    toggle(id) {
      const todo = this.todos.find((item) => item.id === id)
      if (todo) todo.done = !todo.done
    }
  },
  getters: {
    remaining: (state) => state.todos.filter((todo) => !todo.done).length
  }
})
