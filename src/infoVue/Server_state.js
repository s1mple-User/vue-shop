// Server state — это данные, которые хранятся на сервере и приходят в 
// приложение через API (HTTP, GraphQL, WebSocket). В отличие от локального состояния

// import { useQuery } from '@tanstack/vue-query'
// const { data, isLoading } = useQuery(['todos'], () =>
//   fetch('/api/todos').then(r => r.json())
// )

// TanStack Query (Vue Query) — это библиотека для управления server state 
// в Vue. Она берёт на себя загрузку данных, кеширование, рефетчинг, инвалидацию, 
// обновление в фоне и обработку ошибок. Позволяет писать минимальный код для работы с API, 
// делает интерфейс более реактивным и всегда актуальным

// import { useQuery } from '@tanstack/vue-query'

// const { data, isLoading, refetch } = useQuery(['todos'], () =>
//   fetch('/api/todos').then(r => r.json())
// )

// Async components — это механизм Vue, позволяющий загружать компонент лениво
//  (по требованию), разделяя код и уменьшая размер первоначального бандла

//  import { defineAsyncComponent } from 'vue'

// const AsyncModal = defineAsyncComponent(() =>
//   import('./Modal.vue')
// )

// <AsyncModal v-if="open" />

// Teleport — это механизм Vue, позволяющий рендерить часть компонента
//  в любое место DOM, вне его родительской иерархии. Полезен для модалок, всплывающих меню

//  <template>
//   <Teleport to="body">
//     <div class="modal">Модальное окно</div>
//   </Teleport>
// </template>

// Server-Side Rendering
// Клиент → Запрос
// Сервер → Генерирует HTML через Vue → Отдаёт страницу
// Браузер → Показывает HTML → Загружает JS → Гидратирует

