<script setup>
import RecommendationList from '../components/ContentList/RecommendationList.vue'
import GameList from '../components/ContentList/GameList.vue'
import ElectronicList from '../components/ContentList/ElectronicList.vue'
import SportList from '../components/ContentList/SportList.vue'
import router from '../router'
import { RouterLink } from 'vue-router';
import { onMounted } from 'vue';

const em = defineEmits(['checkLoggedIn'])

const goToHome = () => {
  router.push("/home")
}

onMounted(() => {
  em('checkLoggedIn', true)
})
</script>

<template>
  <main class="flex flex-col w-full p-8">
    <!-- breadcrumb -->
    <nav class="flex" aria-label="Breadcrumb">
      <ol class="inline-flex items-center space-x-1 md:space-x-2 rtl:space-x-reverse">
        <li class="inline-flex items-center">
          <a href="#" class="inline-flex items-center text-lg font-semibold text-main">
            <svg class="w-4 h-4 me-2.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 20">
              <path d="m19.707 9.293-2-2-7-7a1 1 0 0 0-1.414 0l-7 7-2 2a1 1 0 0 0 1.414 1.414L2 10.414V18a2 2 0 0 0 2 2h3a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4a1 1 0 0 0 1 1h3a2 2 0 0 0 2-2v-7.586l.293.293a1 1 0 0 0 1.414-1.414Z"/>
            </svg>
            Home
          </a>
        </li>
        <li>
          <div class="flex items-center">
            <svg class="rtl:rotate-180 w-4 h-4 text-gray-700 mx-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4"/>
            </svg>
            <a href="#" class="ms-1 text-lg font-semibold text-gray-800 hover:text-main md:ms-2">Cart</a>
          </div>
        </li>
      </ol>
    </nav>

    <!-- banner -->
    <div class="flex flex-row justify-center mt-10 w-full p-4 text-center bg-white border border-gray-200 rounded-lg shadow sm:p-8 ">
      <div>
        <img src="../assets/cart.png" alt="" class="bg-cover w-52 h-52">
      </div>
      <div class="w-1/3 place-content-center ">
        <h5 class="mb-2 text-3xl font-bold text-gray-900 ">Wow, your basket is empty</h5>
        <p class="mb-5 text-base text-gray-500 sm:text-lg">Let's fill up your basket with 
goodies!.</p>
        <div class="items-center justify-center space-y-4 sm:flex sm:space-y-0 sm:space-x-4 rtl:space-x-reverse">
            <a href="#" class="w-full sm:w-auto bg-main hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-800 text-white rounded-lg inline-flex items-center justify-center px-5 py-3 ">
                <div class="text-center rtl:text-right">
                    <button type="button" class="-mt-1 font-sans text-sm font-semibold" @click="goToHome">Start Barter</button>
                </div>
            </a>
        </div>
      </div>
    </div>

    <!-- recommendation  list-->
    <RecommendationList/>

    <!-- game list -->
    <GameList/>

    <!-- electronic list -->
    <ElectronicList />

    <!-- sport list -->
    <SportList/>

  </main>
</template>