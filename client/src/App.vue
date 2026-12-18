<script setup>
import { onMounted, provide, reactive, ref, watch, computed } from 'vue'
import axios from 'axios'

import Header from './components/Header.vue'
import Banner from './components/Banner.vue'
import CardList from './components/CardList.vue'
import Drawer from './components/Drawer.vue'

const items = ref([])
const cart = ref([])
const orders = ref([])
const isLoading = ref(true)
const drawerOpen = ref(false)
const activePage = ref('home')

const filters = reactive({
  sortBy: 'title',
  searchValue: '',
})

const totalPrice = computed(() => cart.value.reduce((acc, item) => acc + item.price, 0))
const vatPrice = computed(() => Math.round((totalPrice.value * 5) / 100))

const favoriteItems = computed(() => items.value.filter((item) => item.isFavorite))

// Собираем все купленные кроссовки для красивой витрины «Мои покупки» (Frame 9)
const purchasedItems = computed(() => {
  return orders.value.flatMap((order) => order.items)
})

const closeDrawer = () => {
  drawerOpen.value = false
}

const openDrawer = () => {
  drawerOpen.value = true
}

const addToCart = (item) => {
  cart.value.push(item)
  item.isAdded = true
}

const removeFromCart = (item) => {
  cart.value.splice(cart.value.indexOf(item), 1)
  item.isAdded = false
}

const onClickAddPlus = (item) => {
  if (!item.isAdded) {
    addToCart(item)
  } else {
    removeFromCart(item)
  }
}

const onChangeSelect = (e) => {
  filters.sortBy = e.target.value
}

const onChangeInput = (e) => {
  filters.searchValue = e.target.value
}

const fetchFavorites = async () => {
  try {
    const { data: favorites } = await axios.get('http://localhost:3000/favorites')
    items.value = items.value.map((item) => {
      const favorite = favorites.find((fav) => fav.parentId === item._id)
      if (!favorite) return item
      return {
        ...item,
        isFavorite: true,
        favoriteId: favorite._id,
      }
    })
  } catch (e) {
    console.error(e)
  }
}

const addToFavorite = async (item) => {
  try {
    if (!item.isFavorite) {
      item.isFavorite = true
      const { data } = await axios.post('http://localhost:3000/favorites', {
        parentId: item._id,
      })
      item.favoriteId = data._id
    } else {
      item.isFavorite = false
      await axios.delete(`http://localhost:3000/favorites/${item.favoriteId}`)
      item.favoriteId = null
    }
  } catch (err) {
    console.error(err)
  }
}

const fetchItems = async () => {
  isLoading.value = true
  try {
    const params = { sortBy: filters.sortBy }
    if (filters.searchValue) {
      params.title = filters.searchValue
    }

    const { data } = await axios.get('http://localhost:3000/items', { params })
    items.value = data.map((obj) => ({
      ...obj,
      isFavorite: false,
      favoriteId: null,
      isAdded: cart.value.some((cartItem) => cartItem._id === obj._id),
    }))
    await fetchFavorites()
  } catch (e) {
    console.error(e)
  } finally {
    isLoading.value = false
  }
}

const fetchOrders = async () => {
  isLoading.value = true
  try {
    const { data } = await axios.get('http://localhost:3000/orders')
    orders.value = data
  } catch (e) {
    console.error(e)
  } finally {
    isLoading.value = false
  }
}

const handleChangePage = async (page) => {
  activePage.value = page
  if (page === 'orders') {
    await fetchOrders()
  }
}

onMounted(async () => {
  const localCart = localStorage.getItem('sneakers_cart')
  cart.value = localCart ? JSON.parse(localCart) : []
  await fetchItems()
})

watch(filters, fetchItems)

watch(
  cart,
  () => {
    items.value = items.value.map((item) => ({
      ...item,
      isAdded: cart.value.some((cartItem) => cartItem._id === item._id),
    }))
    localStorage.setItem('sneakers_cart', JSON.stringify(cart.value))
  },
  { deep: true }
)

provide('cart', {
  cart,
  closeDrawer,
  openDrawer,
  addToCart,
  removeFromCart,
})
</script>

<template>
  <div class="min-h-screen bg-[#E7F6FF] py-10">
    <Drawer v-if="drawerOpen" :totalPrice="totalPrice" :vatPrice="vatPrice" />

    <div class="m-auto w-4/5 max-w-6xl rounded-3xl bg-white shadow-xl">
      <Header
        :totalPrice="totalPrice"
        :activePage="activePage"
        @openDrawer="openDrawer"
        @changePage="handleChangePage"
      />

      <!-- ЭКРАН 1: ГЛАВНАЯ (БАННЕР + ВСЕ КРОССОВКИ) -->
      <div v-if="activePage === 'home'">
        <Banner />

        <div id="catalog-section" class="p-10">
          <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
            <h2 class="text-3xl font-bold">Все кроссовки</h2>

            <div class="flex flex-wrap items-center gap-4">
              <select
                @change="onChangeSelect"
                class="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-slate-400"
              >
                <option value="title">По названию</option>
                <option value="price">По цене (дешёвые)</option>
                <option value="-price">По цене (дорогие)</option>
              </select>

              <div class="relative">
                <img class="absolute top-3 left-4" src="/search.svg" alt="Search" />
                <input
                  @input="onChangeInput"
                  placeholder="Поиск..."
                  class="rounded-xl border border-slate-200 py-2 pr-4 pl-11 text-sm outline-none focus:border-slate-400"
                />
              </div>
            </div>
          </div>

          <CardList
            :items="items"
            :isLoading="isLoading"
            @addToFavorite="addToFavorite"
            @addToCart="onClickAddPlus"
          />
        </div>
      </div>

      <!-- ЭКРАН 2: МОИ ЗАКЛАДКИ (Frame 10 и Frame 12) -->
      <div v-else-if="activePage === 'favorites'" class="min-h-[60vh] p-10">
        <div v-if="favoriteItems.length">
          <div class="mb-8 flex items-center gap-4">
            <button
              @click="activePage = 'home'"
              class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-400 transition hover:border-black hover:text-black"
            >
              ‹
            </button>
            <h2 class="text-3xl font-bold">Мои закладки</h2>
          </div>

          <CardList
            :items="favoriteItems"
            @addToFavorite="addToFavorite"
            @addToCart="onClickAddPlus"
          />
        </div>

        <!-- Пустые закладки (Frame 12) -->
        <div v-else class="flex min-h-[50vh] flex-col items-center justify-center text-center">
          <img src="/emoji-1.png" alt="Sad emoji" class="mb-6 h-16 w-16" />
          <h2 class="mb-2 text-2xl font-bold">Закладок нет :(</h2>
          <p class="mb-8 text-sm text-slate-400">Вы ничего не добавляли в закладки</p>
          <button
            @click="activePage = 'home'"
            class="cursor-pointer rounded-2xl bg-[#A5D364] px-10 py-3.5 text-sm font-semibold text-white transition hover:bg-[#93c253]"
          >
            ← Вернуться назад
          </button>
        </div>
      </div>

      <!-- ЭКРАН 3: МОИ ПОКУПКИ (Frame 9 и Frame 14) -->
      <div v-else class="min-h-[60vh] p-10">
        <div v-if="purchasedItems.length">
          <div class="mb-8 flex items-center gap-4">
            <button
              @click="activePage = 'home'"
              class="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-400 transition hover:border-black hover:text-black"
            >
              ‹
            </button>
            <h2 class="text-3xl font-bold">Мои покупки</h2>
          </div>

          <CardList :items="purchasedItems" :hideActions="true" />
        </div>

        <!-- Пустые покупки (Frame 14) -->
        <div v-else class="flex min-h-[50vh] flex-col items-center justify-center text-center">
          <img src="/emoji-2.png" alt="Sad emoji" class="mb-6 h-16 w-16" />
          <h2 class="mb-2 text-2xl font-bold">У вас нет заказов</h2>
          <p class="mb-8 text-sm text-slate-400">
            Вы нищеброд?<br />Оформите хотя бы один заказ.
          </p>
          <button
            @click="activePage = 'home'"
            class="cursor-pointer rounded-2xl bg-[#A5D364] px-10 py-3.5 text-sm font-semibold text-white transition hover:bg-[#93c253]"
          >
            ← Вернуться назад
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
