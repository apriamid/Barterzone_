<script setup>
import router from '../router'
import { onMounted, ref, defineProps } from "vue";
import { initFlowbite } from 'flowbite'
import { RouterLink } from 'vue-router';

const props = defineProps({
  is_active: Boolean,
});

const goToHome = () => {
  router.push("/home")
}
</script>

<template>
  <!-- notification pop-up -->

  <div v-if="props.is_active">
  <div>
    <h3 class="text-center my-2">Barter</h3>
    <div class="py-2 shadow-md border-t-2 grid grid-cols-3 justify-items-center">
      <!-- new barter request -->
      <div class="flex flex-col text-base text-center justify-center w-full gap-1">
      <div class="flex justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2048 2048" class="fill-main w-6 h-6">
          <path fill="1" d="M2048 384v768q-12-23-26-49t-31-51t-35-50t-36-42V640l-896 448l-896-448v896h960l64 128H0V384zm-143 128H143l881 441zm-97 1075q55 29 99 71t76 94t48 110t17 122v64h-128v-64q0-66-25-124t-69-101t-102-69t-124-26t-124 25t-102 69t-69 102t-25 124v64h-128v-64q0-63 16-121t48-110t76-94t100-72q-54-46-83-109t-29-134q0-66 25-124t68-101t102-69t125-26t124 25t101 69t69 102t26 124q0 70-29 133t-83 110m-400-243q0 40 15 75t41 61t61 41t75 15t75-15t61-41t41-61t15-75t-15-75t-41-61t-61-41t-75-15t-75 15t-61 41t-41 61t-15 75" />
        </svg>
      </div>
        <span class="text-xs">New Barter Request</span>
      </div>

      <!-- offer status -->
      <div class="flex flex-col text-base text-center justify-center">
        <div class="flex justify-center text-main">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-6 h-6 "><path fill="currentColor" d="M21 13c.6 0 1.1.2 1.4.6c.4.4.6.9.6 1.4l-8 3l-7-2V7h1.9l7.3 2.7c.5.2.8.6.8 1.1c0 .3-.1.6-.3.8s-.5.4-.9.4H14l-1.7-.7l-.3.9l2 .8zM2 7h4v11H2z"/></svg>
        </div>
        <span class="text-xs">Offer Status</span>
      </div>

      <!-- Meeting confirmation -->
      <div class="flex flex-col text-base text-center justify-center">
      <div class="flex justify-center text-main">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" width="1em" height="1em" viewBox="0 0 48 48"><path fill="currentColor" d="M24 12.042A6.04 6.04 0 0 0 17.958 6h-5.916a6.042 6.042 0 1 0 0 12.083H13.2V21S24 19.542 24 12.042M18.5 28c0 2.21-1.79 4-4 4s-4-1.79-4-4s1.79-4 4-4s4 1.79 4 4m-4 6C11.663 34 6 35.43 6 38.267V42h17v-3.733C23 35.429 17.337 34 14.5 34m19-2c2.21 0 4-1.79 4-4s-1.79-4-4-4s-4 1.79-4 4s1.79 4 4 4m0 2c-2.837 0-8.5 1.43-8.5 4.267V42h17v-3.733C42 35.429 36.337 34 33.5 34M32.042 7A6.04 6.04 0 0 0 26 13.042c0 7.5 9.6 8.958 9.6 8.958v-2.917h.358a6.042 6.042 0 1 0 0-12.083z"/></svg>
      </div>
      <span class="text-xs">Meeting Confirmation</span>
    </div>
  </div>
  </div>

  <div>
    <h3 class="text-center my-2">For You</h3>
    <div class="py-4 gap-1 shadow-md border-t-2 border-b-2 grid grid-rows-3 justify-items-center">
      <svg class="text-main w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none"><path stroke="currentColor" stroke-linecap="round" stroke-width="1.5" d="M6.5 11c.567.63 1.256 1 2 1s1.433-.37 2-1m3 0c.567.63 1.256 1 2 1s1.433-.37 2-1"/><path fill="currentColor" d="M13 16a1 1 0 1 1-2 0a1 1 0 0 1 2 0"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m17 4l3.464-2L19 7.464l3.464-2m-8.416.036l1.732 1l-2.732.732l1.732 1"/><path stroke="currentColor" stroke-linecap="round" stroke-width="1.5" d="M22 12c0 5.523-4.477 10-10 10a9.96 9.96 0 0 1-5-1.338M12 2C6.477 2 2 6.477 2 12c0 1.821.487 3.53 1.338 5"/></g></svg>
      <p class="text-xs text-gray-600">Oops, no new message for you yet.</p>
      <button class="text-main py-1 text-md border-main border rounded-lg block w-1/3" @click="goToHome">start barter</button>
    </div>
  </div>
  </div>
</template>