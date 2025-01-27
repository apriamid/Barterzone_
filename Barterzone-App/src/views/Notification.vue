<script setup>
import BarterTransaction from '../components/BarterTransaction.vue';
import UpdateNotification from '../components/UpdateNotification.vue'

import { onMounted, reactive } from "vue";

const state = reactive({
  isBarter: true,
  isUpdate: false
})

const switchToBarterTransaction = () => {
  state.isBarter = true
  state.isUpdate = false
}

const switchToUpdateNotification = () => {
  state.isBarter = false
  state.isUpdate = true
}

</script>

<template>
  <section class="flex flex-col w-full overflow-auto max-h-screen">
    <div class="flex flex-col items-start w-full">
      <div class="w-full shadow-xl mb-0.5">
        <h1 class="mx-4 mt-6 text-2xl text-black">Notification</h1>
        <!-- sub navbar -->
        <div class="flex mt-10 gap-5 w-8/12">
          <a type="button" class="flex flex-col w-full px-10 grow justify-end border-gray-400 border-b-4 hover:cursor-pointer" @click="switchToBarterTransaction">
            <div class="text-xl text-center text-blue-800 bg-white ">
              Barter Transaction
            </div>
          </a>
          <a type="button" class="flex flex-col w-full grow justify-end border-gray-400 border-b-4 hover:cursor-pointer" @click="switchToUpdateNotification">
            <div class="text-xl text-center text-blue-800 bg-white ">
              Update
            </div>
          </a>
        </div>
      </div>

      <!-- content -->
      <BarterTransaction :is_active="state.isBarter"/>
      <UpdateNotification :is_active="state.isUpdate"/>
    </div>
  </section>
</template>