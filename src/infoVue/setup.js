// 1️⃣ Что такое <script setup>

// <script setup> — это синтаксис для Composition API, который позволяет писать компоненты коротко, без лишнего boilerplate.

// Он делает несколько вещей автоматически:

// Автоматический импорт реактивных переменных
// Не нужно явно возвращать их из setup().

// Компактный синтаксис
// Убирается обёртка setup() { ... return {...} }.

// Пример: обычный Composition API
// <script>
// import { ref } from 'vue'

// export default {
//   setup() {
//     const count = ref(0)

//     const increment = () => {
//       count.value++
//     }

//     return { count, increment }
//   }
// }
// </script>

// <template>
//   <button @click="increment">{{ count }}</button>
// </template>


// Пример: <script setup> (то же самое, но проще)
// <script setup>
// import { ref } from 'vue'

// const count = ref(0)
// const increment = () => count.value++
// </script>

// <template>
//   <button @click="increment">{{ count }}</button>
// </template>
