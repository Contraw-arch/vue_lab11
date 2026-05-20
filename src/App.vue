<script setup></script>

<template>
  <h1>Some Vue app</h1>
  <p>
    <strong>Текущий путь:</strong> {{ $route.fullPath }}
  </p>
  <nav>
    <RouterLink to="/">Страница 1</RouterLink>
    <RouterLink to="/composition">Страница 2</RouterLink>
    <RouterLink to="/extra">Страница 3</RouterLink>
  </nav>
  <RouterView />
</template>

<style>
#app {
  font-family:Arial, Helvetica, sans-serif;
  text-align:center;
  margin-top: 20px;
}
nav {
  margin-bottom: 20px;
}
nav a {
  margin: 0 10px;
  color: #42b5b9;
}
nav a.router-link-exact-active {
  font-weight: bold;
}
</style>
