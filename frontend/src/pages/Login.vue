<template>
  <div class="col-md-6 offset-md-3">
    <h3>Login</h3>
    <form @submit.prevent="login">
      <div class="mb-3">
        <label>Email</label>
        <input v-model="email" type="email" class="form-control" required />
      </div>
      <div class="mb-3">
        <label>Password</label>
        <input v-model="password" class="form-control" required />
      </div>
      <button class="btn btn-primary w-100">Login</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import axios from "axios";

const email = ref<string>("");
const password = ref<string>("");

async function login() {
  await axios.post("http://localhost:4000/api/auth/login", {
    email: email.value,
    password: password.value,
  });
  alert("Logged in!");
}
</script>
