// v-show — это директива Vue, которая **управляет видимостью элемента через CSS-свойство *

// <button @click="isOpen = !isOpen">Toggle</button>
// <p v-show="isOpen">Я виден!</p>


// Модификаторы событий (v-on** / @):**

// @click.prevent="onClick"  <!-- отмена дефолтного действия -->
// @click.stop="onClick"     <!-- остановить всплытие -->
// @click.once="save"        <!-- выполнить один раз -->
// @click.self="close"       <!-- сработает только на самом элементе -->

// Модификаторы v-model:
// v-model.trim="name"    <!-- убрать пробелы -->
// v-model.number="age"   <!-- привести к числу -->
// v-model.lazy="value"   <!-- обновлять при blur -->

// v-html используется, чтобы вставлять HTML-код внутрь элемента. Например:
// v-on — это директива Vue для прослушивания событий
//v-model — это директива Vue для двустороннего связывания данных,

//<input v-model="text" />

//Эквивалент:
//<input :value="text" @input="text = $event.target.value" />

// <template>
//   <div v-html="rawHtml"></div>
// </template>

// <script>
// export default {
//   data() {
//     return {
//       rawHtml: "<strong>Привет, мир!</strong>"
//     };
//   }
// }
// </script>

// 2️⃣ v-text
// Если нужно вставить только текст, без интерпретации HTML:
// <div v-text="message"></div>
// Эквивалентно:
// <div>{{ message }}</div>


// v-bind / : для атрибутов
// Можно динамически задавать атрибуты элементов, включая class, style, src и др.:

// <img :src="imageUrl" :alt="imageAlt">
// <div :class="{ active: isActive }"></div>

// Динамическая вставка компонентов
// Vue позволяет динамически выбирать компонент через <component>:
// <component :is="currentComponent"></component>

// v-if / v-show / v-for
// Хотя это не совсем про HTML, они помогают динамически управлять DOM:
// <div v-if="isVisible">Показывать меня только если true</div>
// <div v-for="item in items" :key="item.id">{{ item.name }}</div>

// v-html → вставка HTML (опасно, если данные от пользователя)
// v-text → вставка текста
// v-bind → динамические атрибуты
// <component :is=""> → динамические компоненты
// v-if/v-show/v-for → управление отображением и списками
//<p v-else>Неизвестное состояние</p>

// v-slot позволяет передавать контент из родительского компонента в дочерний компонент через слот.

// Слоты бывают двух типов
// Дочерний компонент

// <template>
//   <div class="card">
//     <slot></slot> <!-- сюда попадет контент от родителя -->
//   </div>
// </template>

// Родительский компонент
// <Card>
//   <p>Привет из родителя!</p>
// </Card>

// Вывод будет:
// <div class="card">
//   <p>Привет из родителя!</p>
// </div>


// Named Slot (именованный слот)
// Дочерний компонент
// <template>
//   <header>
//     <slot name="header"></slot>
//   </header>
//   <main>
//     <slot></slot> <!-- default slot -->
//   </main>
//   <footer>
//     <slot name="footer"></slot>
//   </footer>
// </template>

// Родительский компонент
// <Card>
//   <template v-slot:header>
//     <h1>Заголовок</h1>
//   </template>

//   <p>Основное содержимое</p>

//   <template v-slot:footer>
//     <small>Футер</small>
//   </template>
// </Card>

