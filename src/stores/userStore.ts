import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const name = ref('Alex')
  const age = ref(28)
  const email = ref('alex@example.com')

  function updateName(value) {
    if (value !== undefined) name.value = value
  }

  function updateAge(value) {
    if (value !== undefined) age.value = value
  }

  function updateEmail(value) {
    if (value !== undefined) email.value = value
  }

  return { name, age, email, updateName, updateAge, updateEmail }
})
