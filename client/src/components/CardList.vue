<script setup>
import Card from './Card.vue'
import SkeletonCard from './SkeletonCard.vue'

defineProps({
  items: Array,
  isLoading: Boolean,
  hideActions: Boolean,
})

const emit = defineEmits(['addToFavorite', 'addToCart'])
</script>

<template>
  <div v-if="isLoading" class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
    <SkeletonCard v-for="n in 8" :key="n" />
  </div>

  <div v-else class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
    <Card
      v-for="item in items"
      :key="item._id"
      :id="item._id"
      :title="item.title"
      :imageUrl="item.imageUrl"
      :price="item.price"
      :isFavorite="item.isFavorite"
      :isAdded="item.isAdded"
      :hideActions="hideActions"
      :onClickFavorite="() => emit('addToFavorite', item)"
      :onClickAdd="() => emit('addToCart', item)"
    />
  </div>
</template>