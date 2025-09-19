<template>
  <div>
    <h3>Your Cart</h3>
    <ul class="list-group">
      <li
        v-for="item in items"
        :key="item.id"
        class="list-group-item d-flex justify-content-between align-items-center"
      >
        {{ item.name }} (x{{ item.quantity }})
        <span class="badge bg-primary"
          >${{ (item.price * item.quantity).toFixed(2) }}</span
        >
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from "../store/cart";

const store = useCartStore();
const items = store.items;
</script>
