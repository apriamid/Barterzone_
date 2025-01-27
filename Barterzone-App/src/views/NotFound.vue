<script setup>
import router from '../router'

const backHome =  () => {
  router.push({name: home})
}
</script>
<template>
  <!-- HEADER -->
  <header class="flex flex-wrap w-full justify-between px-20 shadow-md">
    <div class="flex items-start py-4 justify-start my-6">
      <img loading="lazy" src="../assets/logo.png" alt="" class="object-contain w-[240px]" />
    </div>

    <div class="flex items-center space-x-36 rtl:space-x-reverse">
        <a href="#" class="text-2xl hover:underline">Home</a>
        <a href="#" class="text-2xl hover:underline">Join Us</a>
        <a href="#" class="text-2xl hover:underline">Contact</a>
    </div>
  </header>

  <section class="bg-gray-100 h-screen">
    <div class="py-8 px-4 mx-auto w-full h-full lg:py-16 lg:px-6 content-center">
        <div class="mx-auto max-w-screen-sm text-center">
            <h1 class="mb-4 text-7xl tracking-tight font-extrabold lg:text-9xl text-primary-600">404</h1>
            <p class="mb-4 text-3xl tracking-tight font-bold text-gray-900 md:text-4xl">Something's missing.</p>
            <p class="mb-4 text-lg font-light text-gray-500">Sorry, we can't find that page. You'll find lots to explore on the home page. </p>
            <a type="button" href="/home" class="inline-flex text-white bg-main bg-primary-600 hover:bg-primary-800 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center my-4 cursor-pointer">Back to Homepage</a>
        </div>   
    </div>
  </section>
</template>