<script setup>
import router from '../router';
import { RouterLink } from 'vue-router';
import { onMounted } from 'vue';

const em = defineEmits(['checkLoggedIn'])

onMounted(() => {
  em('checkLoggedIn', false)
})

const goHome = () => {
  router.push("/home")
}

</script>

<template>
  <!-- HEADER -->
  <header class="sticky z-40 top-0 start-0 flex flex-wrap w-full justify-between px-20 shadow-md bg-white">
    <div class="flex items-start py-4 justify-start my-6">
      <img loading="lazy" src="../assets/logo.png" alt="" class="object-contain w-[240px]" @click="goHome"/>
    </div>

    <div class="flex items-center space-x-36 rtl:space-x-reverse">
        <a href="#" class="text-2xl hover:underline font-semibold">Home</a>
        <a href="#" class="text-2xl hover:underline">Join Us</a>
        <a href="#" class="text-2xl hover:underline">Contact</a>
    </div>
  </header>

  <!-- CONTENT -->
  <section class="w-full h-full text-white scroll-smooth focus:scroll-auto overflow-auto pb-10">
    <div class="bg-center bg-cover h-[550px] text-black text-center w-full" style="background-image: url(background.png);">
        <div class="flex flex-col justify-center items-center w-full h-full backdrop-blur-sm gap-6">
          <span class="text-6xl font-extrabold font-serif tracking-wide drop-shadow-[2px_2px_2px_rgba(255,255,255,255)]">Changing Innovation</span>
          <span class="text-6xl font-extrabold font-serif tracking-wide drop-shadow-[2px_2px_2px_rgba(255,255,255,255)]">Making New Story</span>
        </div>
    </div>

    <div class="mx-auto max-w-screen-lg items-center py-8 px-4 w-full mt-10 flex flex-row justify-between">
        <img class="w-96" src="../assets/comprof.png" alt="dashboard image">
        <div class="space-y-8 w-1/2">
            <h2 class="text-center text-4xl tracking-tight font-extrabold text-black">OUR VISION</h2>
            <p class="text-left font-light text-gray-900 md:text-lg">Become a trusted platform to facilitate mutually beneficial and sustainable barter transactions in the digital era, empowering digital businesses to collaborate and thrive through efficient resource exchange</p>
        </div>
    </div>

    <div class="mx-auto max-w-screen-lg items-center py-8 px-4 w-full flex flex-row justify-between">
        <div class="space-y-8 w-1/2">
          <h2 class="text-center text-4xl tracking-tight font-extrabold text-black">OUR MISSION</h2>
          <p class="text-left font-light text-gray-900 md:text-lg">Provide an easy-to-use platform to connect digital businesses seeking mutually beneficial barter opportunities. Simplify the bartering process by providing valuation, contract management and escrow tools to ensure secure and transparent transactions. Encourage collaboration between digital businesses to unlock new growth opportunities and synergies.</p>
        </div>
        <img class="w-96" src="../assets/comprof.png" alt="dashboard image">
    </div>

    <div class="mx-auto max-w-screen-xl justify-center mt-8 space-y-8 text-black">
      <h3 class="text-center font-semibold text-4xl">OUR TEAM</h3>
      <img src="../assets/team/group.png" alt="team-group">

      <div class="grid grid-cols-5 gap-3">
        <div class="flex flex-col w-full justify-center text-center">
          <img src="../assets/team/andreas.png" alt="andreas-member">
          <span class="mt-4 font-semibold text-md">Andreas</span>
          <span class="text-sm text-gray-600">Chief Executive Officer</span>
        </div>

        <div class="flex flex-col w-full justify-center text-center">
          <img src="../assets/team/rexcy.png" alt="rexcy-member">
          <span class="mt-4 font-semibold text-md">Rexcy Cristanto</span>
          <span class="text-sm text-gray-600">Chief Technology Officer</span>
        </div>

        <div class="flex flex-col w-full justify-center text-center">
          <img src="../assets/team/yoel.png" alt="yoel-member">
          <span class="mt-4 font-semibold text-md">Yoel Velaciano</span>
          <span class="text-sm text-gray-600">Chief Financial Officer</span>
        </div>

        <div class="flex flex-col w-full justify-center text-center">
          <img src="../assets/team/mellyza.png" alt="mellyza-member">
          <span class="mt-4 font-semibold text-md">Mellyza Wahyuni Sudarto</span>
          <span class="text-sm text-gray-600">Chief Marketing Officer</span>
        </div>

        <div class="flex flex-col w-full justify-center text-center">
          <img src="../assets/team/david.png" alt="david-member">
          <span class="mt-4 font-semibold text-md">David Victory De Jong</span>
          <span class="text-sm text-gray-600">Chief Security Officer</span>
        </div>
      </div>
    </div>
  </section>
</template>