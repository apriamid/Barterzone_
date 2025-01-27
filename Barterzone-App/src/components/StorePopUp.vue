<script setup>
import router from '../router'
import NotificationPopUpTransaction from './NotificationPopUpTransaction.vue'
import NotificationPopUpUpdate from './NotificationPopUpUpdate.vue'
import { onMounted, ref, reactive } from "vue";
import { initFlowbite } from 'flowbite'
import { RouterLink } from 'vue-router';

const goToStore = () => {
  console.log("go to store...");
}

onMounted(() => {
    initFlowbite();
})
</script>

<template>
  <!-- notification pop-up -->
  <div id="store-popup" class="z-40 hidden w-full max-w-xs bg-white divide-y divide-gray-100 rounded-lg shadow-2xl border" aria-labelledby="store-popup-btn">
    <div class="flex flex-col justify-center items-center gap-2 px-2 py-6">
      <span class="text-xs text-gray-700">You don't have a store yet</span>
      <button class="text-white py-2 text-xs bg-main border rounded-lg block w-1/2" @click="goToStore">Open store for free</button>
    </div>
  </div>
</template>