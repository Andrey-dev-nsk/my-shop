<script setup>
defineProps({
  totalPrice: Number,
  activePage: String,
})

const emit = defineEmits(['openDrawer', 'changePage'])
</script>

<template>
  <header class="flex flex-wrap items-center justify-between gap-4 border-b border-lime-500 px-10 py-8">
    <div @click="emit('changePage', 'home')" class="flex cursor-pointer items-center gap-5">
      <img src="/logo.png" alt="Logo" class="w-16" />
      <div>
        <h1 class="text-xl font-bold uppercase">Vue Sneakers</h1>
        <p class="font-medium text-slate-500">Магазин лучших кроссовок</p>
      </div>
    </div>

    <nav>
      <ul class="flex items-center gap-8">
        <li
          @click="emit('openDrawer')"
          class="flex cursor-pointer items-center gap-3 text-gray-600 transition hover:text-black"
        >
          <img src="/cart.svg" alt="Cart" />
          <b>{{ totalPrice }} руб.</b>
        </li>

        <li
          @click="emit('changePage', activePage === 'favorites' ? 'home' : 'favorites')"
          :class="activePage === 'favorites' ? 'font-bold text-black' : 'text-lime-700'"
          class="flex cursor-pointer items-center gap-3 transition hover:text-lime-500"
        >
          <img src="/heart.svg" alt="heart" />
          <span>Закладки</span>
        </li>

        <li
          @click="emit('changePage', activePage === 'orders' ? 'home' : 'orders')"
          :class="activePage === 'orders' ? 'font-bold text-black' : 'text-lime-700'"
          class="flex cursor-pointer items-center gap-3 transition hover:text-lime-500"
        >
          <img src="/profile.svg" alt="Profile" />
          <span>Заказы</span>
        </li>
      </ul>
    </nav>
  </header>
</template>
