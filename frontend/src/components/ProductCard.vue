<template>
  <div class="card shadow-sm">
    <img :src="product.image" class="card-img-top" :alt="product.name" />
    <div class="card-body">
      <h5 class="card-title">{{ product.name }}</h5>
      <p class="card-text">{{ product.description }}</p>
      <p class="card-text fw-bold">{{product.price }}</p>
      <button></button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}
defineProps<{
  product: Product;
}>();
</script>
