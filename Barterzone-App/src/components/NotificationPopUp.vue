<script setup>
import router from '../router'
import NotificationPopUpTransaction from '../components/NotificationPopUpTransaction.vue'
import NotificationPopUpUpdate from '../components/NotificationPopUpUpdate.vue'
import { onMounted, ref, reactive } from "vue";
import { initFlowbite } from 'flowbite'
import { RouterLink } from 'vue-router';

const state = reactive({
  isTxMenu: true,
  isUpdateMenu: false
})

const switchToBarterTransaction = () => {
  state.isTxMenu = true
  state.isUpdateMenu = false
}

const switchToUpdateNotification = () => {
  state.isTxMenu = false
  state.isUpdateMenu = true
}

const goToSetting = () => {
  router.push("/setting/notification")
}

onMounted(() => {
    initFlowbite();
})
</script>

<template>
  <!-- notification pop-up -->
  <div id="notification-popup" class="z-40 hidden w-full max-w-sm bg-white divide-y divide-gray-100 rounded-lg shadow-2xl" aria-labelledby="notification-popup-btn">
    <!-- Header -->
    <div class="block px-6 py-4 font-medium text-center text-gray-700 rounded-t-lg shadow-md">
        <div class="flex flex-row justify-between text-xs">
          <div>
            Notifications
          </div>
          <div>
            <button class="text-main">Mark all as read</button>
          </div>
        </div>
    </div>

    <!-- Content -->
    <div class="py-2 divide-y divide-gray-100 dark:divide-gray-700 text-xs"> 
      <div class="flex flex-row justify-between text-center w-full">
        <button type="button" class="py-2 text-center w-full text-gray-800 border-b-2 hover:border-b-main focus:border-b-main focus:text-main" @click="switchToBarterTransaction">Barter Transaction</button>
        <button type="button" class="py-2 text-center w-full text-gray-800 border-b-2 hover:border-b-main focus:border-b-main focus:text-main" @click="switchToUpdateNotification">Update</button>
      </div>

      <NotificationPopUpTransaction :is_active="state.isTxMenu" />
      <NotificationPopUpUpdate :is_active="state.isUpdateMenu" />
    </div>

    <!-- See All Component -->
    <a href="#" class="text-xs block py-1 font-medium text-center text-gray-900 rounded-b-lg bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 dark:text-white" @click="goToSetting">
      <div class="inline-flex items-center ">
        <svg class="w-4 h-4 me-2 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 14">
          <path d="M10 0C4.612 0 0 5.336 0 7c0 1.742 3.546 7 10 7 6.454 0 10-5.258 10-7 0-1.664-4.612-7-10-7Zm0 10a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"/>
        </svg>
          See All
      </div>
    </a>
  </div>
</template>