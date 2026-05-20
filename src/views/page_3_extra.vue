<template>
  <div class="page">
    <h1>Страница 3 — Дополнительная</h1>
    <p>Здесь могла быть ваша реклама, но лучше просто список:</p>
    <ul>
      <li v-for="item in items" :key="item">{{ item }}</li>
    </ul>
    <input v-model="newItem" placeholder="Новый пункт" />
    <button @click="addItem">Добавить</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const items = ref(['Vue.js', 'Vue Router', 'Vite'])
const newItem = ref('')

function addItem() {
  if (newItem.value.trim()) {
    items.value.push(newItem.value)
    newItem.value = ''
  }
}
</script>

<style scoped>
.page {
  padding: 20px;
}
li {
  margin: 5px 0;
}
</style>