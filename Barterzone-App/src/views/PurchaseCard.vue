<script setup>
import {defineProps} from 'vue';

const props = defineProps({
  order: Object
})
</script>

<template>
  <div class="w-full mt-4 mb-2">
    <div class="flex flex-row px-6 py-6 w-full shadow-md gap-10 hover:shadow-lg">
      <!-- IMAGE -->
        <div class="flex w-4/12">
          <img :src="order.product.image" alt="Product image for" class="object-cover shrink-0 w-full h-full rounded-2xl" />
        </div>

        <!-- DETAIL -->
        <div class="w-6/12 flex flex-col justify-between items-start gap-4 text-4xl text-black whitespace-nowrap">
          <div class="flex gap-8 self-stretch">
            <img :src="order.buyer.image" alt="" class="object-cover shrink-0 rounded-xl shadow-sm aspect-square w-12" />
            <span class="w-full place-content-center text-xl text-wrap">{{ order.buyer.username }}</span>
          </div>
          <div class="flex text-center text-lg gap-2 w-full">
            <svg xmlns="http://www.w3.org/2000/svg" class="place-content-center w-8 h-8 text-main" width="1em" height="1em" viewBox="0 0 24 24"><circle cx="12" cy="9.5" r="1.5" fill="currentColor"/><path fill="currentColor" d="M12 2a8 8 0 0 0-8 7.92c0 5.48 7.05 11.58 7.35 11.84a1 1 0 0 0 1.3 0C13 21.5 20 15.4 20 9.92A8 8 0 0 0 12 2m0 11a3.5 3.5 0 1 1 3.5-3.5A3.5 3.5 0 0 1 12 13"/></svg>
            <p class="place-content-center text-sm text-wrap text-left">{{ order.buyer.address }}</p>
          </div>
          <div>
            <span class="text-xl">{{  order.product.name }}</span>
          </div>
          <div>
            <button>
              <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 stroke-0 text-gray-600 hover:text-main" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9h8m-8 3h8m-8 3h3m10-3a9 9 0 0 1-13.815 7.605L3 21l1.395-4.185A9 9 0 1 1 21 12"/></svg>
            </button>
          </div>
        </div>

        <!-- ACTION -->
        <div class="w-2/12 flex flex-col justify-between font-medium">
          <div class="flex place-self-end gap-4 text-lg text-black">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2m-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2m6 16H6V8h2v2c0 .55.45 1 1 1s1-.45 1-1V8h4v2c0 .55.45 1 1 1s1-.45 1-1V8h2z"/></svg>
            <time class="grow shrink my-auto w-full">{{ order.purchased_at }}</time>
          </div>
          <button class="place-self-end px-8 py-3 text-base text-white whitespace-nowrap bg-main rounded-xl">
            Review
          </button>
        </div>
    </div>
  </div>
</template>