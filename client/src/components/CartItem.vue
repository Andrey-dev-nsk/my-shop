<script setup>
defineProps({
  id: String,
  title: String,
  imageUrl: String,
  price: Number,
})

const emit = defineEmits(['onClickRemove'])
</script>

<template>
  <div class="flex items-center gap-4 rounded-xl border border-slate-200 p-4">
    <img class="h-16 w-16 object-contain" :src="imageUrl" :alt="title" />

    <div class="flex flex-1 flex-col">
      <p class="text-sm">{{ title }}</p>

      <div class="mt-2 flex items-center justify-between">
        <b class="text-sm">{{ price }} руб.</b>
        <img
          @click="emit('onClickRemove')"
          class="cursor-pointer opacity-40 transition hover:opacity-100"
          src="/close.svg"
          alt="Remove"
        />
      </div>
    </div>
  </div>
</template>
