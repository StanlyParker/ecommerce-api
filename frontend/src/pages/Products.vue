<template>
  <div>
    <h2>Products</h2>
    <div class="row g-4">
      <div v-for="p in products" :key="p.id" class="cool-md-4">
        <ProductCard :product="p" @add-to-cart="addToCart" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import axios from "axios";
import ProductCard from "../components/ProductCard.vue";
import { useCartStore } from "../store/cart";

interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  quantity: number;
}

const products = ref<Product[]>([]);
const cart = useCartStore();

function addToCart(product: Product) {
  cart.add(product);
}

onMounted(async () => {
  const res = await axios.get("http://locahost:4000/api/products");
  products.value = res.data;
});
</script>
