<script setup>
import router from '../router'

const goToHome = () => {
  router.push("/home")
}

const goToSignIn = () => {
  router.push("/signin")
}
</script>
<template>
  <div class="flex overflow-hidden flex-col pb-20 bg-white">
    <header class="flex flex-row gap-5 justify-between place-items-center px-20 pt-8 pb-12 w-full bg-white shadow-md max-md:px-5 max-md:max-w-full ">
      <div class="w-full ">
        <img loading="lazy" src="../assets/logo.png" alt="" class="object-contain shrink-0 w-1/2" />
      </div>
      <div class="w-full pt-4">
        <h1 class="text-3xl font-semibold text-black max-md:text-4xl text-center place-items-center">
          SIGN UP
        </h1>
      </div>
      <div class="w-full pt-4 text-end">
        <button class="text-3xl font-medium text-main text-end">
          Help?
        </button>
      </div>
    </header>

    <main class="flex flex-col items-center self-center pt-11 pr-20 pb-20 pl-9 mt-20 max-w-full text-3xl font-bold text-black bg-white rounded-md shadow-xl border w-1/2 max-md:px-5 max-md:mt-10">
      <a type="button" class="relative flex flex-wrap self-start max-w-full font-medium w-full" @click="goToSignIn">
        <svg class="absolute top-0 left-0 w-10 h-10 text-blue-600 hover:cursor-pointer" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M20 11v2H8l5.5 5.5l-1.42 1.42L4.16 12l7.92-7.92L13.5 5.5L8 11z"/></svg>
        <h3 class="w-full text-2xl font-semibold text-center">Account successfully created</h3>
      </a>
      
      <div class="flex flex-col w-full place-items-center gap-4 mt-20">
        <svg class="text-green-400 w-36 h-36" xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024"><path fill="currentColor" d="M512 64a448 448 0 1 1 0 896a448 448 0 0 1 0-896m-55.808 536.384l-99.52-99.584a38.4 38.4 0 1 0-54.336 54.336l126.72 126.72a38.27 38.27 0 0 0 54.336 0l262.4-262.464a38.4 38.4 0 1 0-54.272-54.336z"/></svg>
        <h2 class="text-center text-base font-normal">Your account is successfully created, please login.</h2>
        <button type="submit" class="py-4 mt-20 text-white bg-blue-600 hover:bg-blue-700 border-white rounded-full w-1/2 text-base" @click="goToSignIn">
          Login
        </button>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  name: 'PasswordSetup',
}
</script>