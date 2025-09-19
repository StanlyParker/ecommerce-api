<template>
  <div>
    <Navbar />
    <div class="container mt-4">
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts">
import Navbar from "./components/Navbar.vue";
</script>

<style>
body {
  background-color: #f8f9fa;
}
</style>
