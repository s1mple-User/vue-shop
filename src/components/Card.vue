<script setup>
import { useCounterStore } from '../store/counter';

const props = defineProps({
  dataItem: {
    type: Object,
    required: true
  }
});


const counterStore = useCounterStore();

const isAdded = () => {
  return counterStore.bag.some((item) => item.id === props.dataItem.id);
};
</script>

<template>
  <div
    class="relative flex flex-col border border-slate-100 rounded-xl p-8 cursor-pointer transition hover:shadow-xl hover:-translate-y-2"
  >
    <div @click="counterStore.toggleLike(props.dataItem.id)" class="absolute top-8 left-8">
      <img 
        :src="props.dataItem.isLiked ? '/like-2.svg' : '/like-1.svg'" 
        alt="Favorite" 
      />
    </div>

    <img 
      :src="props.dataItem.img" 
      class="w-full" 
      alt="Sneaker" 
    />
    
    <p class="mt-2">{{ props.dataItem.title }}</p>

    <div class="flex justify-between mt-5">
      <div class="flex flex-col gap-2">
        <span class="text-slate-200 uppercase text-[10px] font-bold">Цена:</span>
        <span class="font-bold">{{ props.dataItem.price }} руб.</span>
      </div>

      <img 
        @click="isAdded() ? counterStore.removeFromBag(props.dataItem.id) : counterStore.addToBag(props.dataItem)"
        :src="isAdded() ? '/checked.svg' : '/plus.svg'" 
        alt="Plus" 
      />
    </div>
  </div>
</template>