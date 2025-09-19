import { createRouter, createWebHistory } from "vue-router";
import Home from "../pages/Home.vue";
import Products from "../pages/Products.vue";
import CartPage from "../pages/CartPage.vue";
import Login from "../pages/Login.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/products", component: Products },
  { path: "/cart", component: CartPage },
  { path: "/login", component: Login },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
