<script setup>
import router from '../router';
import { onMounted } from "vue";
import { initFlowbite } from 'flowbite'

// initialize components based on data attribute selectors
onMounted(() => {
    initFlowbite();
})

const goHome = () => {
  router.push("/home")
}
</script>

<template>
  <header class="sticky w-full z-40 top-0 start-0 flex flex-col">
    <div class="flex justify-between px-10 py-4 bg-white shadow-lg">  
      <!-- MENU and ICON -->
      <div class="flex">
        <!-- MENU --> 
        <div class="items-start mt-4">
          <button type="button" data-drawer-target="drawer-navigation" data-drawer-show="drawer-navigation" aria-controls="drawer-navigation">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="object-contain shrink-0 aspect-square stroke-2 w-8 h-8">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5" />
            </svg>
          </button>
        </div>

        <!-- ICON -->
        <div class="flex items-start justify-start ml-10">
          <img loading="lazy" src="../assets/logo.png" alt="" class="object-contain w-36 h-20" />
        </div>
      </div>

      <!-- SEARCH -->
      <div class="flex flex-col items-start ">
        <div>
          <!-- FORM SEARCH -->
          <form class="flex flex-wrap flex-auto gap-x-4 pl-2 bg-white rounded-xl border border-black">
              <input type="text" id="searchInput" aria-label="Search items" class="placeholder:text-lg placeholder:font-medium placeholder:text-neutral-700 border-none focus:border-white " placeholder="search items" />
              <button type="submit" class="flex flex-row justify-self-end items-end p-2 bg-main  rounded-r-lg shadow-lg border-black hover:shadow-xl focus:ring-1 focus:ring-blue-900">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-8 text-white mx-8 w-6 h-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
                </svg>
              </button>
            </form>
        </div>

        <!-- SENT TO -->
         <div class="flex gap-2 mt-2 text-lg font-thin text-black">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-3 text-blue-900">
            <path fill-rule="evenodd" d="m9.69 18.933.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 0 0 .281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 1 0 3 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 0 0 2.273 1.765 11.842 11.842 0 0 0 .976.544l.062.029.018.008.006.003ZM10 11.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" clip-rule="evenodd" />
          </svg>


          <p class="basis-auto flex gap-1 -mt-1 text-sm">
            <span class="font-light">Send to</span>
            <span class="font-bold">******</span>
          </p>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-4 text-black">
            <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>

      <!-- NAV -->
      <div class="flex items-start mt-3">
        <div class="flex flex-row gap-12 justify-between">
          <!-- NOTIFICATION -->
          <button id="notification-popup-btn" type="button" data-dropdown-target="notification-popup" data-dropdown-toggle="notification-popup">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
            </svg>
          </button>

          <!-- CART -->
          <button id="cart-popup-btn" type="button" data-dropdown-target="cart-popup" data-dropdown-toggle="cart-popup">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
            </svg>
          </button>
          
          <!-- STORE -->
          <button id="store-popup-btn" data-dropdown-target="store-popup" data-dropdown-toggle="store-popup">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
              <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 21v-7.5a.75.75 0 0 1 .75-.75h3a.75.75 0 0 1 .75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349M3.75 21V9.349m0 0a3.001 3.001 0 0 0 3.75-.615A2.993 2.993 0 0 0 9.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 0 0 2.25 1.016c.896 0 1.7-.393 2.25-1.015a3.001 3.001 0 0 0 3.75.614m-16.5 0a3.004 3.004 0 0 1-.621-4.72l1.189-1.19A1.5 1.5 0 0 1 5.378 3h13.243a1.5 1.5 0 0 1 1.06.44l1.19 1.189a3 3 0 0 1-.621 4.72M6.75 18h3.75a.75.75 0 0 0 .75-.75V13.5a.75.75 0 0 0-.75-.75H6.75a.75.75 0 0 0-.75.75v3.75c0 .414.336.75.75.75Z" />
            </svg>
          </button>
        </div>
      </div>

      <!-- PROFILE -->
      <div class="flex flex-col items-center self-stretch">
        <button id="profile-popup-btn" data-dropdown-target="profile-popup" data-dropdown-toggle="profile-popup" >
          <img loading="lazy" src="../assets/profile.png" alt="user-avatar" class="ml-1 object-contain aspect-square rounded-lg w-14 h-14" />
          <p class="text-xs">Username</p>
        </button>
      </div>
    </div>
  </header>
</template>