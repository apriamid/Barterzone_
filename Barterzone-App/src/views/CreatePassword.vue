<script setup>
import router from '../router'

const doSignUp = () => {
  router.push("/success-signup")
}

const goToSentOTP = () => {
  router.push("/otp")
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
      <a type="button" class="relative flex flex-wrap self-start max-w-full font-medium w-full" @click="goToSentOTP">
        <svg class="absolute top-0 left-0 w-10 h-10 text-blue-600 hover:cursor-pointer" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M20 11v2H8l5.5 5.5l-1.42 1.42L4.16 12l7.92-7.92L13.5 5.5L8 11z"/></svg>
        <h3 class="w-full text-2xl font-semibold text-center">Set your password</h3>
      </a>
      <p class="mt-14 text-xl font-normal">
        Set your password to complete registration.
      </p>
      <div class="flex flex-col w-full place-items-center">
        <div class="flex flex-wrap gap-5 justify-between px-10 py-4 mt-10 max-w-full whitespace-nowrap bg-zinc-100 rounded-full text-stone-700 w-full">
          <label for="password" class="sr-only">Password</label>
          <input type="password" id="password" placeholder="Password" class="bg-transparent border-0 w-full" />
        </div>
        <div class="flex flex-wrap gap-5 justify-between px-10 py-4 mt-10 max-w-full whitespace-nowrap bg-zinc-100 rounded-full text-stone-700 w-full">
          <label for="confirmPassword" class="sr-only">Confirm password</label>
          <input type="password" id="confirmPassword" placeholder="Confirm password" class="bg-transparent border-0 w-full" />
        </div>
        <button type="submit" class="py-4 mt-20 text-white bg-blue-600 hover:bg-blue-700 border-white rounded-full w-1/2 text-base" @click="doSignUp">
          Register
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