<script setup lang="ts">
import { ref } from 'vue'
import { useUserStore } from '../stores/userStore'

const userStore = useUserStore()

const inputName = ref(userStore.name)
const inputAge = ref(userStore.age)
const inputEmail = ref(userStore.email)

const saveProfile = () => {
    userStore.updateName(inputName.value)
    userStore.updateAge(inputAge.value)
    userStore.updateEmail(inputEmail.value)
}
</script>

<template>
    <div class="card">
        <h2>👤 Exercise 2: User Store</h2>
        <div class="profile-display">
            <p><strong>Name:</strong> {{ userStore.name }}</p>
            <p><strong>Age:</strong> {{ userStore.age }}</p>
            <p><strong>Email:</strong> {{ userStore.email }}</p>
        </div>
        <hr />
        <form @submit.prevent="saveProfile" class="form">
            <label>Update Name: <input v-model="inputName" type="text" /></label>
            <label>Update Age: <input v-model="inputAge" type="number" /></label>
            <label>Update Email: <input v-model="inputEmail" type="email" /></label>
            <button type="submit">Update Info</button>
        </form>
    </div>
</template>