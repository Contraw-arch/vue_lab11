<template>
  <div class="page">
    <h1>Страница 1 — Options API</h1>
    <p>{{ message }}</p>
    <button @click="changeMessage">Нажми меня</button>
    <p>Счётчик: {{ counter }}</p>
    <button @click="increment">+1</button>
    <button @click="decrement">-1</button>
  </div>
</template>

<script>
export default {
  data() {
    return {
      message: 'Привет из Options API!',
      counter: 0
    }
  },
  methods: {
    changeMessage() {
      if (this.message != 'Сообщение изменено!') {
        this.message = 'Сообщение изменено!'
      }
      else {
        this.message = 'Привет из Options API'
      }
    },
    increment() {
      this.counter++
    },
    decrement() {
      this.counter--
    }
  }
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