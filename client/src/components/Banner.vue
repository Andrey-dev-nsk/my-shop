<script setup>
const scrollToCatalog = () => {
  const el = document.getElementById('catalog-section')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<template>
  <section class="px-10 pt-10">
    <div class="relative flex flex-col items-center justify-between overflow-hidden rounded-3xl bg-[#F4EFE9] md:flex-row">
      <div class="z-10 p-8 md:py-12 md:pl-16">
        <img src="/logo.png" alt="Adidas" class="mb-6 w-14 opacity-80" />
        <h2 class="mb-6 text-3xl leading-tight font-extrabold md:text-4xl">
          <span class="text-[#8BB43C]">Stan Smith,</span><br />
          <span class="text-black">Forever!</span>
        </h2>
        <button
          @click="scrollToCatalog"
          class="cursor-pointer rounded-full bg-[#A5D364] px-12 py-3.5 text-sm font-bold tracking-wider text-white uppercase transition hover:bg-[#93c253] active:scale-95"
        >
          Купить
        </button>
      </div>

      <div class="w-full md:w-3/5">
        <img
          src="/forever.png"
          alt="Stan Smith Forever"
          class="h-full w-full object-cover"
        />
      </div>
    </div>
  </section>
</template>
