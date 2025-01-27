<script setup>
import { RouterLink } from 'vue-router';
import { onMounted } from 'vue';

const em = defineEmits(['checkLoggedIn'])

onMounted(() => {
  em('checkLoggedIn', true)
})
</script>

<template>
  <main class="flex flex-col px-20 mt-20 w-full ">
    <section class="flex flex-col place-self-center gap-10 w-5/6">
      <!-- CONTENT 1-->
      <div class="w-full flex flex-col gap-10">
        <!-- card -->
        <div class="flex flex-row w-full p-6 shadow-md">
          <!-- image -->
          <div class="flex flex-col w-1/2">
            <img loading="lazy"
              src="https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=2671&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="item-to-give"
              class="object-cover shrink-0 rounded-3xl h-64" />
          </div>
          
          <!-- detail -->
          <div class="flex flex-col justify-between w-full ml-10">
            <!-- profile -->
            <div class="flex flex-col w-full">
              <div class="flex flex-col items-start w-full text-4xl text-black whitespace-nowrap max-md:mt-10">
                <div class="flex gap-5 self-stretch">
                  <img loading="lazy"
                    src="../assets/profile.png"
                    alt="" class="object-contain shrink-0 rounded-xl shadow-sm w-6" />
                  <h3 class="text-2xl place-self-center">Username</h3>
                </div>

                <div class="flex gap-0.5 mt-6 text-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" class="place-content-center w-6 h-6 text-main" width="1em" height="1em" viewBox="0 0 24 24"><circle cx="12" cy="9.5" r="1.5" fill="currentColor"/><path fill="currentColor" d="M12 2a8 8 0 0 0-8 7.92c0 5.48 7.05 11.58 7.35 11.84a1 1 0 0 0 1.3 0C13 21.5 20 15.4 20 9.92A8 8 0 0 0 12 2m0 11a3.5 3.5 0 1 1 3.5-3.5A3.5 3.5 0 0 1 12 13"/></svg>
                  <p class="basis-auto text-sm">User_Address</p>
                </div>
                
                <h4 class="mt-8 font-medium text-2xl">Sepatu</h4>
              </div>
            </div>
          
            <!-- button -->
            <div class="flex flex-row justify-between w-full">
              <div class="flex flex-row">
                <button>
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 stroke-1 text-gray-600 hover:text-main" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9h8m-8 3h8m-8 3h3m10-3a9 9 0 0 1-13.815 7.605L3 21l1.395-4.185A9 9 0 1 1 21 12"/></svg>
                </button>
              </div>
              
              <div class="flex flex-row gap-2 text-base font-medium justify-end">
                <button
                  class="px-4 py-2 text-main whitespace-nowrap bg-white rounded-xl border border-main border-solid">
                  Remove
                </button>

                <button class="px-4 py-1 text-white bg-main rounded-xl">
                  Barter Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- CONTENT 2-->
      <div class="w-full flex flex-col gap-10">
        <!-- card -->
        <div class="flex flex-row w-full p-6 shadow-md">
          <!-- image -->
          <div class="flex flex-col w-1/2">
            <img loading="lazy"
              src="https://images.unsplash.com/photo-1543508282-6319a3e2621f?q=80&w=2630&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="item-to-give"
              class="object-cover shrink-0 rounded-3xl h-64" />
          </div>
          
          <!-- detail -->
          <div class="flex flex-col justify-between w-full ml-10">
            <!-- profile -->
            <div class="flex flex-col w-full">
              <div class="flex flex-col items-start w-full text-4xl text-black whitespace-nowrap max-md:mt-10">
                <div class="flex gap-5 self-stretch">
                  <img loading="lazy"
                    src="../assets/profile.png"
                    alt="" class="object-contain shrink-0 rounded-xl shadow-sm w-6" />
                  <h3 class="text-2xl place-self-center">Username</h3>
                </div>

                <div class="flex gap-0.5 mt-6 text-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" class="place-content-center w-6 h-6 text-main" width="1em" height="1em" viewBox="0 0 24 24"><circle cx="12" cy="9.5" r="1.5" fill="currentColor"/><path fill="currentColor" d="M12 2a8 8 0 0 0-8 7.92c0 5.48 7.05 11.58 7.35 11.84a1 1 0 0 0 1.3 0C13 21.5 20 15.4 20 9.92A8 8 0 0 0 12 2m0 11a3.5 3.5 0 1 1 3.5-3.5A3.5 3.5 0 0 1 12 13"/></svg>
                  <p class="basis-auto text-sm">User_Address</p>
                </div>
                
                <h4 class="mt-8 font-medium text-2xl">Sepatu</h4>
              </div>
            </div>
          
            <!-- button -->
            <div class="flex flex-row justify-between w-full">
              <div class="flex flex-row">
                <button>
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 stroke-1 text-gray-600 hover:text-main" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9h8m-8 3h8m-8 3h3m10-3a9 9 0 0 1-13.815 7.605L3 21l1.395-4.185A9 9 0 1 1 21 12"/></svg>
                </button>
              </div>
              
              <div class="flex flex-row gap-2 text-base font-medium justify-end">
                <button
                  class="px-4 py-2 text-main whitespace-nowrap bg-white rounded-xl border border-main border-solid">
                  Remove
                </button>

                <button class="px-4 py-1 text-white bg-main rounded-xl">
                  Barter Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>