<script setup>
import router from '../router'
import NotificationPopUpTransaction from './NotificationPopUpTransaction.vue'
import NotificationPopUpUpdate from './NotificationPopUpUpdate.vue'
import { onMounted, ref, reactive } from "vue";
import { initFlowbite } from 'flowbite'
import { RouterLink } from 'vue-router';

const goToCart = () => {
  router.push("/home-cart")
}

const goToHome = () => {
  router.push("/home")
}

const goToMembership = () => {
  router.push("/setting/membership")
}

onMounted(() => {
    initFlowbite();
})
</script>

<template>
  <!-- notification pop-up -->
  <div id="profile-popup" class="z-40 hidden w-full max-w-sm bg-white divide-y divide-gray-100 rounded-lg shadow-2xl border dark:bg-gray-800 dark:divide-gray-700" aria-labelledby="profile-popup-btn">

    <!-- profile -->
    <div class="flex flex-col justify-center items-center gap-3 px-4 py-6">
      <div class="flex flex-row w-full px-10 shadow-sm py-6 items-center rounded-lg border">
        <div>
          <img loading="lazy" src="../assets/profile.png" alt="user-profile" class="object-contain mx-2.5 w-14 h-1w-14 aspect-square" />
        </div>
        <div>
          <h1 class="text-lg text-black">Username</h1>
          <div class="flex gap-2 text-lg font-medium text-zinc-600">
            <svg class="place-self-center h-5 w-5" xmlns="http://www.w3.org/2000/svg" width="122" height="126" viewBox="0 0 122 126" fill="none">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M60.9739 0.20889C55.057 0.1241 49.1826 1.24635 43.6922 3.51044C38.2017 5.77453 33.2046 9.13531 28.9912 13.3975C24.7778 17.6597 21.4321 22.7384 19.1485 28.3384C16.8649 33.9384 15.6889 39.9481 15.6889 46.0183C15.6889 52.0885 16.8649 58.0982 19.1485 63.6982C21.4321 69.2982 24.7778 74.3768 28.9912 78.639C33.2046 82.9012 38.2017 86.262 43.6922 88.5261C49.1826 90.7902 55.057 91.9124 60.9739 91.8276C72.8187 91.8276 84.1785 87.0008 92.554 78.4091C100.93 69.8173 105.635 58.1644 105.635 46.0138C105.635 33.8632 100.93 22.2103 92.554 13.6185C84.1785 5.02675 72.8187 0.20889 60.9739 0.20889ZM62.7429 21.8688L68.6948 34.1514C68.8271 34.4612 69.0372 34.7296 69.3035 34.929C69.5699 35.1284 69.8831 35.2518 70.2111 35.2867L83.4221 37.3427C83.8004 37.3923 84.157 37.5516 84.4502 37.8019C84.7433 38.0522 84.9607 38.3831 85.0769 38.7557C85.1931 39.1283 85.2033 39.5272 85.1062 39.9055C85.0091 40.2839 84.8088 40.6259 84.5288 40.8916L74.7861 50.403C74.6411 50.6871 74.5653 51.003 74.5653 51.3237C74.5653 51.6444 74.6411 51.9604 74.7861 52.2445L76.651 65.7249C76.7295 66.1131 76.6968 66.5163 76.5571 66.8858C76.4174 67.2554 76.1764 67.5757 75.8633 67.8081C75.5502 68.0405 75.1783 68.175 74.7924 68.1956C74.4065 68.2162 74.023 68.1218 73.6881 67.924L61.9237 61.5413C61.6185 61.3994 61.2872 61.3259 60.9521 61.3259C60.6169 61.3259 60.2857 61.3994 59.9804 61.5413L48.216 67.924C47.8811 68.1218 47.4977 68.2162 47.1117 68.1956C46.7258 68.175 46.3539 68.0405 46.0408 67.8081C45.7277 67.5757 45.4868 67.2554 45.347 66.8858C45.2073 66.5163 45.1747 66.1131 45.2531 65.7249L47.4579 52.2445C47.5523 51.9319 47.5699 51.6001 47.5091 51.2788C47.4483 50.9575 47.3109 50.6566 47.1093 50.403L37.3579 40.8201C37.096 40.5518 36.9116 40.2144 36.8252 39.8452C36.7388 39.476 36.7537 39.0895 36.8683 38.7285C36.9829 38.3675 37.1927 38.0461 37.4745 37.7999C37.7563 37.5537 38.099 37.3924 38.4646 37.3338L51.6843 35.3582C52.0124 35.3234 52.3255 35.1999 52.5919 35.0005C52.8583 34.8011 53.0683 34.5327 53.2006 34.2229L59.1526 21.9403C59.311 21.5917 59.5616 21.2956 59.8758 21.0858C60.1901 20.876 60.5554 20.7608 60.9303 20.7534C61.3052 20.7459 61.6746 20.8465 61.9966 21.0437C62.3185 21.2409 62.5801 21.5267 62.7516 21.8688H62.7429ZM107.186 77.6321C99.6756 89.1773 88.3213 97.5195 75.248 101.098L87.5527 122.963C87.9831 123.729 88.6253 124.346 89.3978 124.738C90.1704 125.129 91.0388 125.277 91.8932 125.162C92.7475 125.047 93.5495 124.675 94.1978 124.093C94.846 123.51 95.3114 122.744 95.535 121.89L99.9794 104.915L116.519 109.465C117.351 109.693 118.231 109.662 119.046 109.378C119.862 109.093 120.577 108.567 121.101 107.866C121.625 107.165 121.934 106.32 121.991 105.438C122.047 104.557 121.847 103.678 121.417 102.912L107.186 77.6321ZM46.7433 101.107C33.6686 97.5422 22.3081 89.2126 14.7877 77.6768L0.583303 102.912C0.152793 103.678 -0.0469507 104.557 0.00930551 105.438C0.0655617 106.32 0.375294 107.165 0.899373 107.866C1.42345 108.567 2.13836 109.093 2.95379 109.378C3.76922 109.662 4.64858 109.693 5.48078 109.465L22.0294 104.915L26.465 121.89C26.6886 122.744 27.154 123.51 27.8022 124.093C28.4505 124.675 29.2525 125.047 30.1068 125.162C30.9612 125.277 31.8296 125.129 32.6022 124.738C33.3748 124.346 34.0169 123.729 34.4473 122.963L46.7433 101.107Z" class="fill-gray-500"/>
            </svg>
            <span class="-mt-0.5">Silver badge</span>
          </div>
        </div>
      </div>
    </div>

    <!-- menu -->
    <div class="flex flex-row px-8">
      <div class="flex flex-col text-sm w-8/12">
        <button class="text-left py-2 border-t border-b">Activity Points</button>
        <button class="text-left py-2 border-t border-b">My Cashback</button>
        <button class="text-left py-2 border-t border-b" @click="goToMembership">Membership <span class="ml-6 text-xs text-main">activation</span></button>

        <button class="flex mt-10 mb-4 self-start text-sm text-black hover:text-main focus:text-main">
          <svg class="h-5 w-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M18 14v-3h-3V9h3V6h2v3h3v2h-3v3zm-9-2q-1.65 0-2.825-1.175T5 8t1.175-2.825T9 4t2.825 1.175T13 8t-1.175 2.825T9 12m-8 8v-2.8q0-.85.438-1.562T2.6 14.55q1.55-.775 3.15-1.162T9 13t3.25.388t3.15 1.162q.725.375 1.163 1.088T17 17.2V20z"/></svg>
          <span class="grow shrink ml-1 w-full">Add an account</span>
        </button>
      </div>
      <div class="flex flex-col w-4/12 mx-2 border-l-2 px-2 text-sm">
        <button class="text-left py-2">Purchase</button>
        <button class="text-left py-2">Wishlist</button>
      </div>
    </div>
  </div>
</template>