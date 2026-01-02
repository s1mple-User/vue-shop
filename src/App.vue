<script setup lang="ts">
import Drawer from './components/Drawer.vue'
import Header from './components/Header.vue';
</script>

<template>
    <Header />
    <div class="container pl-72 mt-10">
      <router-view />
    </div>
    
</template>
