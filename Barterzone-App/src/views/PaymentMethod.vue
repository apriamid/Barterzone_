<script setup>
import { useToast } from 'vue-toastification';

const toast = useToast();

const pay = () => {
  toast.info("coming soon!")
}
</script>
<template>
  <section class="flex flex-col w-full overflow-auto max-h-screen">
    <div class="flex flex-col items-start w-full">
      <div class="w-full mb-0.5">
        <h1 class="mx-10 mt-10 text-4xl text-black">Membership</h1>
      </div>

      <!-- content -->
      <div class="py-10 px-4 space-y-8 mx-auto max-w-screen-xl lg:px-6 border border-gray-50 shadow-lg mt-10 w-full">
        <div class="flex items-center shadow-lg border rounded py-6 px-10">
          <img src="../assets/payment-method/dana.png" alt="dana" class="object-contain w-28 h-28">
          <label for="bordered-radio-1" class="ml-16 w-full text-2xl font-medium">Dana</label>
          <input id="bordered-radio-1" type="radio" value="" name="bordered-radio" class="w-8 h-8 text-blue-600  border-gray-500 focus:ring-blue-500  focus:ring-2 dark:bg-gray-700 ">
        </div>
        <div class="flex items-center shadow-lg border rounded py-6 px-10">
          <img src="../assets/payment-method/gopay.png" alt="dana" class="object-contain w-28 h-28">
          <label for="bordered-radio-1" class="ml-16 w-full text-2xl font-medium">Gopay</label>
          <input id="bordered-radio-1" type="radio" value="" name="bordered-radio" class="w-8 h-8 text-blue-600  border-gray-500 focus:ring-blue-500  focus:ring-2 dark:bg-gray-700 ">
        </div>
        <div class="flex items-center shadow-lg border rounded py-6 px-10 ">
          <img src="../assets/payment-method/ovo.png" alt="dana" class="object-contain w-28 h-28">
          <label for="bordered-radio-1" class="ml-16 w-full text-2xl font-medium">OVO</label>
          <input id="bordered-radio-1" type="radio" value="" name="bordered-radio" class="w-8 h-8 text-blue-600  border-gray-500 focus:ring-blue-500  focus:ring-2 dark:bg-gray-700 ">
        </div>

        <div class="flex items-end justify-end">
          <button class="block max-w-full bg-main text-white py-3 px-6 text-xl shadow-md rounded-lg hover:bg-blue-800" @click="pay">Choice</button>
        </div>
      </div>
    </div>
  </section>
</template>