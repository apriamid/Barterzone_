<script setup>
import router from '../router';
import { RouterLink } from 'vue-router';
import { onMounted, reactive } from 'vue';
import { useToast } from 'vue-toastification';

const toast = useToast();

const em = defineEmits(['checkLoggedIn'])


const form = reactive({
  username: '',
  password: ''
})

const login = () => {
  if (form.username != 'admin' || form.password != 'password') {
    toast.error('username or password is invalid!');
    form.username = ''
    form.password = ''
  } else {
    toast.success('success login');
    router.push("/home")
  }
}

const resetPassword = () => {
  router.push("/reset-password")
}

onMounted(() => {
  em('checkLoggedIn', false)
})
</script>

<template>
  <div class="flex h-screen">
    <!-- TITLE -->
    <div class="w-1/2 bg-submain rounded-br-full relative text-center">
      <div class="absolute bottom-2/4 left-1/4 text-white">
        <h1 class="text-3xl font-bold mb-4">New here?</h1>
        <p class="text-lg">click here to create your account</p>
        <RouterLink to="/" class="bg-submain border-white border-2 font-bold py-2 px-12 rounded-full mt-6 hover:shadow-lg inline-block">
          SIGN UP
        </RouterLink>
      </div>
    </div>

    <!-- FORM -->
    <div class="w-1/2 bg-white flex flex-col items-center justify-center p-10">
      <h1 class="text-3xl font-bold mb-6">Sign In</h1>
      <div class="w-full max-w-md">
        <!-- FORM INPUT -->
        <div class="flex flex-col">
          <input type="text" placeholder="Username" class="w-full px-4 py-3 pl-6 rounded-full border bg-gray-100 focus:outline-none focus:border-submain mb-4" v-model="form.username">
          <input type="password" placeholder="Password" class="w-full px-4 pl-6 py-3 rounded-full border bg-gray-100 focus:outline-none focus:border-submain mb-6" v-model="form.password">
          <a type="submit" class="text-sm text-end -mt-4 hover:text-submain" @click="resetPassword">Forgot password</a>
        </div>
        

        <!-- BUTTON -->
        <div class="flex flex-col mt-10 items-center">
          <button class="bg-submain text-white font-bold py-3 rounded-full w-1/3 mb-4 hover:shadow-lg" @click="login">LOGIN</button>
          <p class="text-sm mb-4">Or Sign in with social platforms</p>
          <div class="flex gap-4">
            <!-- google -->
            <a href="#" class="rounded-full ring-1 ring-gray-400 flex items-center p-3 shadow-md hover:bg-gray-100">
              <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="800px" height="800px" viewBox="-0.5 0 48 48" version="1.1"> <title>Google-color</title> <desc>Created with Sketch.</desc> <defs> </defs> <g id="Icons" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"> <g id="Color-" transform="translate(-401.000000, -860.000000)"> <g id="Google" transform="translate(401.000000, 860.000000)"> <path d="M9.82727273,24 C9.82727273,22.4757333 10.0804318,21.0144 10.5322727,19.6437333 L2.62345455,13.6042667 C1.08206818,16.7338667 0.213636364,20.2602667 0.213636364,24 C0.213636364,27.7365333 1.081,31.2608 2.62025,34.3882667 L10.5247955,28.3370667 C10.0772273,26.9728 9.82727273,25.5168 9.82727273,24" id="Fill-1" fill="#FBBC05"> </path> <path d="M23.7136364,10.1333333 C27.025,10.1333333 30.0159091,11.3066667 32.3659091,13.2266667 L39.2022727,6.4 C35.0363636,2.77333333 29.6954545,0.533333333 23.7136364,0.533333333 C14.4268636,0.533333333 6.44540909,5.84426667 2.62345455,13.6042667 L10.5322727,19.6437333 C12.3545909,14.112 17.5491591,10.1333333 23.7136364,10.1333333" id="Fill-2" fill="#EB4335"> </path> <path d="M23.7136364,37.8666667 C17.5491591,37.8666667 12.3545909,33.888 10.5322727,28.3562667 L2.62345455,34.3946667 C6.44540909,42.1557333 14.4268636,47.4666667 23.7136364,47.4666667 C29.4455,47.4666667 34.9177955,45.4314667 39.0249545,41.6181333 L31.5177727,35.8144 C29.3995682,37.1488 26.7323182,37.8666667 23.7136364,37.8666667" id="Fill-3" fill="#34A853"> </path> <path d="M46.1454545,24 C46.1454545,22.6133333 45.9318182,21.12 45.6113636,19.7333333 L23.7136364,19.7333333 L23.7136364,28.8 L36.3181818,28.8 C35.6879545,31.8912 33.9724545,34.2677333 31.5177727,35.8144 L39.0249545,41.6181333 C43.3393409,37.6138667 46.1454545,31.6490667 46.1454545,24" id="Fill-4" fill="#4285F4"> </path> </g> </g> </g> </svg>
            </a>

            <!-- facebook -->
            <a href="#" class="p-3 max-w-md  flex justify-center items-center bg-blue-600 hover:bg-blue-700 focus:ring-blue-500 focus:ring-offset-blue-200 text-white w-full transition ease-in duration-200 text-center text-base font-semibold shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-full">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 1792 1792" xmlns="http://www.w3.org/2000/svg">
                <path d="M1343 12v264h-157q-86 0-116 36t-30 108v189h293l-39 296h-254v759h-306v-759h-255v-296h255v-218q0-186 104-288.5t277-102.5q147 0 228 12z"></path>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>