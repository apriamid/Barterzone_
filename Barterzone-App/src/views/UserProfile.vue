<script setup>
import { RouterLink } from 'vue-router';
import { onMounted, reactive } from 'vue';

const em = defineEmits(['checkLoggedIn'])

const state = reactive({
  users: [{
    key: "Name",
    value: "Lorem"
  }, {
    key: "Birth Of Date",
    value: "Lorem"
  }, {
    key: "Gender",
    value: "Lorem"
  }, {
    key: "Contact",
    value: "Lorem"
  }, {
    key: "Email",
    value: "Lorem"
  }, {
    key: "Phone Number",
    value: "Lorem"
  }]
})

onMounted(() => {
  em('checkLoggedIn', true)
})
</script>

<template>
  <div class="flex flex-col w-full mt-8 overflow-auto max-h-screen">
    <div class="flex flex-col items-start w-full mb-10">
      <h1 class="text-2xl text-black">Username</h1>
      <div class="flex gap-2.5 mt-1.5 text-lg font-medium text-zinc-500">
        <svg class="place-self-center h-4 w-4" xmlns="http://www.w3.org/2000/svg" width="122" height="126" viewBox="0 0 122 126" fill="none">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M60.9739 0.20889C55.057 0.1241 49.1826 1.24635 43.6922 3.51044C38.2017 5.77453 33.2046 9.13531 28.9912 13.3975C24.7778 17.6597 21.4321 22.7384 19.1485 28.3384C16.8649 33.9384 15.6889 39.9481 15.6889 46.0183C15.6889 52.0885 16.8649 58.0982 19.1485 63.6982C21.4321 69.2982 24.7778 74.3768 28.9912 78.639C33.2046 82.9012 38.2017 86.262 43.6922 88.5261C49.1826 90.7902 55.057 91.9124 60.9739 91.8276C72.8187 91.8276 84.1785 87.0008 92.554 78.4091C100.93 69.8173 105.635 58.1644 105.635 46.0138C105.635 33.8632 100.93 22.2103 92.554 13.6185C84.1785 5.02675 72.8187 0.20889 60.9739 0.20889ZM62.7429 21.8688L68.6948 34.1514C68.8271 34.4612 69.0372 34.7296 69.3035 34.929C69.5699 35.1284 69.8831 35.2518 70.2111 35.2867L83.4221 37.3427C83.8004 37.3923 84.157 37.5516 84.4502 37.8019C84.7433 38.0522 84.9607 38.3831 85.0769 38.7557C85.1931 39.1283 85.2033 39.5272 85.1062 39.9055C85.0091 40.2839 84.8088 40.6259 84.5288 40.8916L74.7861 50.403C74.6411 50.6871 74.5653 51.003 74.5653 51.3237C74.5653 51.6444 74.6411 51.9604 74.7861 52.2445L76.651 65.7249C76.7295 66.1131 76.6968 66.5163 76.5571 66.8858C76.4174 67.2554 76.1764 67.5757 75.8633 67.8081C75.5502 68.0405 75.1783 68.175 74.7924 68.1956C74.4065 68.2162 74.023 68.1218 73.6881 67.924L61.9237 61.5413C61.6185 61.3994 61.2872 61.3259 60.9521 61.3259C60.6169 61.3259 60.2857 61.3994 59.9804 61.5413L48.216 67.924C47.8811 68.1218 47.4977 68.2162 47.1117 68.1956C46.7258 68.175 46.3539 68.0405 46.0408 67.8081C45.7277 67.5757 45.4868 67.2554 45.347 66.8858C45.2073 66.5163 45.1747 66.1131 45.2531 65.7249L47.4579 52.2445C47.5523 51.9319 47.5699 51.6001 47.5091 51.2788C47.4483 50.9575 47.3109 50.6566 47.1093 50.403L37.3579 40.8201C37.096 40.5518 36.9116 40.2144 36.8252 39.8452C36.7388 39.476 36.7537 39.0895 36.8683 38.7285C36.9829 38.3675 37.1927 38.0461 37.4745 37.7999C37.7563 37.5537 38.099 37.3924 38.4646 37.3338L51.6843 35.3582C52.0124 35.3234 52.3255 35.1999 52.5919 35.0005C52.8583 34.8011 53.0683 34.5327 53.2006 34.2229L59.1526 21.9403C59.311 21.5917 59.5616 21.2956 59.8758 21.0858C60.1901 20.876 60.5554 20.7608 60.9303 20.7534C61.3052 20.7459 61.6746 20.8465 61.9966 21.0437C62.3185 21.2409 62.5801 21.5267 62.7516 21.8688H62.7429ZM107.186 77.6321C99.6756 89.1773 88.3213 97.5195 75.248 101.098L87.5527 122.963C87.9831 123.729 88.6253 124.346 89.3978 124.738C90.1704 125.129 91.0388 125.277 91.8932 125.162C92.7475 125.047 93.5495 124.675 94.1978 124.093C94.846 123.51 95.3114 122.744 95.535 121.89L99.9794 104.915L116.519 109.465C117.351 109.693 118.231 109.662 119.046 109.378C119.862 109.093 120.577 108.567 121.101 107.866C121.625 107.165 121.934 106.32 121.991 105.438C122.047 104.557 121.847 103.678 121.417 102.912L107.186 77.6321ZM46.7433 101.107C33.6686 97.5422 22.3081 89.2126 14.7877 77.6768L0.583303 102.912C0.152793 103.678 -0.0469507 104.557 0.00930551 105.438C0.0655617 106.32 0.375294 107.165 0.899373 107.866C1.42345 108.567 2.13836 109.093 2.95379 109.378C3.76922 109.662 4.64858 109.693 5.48078 109.465L22.0294 104.915L26.465 121.89C26.6886 122.744 27.154 123.51 27.8022 124.093C28.4505 124.675 29.2525 125.047 30.1068 125.162C30.9612 125.277 31.8296 125.129 32.6022 124.738C33.3748 124.346 34.0169 123.729 34.4473 122.963L46.7433 101.107Z" class="fill-gray-500"/>
            </svg>
        <div class="basis-auto text-md">Silver badge</div>
      </div>

      <div class="flex flex-row self-stretch mt-2 w-full bg-white shadow-lg p-4">
        <!-- PROFILE PICTURE -->
        <div class="self-start mt-0 w-2/3 shadow-md rounded-xl">
          <div class="flex flex-col px-14 pt-3.5 pb-16 w-full text-2xl font-medium text-black">
            <img loading="lazy" src="../assets/profile.png" alt="User profile picture" class="object-contain mx-2.5 w-full aspect-square" />
            <button class="py-4 mt-14 rounded-2xl shadow-sm shadow-main ring-1 w-full text-base hover:shadow-lg">
              Change photo
            </button>
          </div>
        </div>

        <!-- PROFILE DETAIL -->
        <div class="flex flex-col w-full text-base text-start px-6">
          <h2 class="font-medium text-neutral-700">Personal Bio</h2>
          <form class="p-2 w-full text-md">
            <div v-for="user in state.users" :key="user.key">
              <div class="flex flex-wrap whitespace-nowrap justify-between mt-3">
                <label for="name">{{ user.key }}</label>
                <input type="text" placeholder="name" class="w-full py-2 px-3 text-gray-600 rounded-md border placeholder:pl-2 focus:outline-none focus:border-submain" :value="user.value">
              </div>
            </div>
            <div class="flex flex-row justify-end">
              <button class="py-2 mt-10 w-1/3 rounded-xl bg-main text-base text-white hover:shadow-lg">
              update profile
            </button>
            </div>
          </form>
        </div>
    </div>
    </div>
  </div>
</template>