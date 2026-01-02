<script setup lang="js">
import { useCounterStore } from '../store/counter';

const counterStore = useCounterStore();
console.log(counterStore.bag);

</script>

<template>
  <div class="flex justify-center py-10">
    <div class="bg-white w-[600px] rounded-xl shadow-xl p-10">
      <h2 class="text-3xl font-bold mb-8 flex items-center gap-3">
        <img src="/cart.svg" alt="Cart" v-if="counterStore.bag.length > 0" />
        Корзина 
        <span class="text-gray-400 text-xl">({{ counterStore.bag.length }})</span>
      </h2>

      <div v-if="counterStore.bag.length === 0" class="flex flex-col items-center justify-center py-20 text-center">
        <img src="/package-icon.png" alt="Empty" class="w-32 mb-4 opacity-50" />
        <h3 class="text-2xl font-bold">Корзина пуста</h3>
        <p class="text-gray-400 mt-2">Добавьте хотя бы одну пару кроссовок, чтобы сделать заказ.</p>
      </div>

      <div v-else>
        <div class="flex flex-col gap-5 mb-10">
          <div 
            v-for="item in counterStore.bag" 
            :key="item.id"
            class="flex items-center gap-5 border border-slate-100 p-5 rounded-2xl"
          >
            <img :src="item.img" class="w-20 h-20 object-contain" :alt="item.title" />
            
            <div class="flex flex-col flex-1">
              <p class="font-medium text-slate-800">{{ item.title }}</p>
              <b class="text-lg">{{ item.price }} руб.</b>
            </div>

            <button 
              @click="counterStore.removeFromBag(item.id)"
              class="hover:rotate-90 transition-all duration-300 opacity-30 hover:opacity-100"
            >
              <img src="/close.svg" alt="Remove" class="w-8 h-8" />
            </button>
          </div>
        </div>

        <div class="space-y-4">
          <div class="flex justify-between items-end gap-2">
            <span class="text-lg">Итого:</span>
            <div class="flex-1 border-b border-dashed border-slate-200 mb-1"></div>
            <span class="text-2xl font-bold">{{ counterStore.totalPrice }} руб.</span>
          </div>
          
          <button 
            class="w-full bg-lime-500 text-white py-4 rounded-2xl font-bold text-lg hover:bg-lime-600 transition active:bg-lime-700 mt-4"
          >
            Оформить заказ
          </button>
        </div>
      </div>
    </div>
  </div>
</template>