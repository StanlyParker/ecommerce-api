<template>
  <nav class="navbar-expand-lg navbar-dark bg-dark">
    <div class="container-fluid">
      <router-link class="navbar-brand" to="/">E-Shop</router-link>
    </div>
    <div>
      <router-link class="nav-link d-inline-block" to="/products"
        >Products</router-link
      >
      <router-link class="nav-link d-inline-block" to="/cart">Cart</router-link>
      <router-link class="nav-link d-inline-block" to="/login"
        >Login</router-link
      >
    </div>
  </nav>
</template>
