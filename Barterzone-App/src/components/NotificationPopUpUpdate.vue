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
        <!-- review -->
        <div class="flex flex-col text-base text-center justify-center w-full gap-1">
        <div class="flex justify-center text-main">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" width="1em" height="1em" viewBox="0 0 16 16"><path fill="currentColor" d="M8.808 2.101a.9.9 0 0 0-1.614 0L5.673 5.183l-3.401.495a.9.9 0 0 0-.5 1.535l2.462 2.399l-.581 3.387a.9.9 0 0 0 1.306.949L8 12.348l.482.254a1.5 1.5 0 0 1-.474-1.266a.9.9 0 0 0-.427.103l-2.91 1.53l.556-3.24a.9.9 0 0 0-.258-.797L2.616 6.638l3.253-.473a.9.9 0 0 0 .677-.492l1.455-2.947l.733 1.484C8.958 4.076 9.22 4 9.5 4h.245zM9.5 5a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h5a.5.5 0 1 0 0-1z"/></svg>
        </div>
          <span class="text-xs">Review</span>
        </div>

        <!-- announcements -->
        <div class="flex flex-col text-base text-center justify-center">
          <div class="flex justify-center text-main">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M11 15c3 0 8 4 8 4V3s-5 4-8 4zm-6 0l3 8h4l-3-8m10-1a3 3 0 1 0 0-6m-8 11c1 0 3-1 3-3M2 11c0-3.111 1.791-4 4-4h5v8H6c-2.209 0-4-.889-4-4Z"/></svg>
          </div>
          <span class="text-xs">Announcements</span>
        </div>

        <!-- completed reminder -->
        <div class="flex flex-col text-base text-center justify-center">
        <div class="flex justify-center text-main">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M10.54 14.53L8.41 12.4l-1.06 1.06l3.18 3.18l6-6l-1.06-1.06zM12 20a7 7 0 0 1-7-7a7 7 0 0 1 7-7a7 7 0 0 1 7 7a7 7 0 0 1-7 7m0-16a9 9 0 0 0-9 9a9 9 0 0 0 9 9a9 9 0 0 0 9-9a9 9 0 0 0-9-9m-4.12-.61L6.6 1.86L2 5.71l1.29 1.53zM22 5.72l-4.6-3.86l-1.29 1.53l4.6 3.86z"/></svg>
          </div>
          <span class="text-xs">Completed Reminder</span>
      </div>
    </div>
    </div>

    <div>
      <h3 class="text-center my-2">Chat</h3>
      <div class="py-4 gap-1 shadow-md border-t-2 border-b-2 grid grid-rows-3 justify-items-center">
        <svg class="text-main w-6 h-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none"><path stroke="currentColor" stroke-linecap="round" stroke-width="1.5" d="M6.5 11c.567.63 1.256 1 2 1s1.433-.37 2-1m3 0c.567.63 1.256 1 2 1s1.433-.37 2-1"/><path fill="currentColor" d="M13 16a1 1 0 1 1-2 0a1 1 0 0 1 2 0"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="m17 4l3.464-2L19 7.464l3.464-2m-8.416.036l1.732 1l-2.732.732l1.732 1"/><path stroke="currentColor" stroke-linecap="round" stroke-width="1.5" d="M22 12c0 5.523-4.477 10-10 10a9.96 9.96 0 0 1-5-1.338M12 2C6.477 2 2 6.477 2 12c0 1.821.487 3.53 1.338 5"/></g></svg>
        <p class="text-xs text-gray-600">Oops, no new message for you yet.</p>
        <button class="text-main py-1  text-md border-main border rounded-lg block w-1/3" @click="goToHome">start barter</button>
      </div>
    </div>
  </div>
</template>