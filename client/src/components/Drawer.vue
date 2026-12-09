<script setup>
import { ref, inject } from 'vue'
import axios from 'axios'
import CartItemList from './CartItemList.vue'

const props = defineProps({
  totalPrice: Number,
  vatPrice: Number,
})

const { cart, closeDrawer } = inject('cart')
const isCreating = ref(false)
const orderId = ref(null)

const createOrder = async () => {
  try {
    isCreating.value = true
    const { data } = await axios.post('http://localhost:3000/orders', {
      items: cart.value,
      totalPrice: props.totalPrice,
    })
    cart.value = []
    orderId.value = data._id
  } catch (err) {
    console.error(err)
  } finally {
    isCreating.value = false
  }
}
</script>

<template>
  <div @click="closeDrawer" class="fixed inset-0 z-10 bg-black/60"></div>

  <div class="fixed top-0 right-0 z-20 flex h-full w-96 flex-col justify-between bg-white p-8">
    <div>
      <div class="mb-8 flex items-center gap-5">
        <svg
          @click="closeDrawer"
          class="rotate-180 cursor-pointer opacity-40 transition hover:-translate-x-1 hover:opacity-100"
          width="16"
          height="14"
          viewBox="0 0 16 14"
          fill="none"
        >
          <path d="M1 7H14.7143" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <path d="M8.71436 1L14.7144 7L8.71436 13" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <h2 class="text-2xl font-bold">Корзина</h2>
      </div>

      <!-- Состояние: Заказ оформлен -->
      <div v-if="orderId" class="mt-24 flex flex-col items-center text-center">
        <img src="/order-success-icon.png" alt="Success" class="mb-4 w-20" />
        <h3 class="text-xl font-bold text-lime-600">Заказ оформлен!</h3>
        <p class="mt-2 text-sm text-slate-500">
          Ваш заказ #{{ orderId.slice(-6).toUpperCase() }} скоро будет передан курьерской доставке.
        </p>
        <button
          @click="closeDrawer"
          class="mt-6 w-full rounded-xl bg-lime-500 py-3 font-semibold text-white transition hover:bg-lime-600"
        >
          Вернуться назад
        </button>
      </div>

      <!-- Состояние: Корзина пуста -->
      <div v-else-if="!totalPrice" class="mt-24 flex flex-col items-center text-center">
        <img src="/package-icon.png" alt="Empty" class="mb-4 w-24" />
        <h3 class="text-xl font-bold">Корзина пустая</h3>
        <p class="mt-2 text-sm text-slate-400">
          Добавьте хотя бы одну пару кроссовок, чтобы сделать заказ.
        </p>
        <button
          @click="closeDrawer"
          class="mt-6 w-full rounded-xl bg-lime-500 py-3 font-semibold text-white transition hover:bg-lime-600"
        >
          Вернуться назад
        </button>
      </div>

      <!-- Список товаров в корзине -->
      <div v-else class="max-h-[60vh] overflow-y-auto pr-1">
        <CartItemList />
      </div>
    </div>

    <!-- Подвал корзины с расчётом -->
    <div v-if="totalPrice && !orderId" class="mt-6 flex flex-col gap-4 border-t border-slate-100 pt-5">
      <div class="flex gap-2">
        <span>Итого:</span>
        <div class="flex-1 border-b border-dashed"></div>
        <b>{{ totalPrice }} руб.</b>
      </div>

      <div class="flex gap-2">
        <span>Налог 5%:</span>
        <div class="flex-1 border-b border-dashed"></div>
        <b>{{ vatPrice }} руб.</b>
      </div>

      <button
        :disabled="isCreating"
        @click="createOrder"
        class="mt-2 w-full cursor-pointer rounded-xl bg-lime-500 py-3.5 font-semibold text-white transition hover:bg-lime-600 disabled:bg-slate-300"
      >
        {{ isCreating ? 'Оформление...' : 'Оформить заказ' }}
      </button>
    </div>
  </div>
</template>
