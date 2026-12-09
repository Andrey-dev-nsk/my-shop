<script setup>
defineProps({
  id: String,
  title: String,
  imageUrl: String,
  price: Number,
  isFavorite: Boolean,
  isAdded: Boolean,
  hideActions: Boolean,
  onClickAdd: Function,
  onClickFavorite: Function,
})
</script>

<template>
  <div
    class="relative cursor-pointer rounded-3xl border border-slate-200 bg-white p-8 transition hover:-translate-y-2 hover:shadow-xl"
  >
    <img
      v-if="!hideActions"
      :src="!isFavorite ? '/like-1.svg' : '/like-2.svg'"
      alt="Like"
      class="absolute top-8 left-8 transition hover:scale-110"
      @click="onClickFavorite"
    />

    <img :src="imageUrl" alt="Sneakers" class="mx-auto h-40 object-contain" />

    <p class="mt-3 min-h-[48px] text-sm font-medium">{{ title }}</p>

    <div class="mt-5 flex items-center justify-between">
      <div class="flex flex-col">
        <span class="text-xs uppercase text-slate-400">Цена:</span>
        <b class="text-sm">{{ price }} руб.</b>
      </div>

      <img
        v-if="!hideActions"
        @click="onClickAdd"
        :src="!isAdded ? '/plus.svg' : '/checked.svg'"
        alt="Plus"
        class="transition hover:scale-110"
      />
    </div>
  </div>
</template>
