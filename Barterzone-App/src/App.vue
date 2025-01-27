<script setup>
import Header from './components/Header.vue';
import Footer from './components/Footer.vue'
import Drawer from './components/Drawer.vue'
import NotificationPopUp from './components/NotificationPopUp.vue'
import CartPopUp from './components/CartPopUp.vue'
import StorePopUp from './components/StorePopUp.vue'
import ProfilePopUp from './components/ProfilePopUp.vue'
import { initFlowbite } from 'flowbite'
import { onMounted, reactive, computed } from "vue";

let state = reactive({
  isLoggedIn: false
})

const checkLoggedIn = async (flag) => {
  state.isLoggedIn = flag
}

onMounted(() => {
    initFlowbite();
})

</script>

<template>
  <Header v-if="state.isLoggedIn"/>
  <Drawer/>
  <NotificationPopUp/>
  <CartPopUp />
  <StorePopUp/>
  <ProfilePopUp/>
  <RouterView @checkLoggedIn="checkLoggedIn"/>
  <Footer/>
</template>