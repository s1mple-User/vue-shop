// provide / inject — это механизм Vue для передачи данных вниз по дереву компонентов,

// <!-- Родитель -->
// <script setup>
// import { provide, ref } from 'vue'
// const theme = ref('dark')
// provide('theme', theme)
// </script>


// <!-- Потомок -->
// <script setup>
// import { inject } from 'vue'
// const theme = inject('theme')
// </script>

// Vitest — это современный, быстрый тестовый раннер для JavaScript/TypeScript, созданный как аналог Jest,