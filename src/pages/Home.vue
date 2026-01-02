<script setup>
import Card from '../components/Card.vue';
import { useCounterStore } from '../store/counter';

const counterStore = useCounterStore();
</script>

<template>
  <div data-aos="flip-up" class="bg-white w-[900px] rounded-xl shadow-xl shadow-grey-200">
    <div class="p-10">
      <div class="flex justify-between items-center mb-10">
        <h1 class="text-3xl font-bold">Все кроссовки</h1>
        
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

      <div class="grid grid-cols-3 gap-10">
        <Card
          v-for="item in counterStore.displayedSneakers" 
          :key="item.id"
          :dataItem="item"
          @on-click-like="() => counterStore.toggleLike(item.id)"
          @on-click-add="() => counterStore.addToBag(item)"
        />
      </div>
    </div>
  </div>
</template>