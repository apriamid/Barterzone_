<script setup>
import { RouterLink } from 'vue-router';
import { onMounted } from 'vue';

const em = defineEmits(['checkLoggedIn'])

onMounted(() => {
  em('checkLoggedIn', false)
})
</script>

<template>
  <!-- HEADER -->
  <header class="flex flex-col">
    <div class="flex items-start  px-10 py-4 justify-start ml-10 my-6">
      <img loading="lazy" src="../assets/logo.png" alt="" class="object-contain w-[240px]" />
    </div>
  </header>

  <!-- CONTENT -->
  <section class="w-full h-full my-10 text-white">
    <div class="bg-main w-full justify-center py-10">
      <!-- TITLE -->
      <h5 class="text-center text-3xl my-6">How can we help you?</h5>

      <!-- FORM SEARCH -->
      <form class="max-w-md mx-auto mb-4">
        <label for="default-search" class="mb-2 text-sm font-medium text-gray-900 sr-only ">Search</label>
        <div class="relative">
          <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <svg class="w-4 h-4 text-gray-500 " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
            </svg>
          </div>
          <input type="search" id="default-search" class="block w-full p-4 ps-10 text-md text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500" placeholder="Search..." required />
          <button type="submit" class="text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2">Search</button>
        </div>
      </form>
    </div>

    <!-- ITEM -->
    <div class="w-full justify-center grid grid-cols-2 lg:grid-cols-3 mt-10 gap-10 px-40">
      <!-- FAQ -->
      <div class="flex flex-col p-5 w-full border border-gray-400 text-center justify-center shadow-sm rounded-2xl">
        <div class="flex flex-col gap-2 text-center justify-center">
          <svg class="w-16 h-16 place-self-center" xmlns="http://www.w3.org/2000/svg" width="86" height="81" viewBox="0 0 86 81" fill="none">
            <path d="M26.8747 67.5H68.083L78.833 77.625V42.1875C78.833 38.475 75.608 35.4375 71.6663 35.4375H26.8747C22.933 35.4375 19.708 38.475 19.708 42.1875V60.75C19.708 64.4625 22.933 67.5 26.8747 67.5Z" fill="#1034A6"/>
            <path d="M51.5999 55.3498H45.1499L43.8958 58.8936H39.9541L46.5833 42.0186H49.9874L56.6166 58.8936H52.6749L51.5999 55.3498ZM46.0458 52.6498H50.5249L48.3749 46.2373L46.0458 52.6498Z" fill="white"/>
            <path d="M59.1253 42.1875H17.917L7.16699 52.3125V13.5C7.16699 9.7875 10.392 6.75 14.3337 6.75H59.1253C63.067 6.75 66.292 9.7875 66.292 13.5V35.4375C66.292 39.15 63.067 42.1875 59.1253 42.1875Z" fill="#1034A6"/>
            <path d="M45.5079 23.9623C45.5079 25.6498 45.1495 26.9998 44.612 28.1811C44.0745 29.3623 43.3579 30.3748 42.2829 31.0498L45.3287 33.2436L42.9995 35.2686L39.0579 32.3998C38.6995 32.3998 38.162 32.5686 37.6245 32.5686C36.5495 32.5686 35.4745 32.3998 34.3995 32.0623C33.5037 31.7248 32.6079 31.0498 31.8912 30.3748C31.1745 29.6998 30.637 28.6873 30.2787 27.6748C29.9204 26.6623 29.7412 25.4811 29.7412 24.1311V23.4561C29.7412 22.1061 29.9204 20.9248 30.2787 19.9123C30.637 18.8998 31.1745 17.8873 31.8912 17.2123C32.6079 16.5373 33.3245 15.8623 34.3995 15.5248C35.2954 15.1873 36.3704 15.0186 37.6245 15.0186C38.6995 15.0186 39.7745 15.1873 40.8495 15.5248C41.7454 15.8623 42.6412 16.5373 43.3579 17.2123C44.0745 17.8873 44.612 18.8998 44.9704 19.9123C45.3287 20.9248 45.5079 22.1061 45.5079 23.4561V23.9623ZM41.5662 23.1186C41.5662 21.2623 41.2079 19.9123 40.4912 19.0686C39.7745 18.0561 38.8787 17.7186 37.6245 17.7186C36.3704 17.7186 35.2954 18.2248 34.7579 19.0686C34.0412 20.0811 33.6829 21.4311 33.6829 23.1186V23.9623C33.6829 24.8061 33.862 25.6498 34.0412 26.3248C34.2204 26.9998 34.3995 27.6748 34.7579 28.0123C35.1162 28.5186 35.4745 28.8561 36.012 29.0248C36.5495 29.1936 37.087 29.3623 37.6245 29.3623C38.8787 29.3623 39.9537 28.8561 40.4912 28.0123C41.2079 26.9998 41.5662 25.6498 41.5662 23.7936V23.1186Z" fill="white"/>
          </svg>
          <span class="text-2xl text-main">F.A.Q</span>
        </div>

        <span class="font-medium mt-4 text-md text-gray-400">All you can self serve problem solving</span>
      </div>
      
      <!-- Account Setting -->
      <div class="flex flex-col p-5 w-full border border-gray-400 text-center justify-center shadow-sm rounded-2xl">
        <div class="flex flex-col gap-2 text-center justify-center">
          <svg class="w-16 h-16 place-self-center" xmlns="http://www.w3.org/2000/svg" width="86" height="81" viewBox="0 0 86 81" fill="none">
            <path d="M51.9581 77.625C50.4651 77.625 49.1966 77.1334 48.1526 76.1501C47.1087 75.1669 46.5855 73.971 46.5831 72.5625V48.9375C46.5831 47.5312 47.1063 46.3365 48.1526 45.3532C49.199 44.37 50.4675 43.8773 51.9581 43.875H77.0415C78.5345 43.875 79.8042 44.3677 80.8505 45.3532C81.8969 46.3387 82.4189 47.5335 82.4165 48.9375V72.5625C82.4165 73.9688 81.8945 75.1646 80.8505 76.1501C79.8066 77.1356 78.5369 77.6273 77.0415 77.625H51.9581ZM51.9581 72.5625H77.0415V69.8625C75.5484 68.1188 73.7269 66.7271 71.5769 65.6876C69.4269 64.6481 67.0679 64.1273 64.4998 64.125C61.9317 64.1227 59.5727 64.6436 57.4227 65.6876C55.2727 66.7316 53.4512 68.1233 51.9581 69.8625V72.5625ZM64.4998 60.75C65.9929 60.75 67.2626 60.2584 68.3089 59.2751C69.3552 58.2919 69.8772 57.096 69.8748 55.6875C69.8724 54.279 69.3504 53.0842 68.3089 52.1032C67.2673 51.1222 65.9976 50.6295 64.4998 50.625C63.002 50.6205 61.7335 51.1133 60.6943 52.1032C59.6551 53.0933 59.132 54.288 59.1248 55.6875C59.1176 57.087 59.6408 58.2829 60.6943 59.2751C61.7478 60.2674 63.0163 60.759 64.4998 60.75ZM33.1456 74.25L31.7123 63.45C30.9359 63.1687 30.2049 62.8312 29.5193 62.4375C28.8337 62.0438 28.1612 61.6219 27.5019 61.1719L16.8415 65.3906L6.9873 49.3594L16.2144 42.7781C16.1547 42.3844 16.1248 42.0053 16.1248 41.6408V39.3626C16.1248 38.9959 16.1547 38.6156 16.2144 38.2219L6.9873 31.6406L16.8415 15.6094L27.5019 19.8281C28.1588 19.3781 28.8456 18.9563 29.5623 18.5625C30.279 18.1687 30.9956 17.8312 31.7123 17.55L33.1456 6.75H52.854L54.2873 17.55C55.0637 17.8312 55.7959 18.1687 56.4839 18.5625C57.1719 18.9563 57.8432 19.3781 58.4977 19.8281L69.1581 15.6094L79.0123 31.6406L71.3977 37.125H55.1831C54.347 34.7062 52.854 32.6959 50.704 31.0939C48.554 29.4919 46.0456 28.6898 43.179 28.6875C39.7151 28.6875 36.7588 29.8406 34.3102 32.1469C31.8616 34.4531 30.6373 37.2375 30.6373 40.5C30.6373 43.2 31.4436 45.5625 33.0561 47.5875C34.6686 49.6125 36.7887 51.0188 39.4165 51.8063V74.25H33.1456Z" fill="#1034A6"/>
          </svg>
          <span class="text-2xl text-main">Account Setting</span>
        </div>

        <span class="font-medium mt-4 text-md text-gray-400">You’re a special snowflake and so is your account</span>
      </div>

      <!-- Security and Privacy -->
      <div class="flex flex-col p-5 w-full border border-gray-400 text-center justify-center shadow-sm rounded-2xl">
        <div class="flex flex-col gap-2 text-center justify-center">
          <svg class="w-16 h-16 place-self-center" xmlns="http://www.w3.org/2000/svg" width="86" height="81" viewBox="0 0 86 81" fill="none">
            <path d="M42.9997 74.25C34.6983 72.2813 27.8446 67.7948 22.4385 60.7905C17.0325 53.7863 14.3306 46.0103 14.333 37.4625V16.875L42.9997 6.75L71.6663 16.875V37.4625C71.6663 46.0125 68.9645 53.7896 63.5608 60.7939C58.1572 67.7981 51.3035 72.2835 42.9997 74.25ZM42.9997 67.1625C48.7927 65.475 53.6302 62.1416 57.5122 57.1624C61.3941 52.1831 63.6636 46.629 64.3205 40.5H42.9997V13.9219L21.4997 21.5156V38.9813C21.4997 39.375 21.5594 39.8813 21.6788 40.5H42.9997V67.1625Z" fill="#1034A6"/>
          </svg>
          <span class="text-2xl text-main">Security and Privacy</span>
        </div>

        <span class="font-medium mt-4 text-md text-gray-400">All you can self serve problem solving</span>
      </div>

      <!-- Transaction List -->
      <div class="flex flex-col p-5 w-full border border-gray-400 text-center justify-center shadow-sm rounded-2xl">
        <div class="flex flex-col gap-2 text-center justify-center">
          <svg class="w-16 h-16 place-self-center" xmlns="http://www.w3.org/2000/svg" width="86" height="81" viewBox="0 0 86 81" fill="none">
            <mask id="mask0_2_2265" style="mask-type:luminance" maskUnits="userSpaceOnUse" x="8" y="8" width="70" height="65">
              <path d="M69.875 10.125H16.125C14.6995 10.125 13.3323 10.6584 12.3243 11.6078C11.3163 12.5572 10.75 13.8448 10.75 15.1875V65.8125C10.75 67.1552 11.3163 68.4428 12.3243 69.3922C13.3323 70.3416 14.6995 70.875 16.125 70.875H69.875C71.3005 70.875 72.6677 70.3416 73.6757 69.3922C74.6837 68.4428 75.25 67.1552 75.25 65.8125V15.1875C75.25 13.8448 74.6837 12.5572 73.6757 11.6078C72.6677 10.6584 71.3005 10.125 69.875 10.125Z" fill="white" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M37.6247 52.3125L46.583 59.0625L60.9163 42.1875M25.083 25.3125H60.9163M25.083 38.8125H39.4163" stroke="black" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            </mask>
            <g mask="url(#mask0_2_2265)">
              <path d="M0 0H86V81H0V0Z" fill="#1034A6"/>
            </g>
          </svg>
          <span class="text-2xl text-main">Transaction List</span>
        </div>

        <span class="font-medium mt-4 text-md text-gray-400">Make sure your transaction has been detected</span>
      </div>

      <!-- Community -->
      <div class="flex flex-col p-5 w-full border border-gray-400 text-center justify-center shadow-sm rounded-2xl">
        <div class="flex flex-col gap-2 text-center justify-center">
          <svg class="w-16 h-16 place-self-center" xmlns="http://www.w3.org/2000/svg" width="86" height="81" viewBox="0 0 86 81" fill="none">
            <path d="M34.4244 30.7034C36.5916 28.2329 39.8725 26.6534 43.5447 26.6534C47.2169 26.6534 50.4978 28.2329 52.665 30.7034C54.0919 32.3328 54.9974 34.3107 55.276 36.4064C55.5546 38.5021 55.1947 40.6292 54.2384 42.5396C53.2821 44.45 51.7688 46.0649 49.875 47.1959C47.9812 48.327 45.785 48.9275 43.5426 48.9275C41.3001 48.9275 39.1039 48.327 37.2101 47.1959C35.3163 46.0649 33.803 44.45 32.8467 42.5396C31.8904 40.6292 31.5306 38.5021 31.8092 36.4064C32.0878 34.3107 32.9933 32.3328 34.4201 30.7034M59.6654 37.7909C59.6654 35.2313 58.9946 32.8175 57.8078 30.7034H75.7947C77.5054 30.7034 79.146 31.3435 80.3556 32.4827C81.5652 33.622 82.2447 35.1672 82.2447 36.7784V38.8034C82.2447 45.2308 77.0589 51.812 67.9902 54.1286C67.0583 52.5519 65.6959 51.2384 64.044 50.3241C62.3921 49.4098 60.5107 48.9279 58.5947 48.9284H54.5097C56.1396 47.5081 57.4395 45.7852 58.3275 43.8684C59.2156 41.9516 59.6726 39.8823 59.6697 37.7909M58.5947 52.9784C59.4424 52.9763 60.2821 53.132 61.0657 53.4365C61.8493 53.741 62.5612 54.1884 63.1606 54.753C63.76 55.3175 64.235 55.9881 64.5584 56.7261C64.8817 57.4641 65.047 58.255 65.0447 59.0534V61.0784C65.0447 69.061 57.0467 77.2784 43.5447 77.2784C30.0427 77.2784 22.0447 69.061 22.0447 61.0784V59.0534C22.0425 58.255 22.2077 57.4641 22.5311 56.7261C22.8544 55.9881 23.3294 55.3175 23.9288 54.753C24.5282 54.1884 25.2402 53.741 26.0237 53.4365C26.8073 53.132 27.6471 52.9763 28.4947 52.9784H58.5947ZM4.84473 38.8034C4.84473 45.2308 10.0305 51.812 19.0992 54.1286C20.0312 52.5519 21.3936 51.2384 23.0455 50.3241C24.6974 49.4098 26.5787 48.9279 28.4947 48.9284H32.5797C30.9499 47.5081 29.65 45.7852 28.7619 43.8684C27.8739 41.9516 27.4169 39.8823 27.4197 37.7909C27.4197 35.2313 28.0905 32.8175 29.2816 30.7034H11.2947C9.58408 30.7034 7.9435 31.3435 6.73389 32.4827C5.52428 33.622 4.84473 35.1672 4.84473 36.7784V38.8034ZM38.1697 15.5159C38.1697 12.5621 36.9239 9.7292 34.7063 7.64052C32.4886 5.55183 29.4809 4.37842 26.3447 4.37842C23.2085 4.37842 20.2008 5.55183 17.9832 7.64052C15.7656 9.7292 14.5197 12.5621 14.5197 15.5159C14.5197 18.4698 15.7656 21.3026 17.9832 23.3913C20.2008 25.48 23.2085 26.6534 26.3447 26.6534C29.4809 26.6534 32.4886 25.48 34.7063 23.3913C36.9239 21.3026 38.1697 18.4698 38.1697 15.5159ZM72.5697 15.5159C72.5697 12.5621 71.3239 9.7292 69.1063 7.64052C66.8886 5.55183 63.8809 4.37842 60.7447 4.37842C57.6085 4.37842 54.6008 5.55183 52.3832 7.64052C50.1656 9.7292 48.9197 12.5621 48.9197 15.5159C48.9197 18.4698 50.1656 21.3026 52.3832 23.3913C54.6008 25.48 57.6085 26.6534 60.7447 26.6534C63.8809 26.6534 66.8886 25.48 69.1063 23.3913C71.3239 21.3026 72.5697 18.4698 72.5697 15.5159Z" fill="#1034A6"/>
          </svg>
          <span class="text-2xl text-main">Community</span>
        </div>

        <span class="font-medium mt-4 text-md text-gray-400">Bringing people together from all over the world</span>
      </div>

      <!-- Location -->
      <div class="flex flex-col p-5 w-full border border-gray-400 text-center justify-center shadow-sm rounded-2xl">
        <div class="flex flex-col gap-2 text-center justify-center">
          <svg class="w-16 h-16 place-self-center" xmlns="http://www.w3.org/2000/svg" width="86" height="81" viewBox="0 0 86 81" fill="none">
            <path d="M43.0003 38.8125C40.6244 38.8125 38.3458 37.9236 36.6658 36.3412C34.9858 34.7589 34.042 32.6128 34.042 30.375C34.042 28.1372 34.9858 25.9911 36.6658 24.4088C38.3458 22.8264 40.6244 21.9375 43.0003 21.9375C45.3762 21.9375 47.6548 22.8264 49.3348 24.4088C51.0148 25.9911 51.9587 28.1372 51.9587 30.375C51.9587 31.483 51.7269 32.5802 51.2767 33.6039C50.8265 34.6276 50.1667 35.5577 49.3348 36.3412C48.503 37.1247 47.5154 37.7462 46.4285 38.1702C45.3417 38.5943 44.1768 38.8125 43.0003 38.8125ZM43.0003 6.75C36.3478 6.75 29.9678 9.23906 25.2637 13.6696C20.5597 18.1001 17.917 24.1093 17.917 30.375C17.917 48.0938 43.0003 74.25 43.0003 74.25C43.0003 74.25 68.0837 48.0938 68.0837 30.375C68.0837 24.1093 65.441 18.1001 60.7369 13.6696C56.0329 9.23906 49.6528 6.75 43.0003 6.75Z" fill="#1034A6"/>
          </svg>
          <span class="text-2xl text-main">Location</span>
        </div>

        <span class="font-medium mt-4 text-md text-gray-400">Make sure your address is correct</span>
      </div>
    </div>
  </section>
</template>