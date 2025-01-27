<script setup>
import router from '../router'
import { onMounted, ref } from "vue";
import { initFlowbite } from 'flowbite'
import { RouterLink } from 'vue-router';

// initialize components based on data attribute selectors

const props = ref({
  menu: [{
    link: "/home",
    name: "Home"
  },
  {
    link: "/categories",
    name: "Categories"
  },
  {
    link: "/setting",
    name: "Setting"
  },
  {
    link: "/help",
    name: "Help"
  },
  {
    link: "/about-us",
    name: "About Us"
  }
]
})

onMounted(() => {
    initFlowbite();
})
</script>

<template>
  <!-- drawer component -->
  <div id="drawer-navigation" class="fixed top-0 left-0 z-50 h-screen p-4 overflow-y-auto transition-transform -translate-x-full bg-white w-64 dark:bg-gray-800" tabindex="-1" aria-labelledby="drawer-navigation-label">
    <h5 id="drawer-navigation-label" class="text-lg font-semibold text-gray-500 uppercase">Menu</h5>
    <button type="button" data-drawer-hide="drawer-navigation" aria-controls="drawer-navigation" class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-10 h-10 absolute top-2.5 end-2.5 inline-flex items-center justify-center dark:hover:bg-gray-600 dark:hover:text-white" >
      <svg class="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
      </svg>
      <span class="sr-only">Close menu</span>
    </button>
    
    <div class="py-4 mt-4 overflow-y-auto">
      <ul class="relative space-y-6 font-medium text-xl h-screen">
        <li v-for="(data,key) in props.menu" :key="key">
          <RouterLink :to="data.link" class="flex text-start items-center p-2 text-gray-900 rounded-lg hover:bg-gray-100 group">
            <span class="ms-3">{{ data.name }}</span>
          </RouterLink>
        </li>

        <li class="absolute bottom-0">
          <RouterLink to="/signin" class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group" data-drawer-hide="drawer-navigation" >
            <span class="flex-1 ms-3 whitespace-nowrap">Log Out</span>

            <svg class="ml-20 w-7 h-7" xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24"><path fill="currentColor" d="m17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4z"/></svg>
          </RouterLink>
        </li>
      </ul>
    </div>
  </div>
</template>