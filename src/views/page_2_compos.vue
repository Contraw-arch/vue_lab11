<template>
  <div class="page">
    <h1>Страница 2 — Composition API</h1>
    <p>{{ message }}</p>
    <button @click="changeMessage">Нажми меня</button>
    <p>Счётчик: {{ counter }}</p>
    <button @click="increment">+1</button>
    <button @click="decrement">-1</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('Привет из Composition API!')
const counter = ref(0)

function changeMessage() {
  if (message.value != 'Сообщение изменено через Composition API!') {
    message.value = 'Сообщение изменено через Composition API!'
  }
  else {
    message.value = 'Привет из Composition API!'
  }
}
function increment() {
  counter.value++
}
function decrement() {
  counter.value--
}
</script>

<style scoped>
.page {
  padding: 20px;
  font-family: Arial, sans-serif;
}
button {
  margin: 5px;
  padding: 8px 12px;
  cursor: pointer;
}
</style>