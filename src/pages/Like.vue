<script setup>
import Card from '../components/Card.vue';
import { useCounterStore } from '../store/counter';

const counterStore = useCounterStore();
</script>

<template>
  <div data-aos="flip-up" class="bg-white w-[900px] rounded-xl shadow-xl shadow-grey-200">
    <div class="p-10">
      <div class="flex justify-between items-center mb-10">
        <h1 class="text-3xl font-bold">Избранное</h1>
        
        <div class="flex items-center gap-4">
          <select
            v-model="counterStore.sortBy"
            class="py-2 px-3 border border-gray-200 focus:border-gray-400 rounded-md focus:outline-none"
          >
            <option value="name">По названию</option>
            <option value="price_asc">По цене (дешевые)</option>
            <option value="price_desc">По цене (дорогие)</option>
          </select>
          
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <img src="/search.svg" />
            </div>
            <input 
              v-model="counterStore.searchQuery"
              type="text"
              placeholder="Поиск..."
              class="pl-10 pr-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-gray-400"
            />
          </div>                                  
        </div>
      </div>

      <div v-if="counterStore.sneakersFilterLiked.length === 0" class="flex flex-col items-center py-20 text-center">
        <img src="/emoji-1.png" alt="Empty" class="w-16 h-16 mb-4" />
        <h2 class="text-2xl font-bold text-slate-400">Закладок нет</h2>
        <p class="text-slate-300">Вы ничего не добавляли в избранное</p>
      </div>

      <div class="grid grid-cols-3 gap-10">
        <Card
          v-for="item in counterStore.sneakersFilterLiked" 
          :key="item.id"
          :dataItem="item"
          @on-click-like="() => counterStore.toggleLike(item.id)"
          @on-click-add="() => counterStore.addToBag(item)"
        />
      </div>
    </div>
  </div>
</template>