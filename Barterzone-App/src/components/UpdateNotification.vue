<script setup>
import router from '../router'
import { defineProps } from 'vue';

const props = defineProps({
  is_active: Boolean,
});

const goHome = () => {
  router.push("/home")
}
</script>


<template>
  <div v-if="props.is_active" class="flex flex-col items-center pt-1.5 pb-52 w-full bg-white shadow-sm">
    <div class="self-stretch py-2 w-full rounded-md shadow-md ">
      <div class="grid grid-cols-4 justify-items-center">
        <!-- Review -->
        <div class="flex flex-col text-base text-center justify-center w-full gap-2">
          <div class="flex justify-center text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16" width="1em" height="1em" viewBox="0 0 16 16"><path fill="currentColor" d="M8.808 2.101a.9.9 0 0 0-1.614 0L5.673 5.183l-3.401.495a.9.9 0 0 0-.5 1.535l2.462 2.399l-.581 3.387a.9.9 0 0 0 1.306.949L8 12.348l.482.254a1.5 1.5 0 0 1-.474-1.266a.9.9 0 0 0-.427.103l-2.91 1.53l.556-3.24a.9.9 0 0 0-.258-.797L2.616 6.638l3.253-.473a.9.9 0 0 0 .677-.492l1.455-2.947l.733 1.484C8.958 4.076 9.22 4 9.5 4h.245zM9.5 5a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h5a.5.5 0 1 0 0-1z"/></svg>
          </div>
            Review
        </div>

        <!-- Announcements -->
        <div class="flex flex-col text-base text-center justify-center ">
          <div class="flex justify-center text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M11 15c3 0 8 4 8 4V3s-5 4-8 4zm-6 0l3 8h4l-3-8m10-1a3 3 0 1 0 0-6m-8 11c1 0 3-1 3-3M2 11c0-3.111 1.791-4 4-4h5v8H6c-2.209 0-4-.889-4-4Z"/></svg>
          </div>
          Announcements
        </div>

        <!-- Completed Reminder-->
        <div class="flex flex-col text-base text-center justify-center">
          <div class="flex justify-center text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M10.54 14.53L8.41 12.4l-1.06 1.06l3.18 3.18l6-6l-1.06-1.06zM12 20a7 7 0 0 1-7-7a7 7 0 0 1 7-7a7 7 0 0 1 7 7a7 7 0 0 1-7 7m0-16a9 9 0 0 0-9 9a9 9 0 0 0 9 9a9 9 0 0 0 9-9a9 9 0 0 0-9-9m-4.12-.61L6.6 1.86L2 5.71l1.29 1.53zM22 5.72l-4.6-3.86l-1.29 1.53l4.6 3.86z"/></svg>
          </div>
          Completed Reminder
        </div>

        <!-- Chat -->
        <div class="flex flex-col text-base text-center justify-center">
          <div class="flex justify-center text-gray-600">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="M12.28 19.23q1.056-.075 2.084-.337a5.8 5.8 0 0 0 2.602.168a1 1 0 0 1 .104-.008c.31 0 .717.178 1.31.553v-.616a.6.6 0 0 1 .311-.525c.258-.143.498-.31.717-.492c.864-.723 1.352-1.686 1.352-2.706a3.2 3.2 0 0 0-.159-.993c.26-.48.472-.986.627-1.51c.5.74.77 1.61.772 2.503c0 1.386-.654 2.68-1.785 3.625a6 6 0 0 1-.595.436v1.442c0 .496-.58.78-.989.486a15 15 0 0 0-1.2-.8a3 3 0 0 0-.369-.184q-.51.076-1.038.077c-1.412 0-2.717-.419-3.744-1.12m-7.466-2.885C3.03 14.854 2 12.818 2 10.64c0-4.454 4.258-8.014 9.457-8.014s9.458 3.56 9.458 8.014s-4.259 8.013-9.458 8.013q-.877 0-1.728-.133c-.245.057-1.224.631-2.635 1.648c-.51.369-1.236.013-1.236-.608V17.1a9 9 0 0 1-1.044-.754m4.95.658q.063 0 .13.01a9.5 9.5 0 0 0 1.563.128c4.392 0 7.907-2.939 7.907-6.502s-3.515-6.501-7.907-6.501c-4.39 0-7.907 2.939-7.907 6.501c0 1.723.821 3.345 2.273 4.559q.55.458 1.196.821c.241.135.39.385.39.655v1.419c1.116-.74 1.85-1.09 2.354-1.09"/><path fill="currentColor" d="M7.625 12a1.25 1.25 0 1 0 0-2.5a1.25 1.25 0 0 0 0 2.5m4.062 0a1.25 1.25 0 1 0 0-2.5a1.25 1.25 0 0 0 0 2.5m4.063.001a1.25 1.25 0 1 0 0-2.5a1.25 1.25 0 0 0 0 2.5"/></svg>
          </div>
          Chat
        </div>
      </div>
    </div>

    <div class="flex flex-col gap-6 text-center mt-40">
      <div class="flex flex-col text-xl font-medium text-black">
        <span>No reviews yet.</span>
        <span>Start a barter and leave a review</span>
      </div>
      <button type="submit" class="px-14 py-4 text-xl text-main bg-white rounded-lg border-2 border-main shadow-blue-600 shadow-sm hover:shadow-md" @click="goHome">
        Start Barter
      </button>
    </div>
  </div>
</template>