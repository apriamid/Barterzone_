<script setup>
import router from '../router'
import NotificationPopUpTransaction from './NotificationPopUpTransaction.vue'
import NotificationPopUpUpdate from './NotificationPopUpUpdate.vue'
import { onMounted, ref, reactive } from "vue";
import { initFlowbite } from 'flowbite'
import { RouterLink } from 'vue-router';

const goToCart = () => {
  router.push("/home-cart")
}

const goToHome = () => {
  router.push("/home")
}

onMounted(() => {
    initFlowbite();
})
</script>

<template>
  <!-- notification pop-up -->
  <div id="cart-popup" class="z-40 hidden w-full max-w-sm bg-white divide-y divide-gray-100 rounded-lg shadow-2xl border dark:bg-gray-800 dark:divide-gray-700" aria-labelledby="cart-popup-btn">
    <div class="flex flex-col justify-center items-center gap-2 px-2 py-6">
      <img src="../assets/cart.png" alt="cart-popup" class="bg-cover w-20 h-20">
      <span class="font-semibold text-lg">Wow, your basket is empty</span>
      <span class="text-xs text-gray-700">Let's fill up your basket with goodies!</span>
      <button class="text-white py-2 text-xs bg-main border rounded-lg block w-1/3" @click="goToCart">See</button>
      <span class="text-xs">Or</span>
      <button class="text-main py-2 text-xs border-main border rounded-lg block w-1/3" @click="goToHome">Start Barter</button>
    </div>
  </div>
</template>