<script setup>
import PurchaseCard from "./PurchaseCard.vue";
import orderListMocking from "../api/order_list.json"
import {reactive, onMounted} from 'vue';


const state = reactive({
  orders: [],
  isLoading: true,
})

onMounted(async () => {
  try {
    state.orders = orderListMocking.data;
    console.log("orders", state.orders.length);
  } catch (error) {
    console.error('Error fetching jobs', error);
  } finally {
    state.isLoading = false;
  }
});
</script>

<template>
  <section class="flex flex-col w-full">
    <div class="flex flex-col items-start w-full">
      <div class="w-full shadow-md">
        <h1 class="mx-4 my-6 text-2xl text-black">Purchase</h1>        
      </div>

      <!-- content -->
      <div class="scroll-smooth focus:scroll-auto max-h-screen overflow-auto pb-40">
        <PurchaseCard
        v-for="order in state.orders.slice(0, state.orders.length)"
            :key="order.id"
            :order="order"
        />
      </div>
    </div>
  </section>
</template>