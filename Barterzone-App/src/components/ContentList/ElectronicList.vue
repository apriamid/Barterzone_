<script setup>
</script>

<template>
  <div class="flex flex-col py-6 gap-4 px-10 mx-8 justify-center mt-10 text-center border border-gray-200 rounded-lg shadow">
    <div class="flex justify-start ">
      <span class="text-2xl font-medium">Household Electronics</span>
    </div>
    
    <div class="grid grid-cols-5 gap-10">
      <div v-for="i in 5" :key="i" class="w-full max-w-xs border border-gray-200 rounded-xl shadow">
        <img class="rounded-t-xl" src="https://images.unsplash.com/photo-1640268296919-d105766cb6b1?q=80&w=2728&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="product image" />
        <div class="px-5 pb-5 mt-4">
            <h2 class="text-xl text-start tracking-tight">Mechanical Keyboard</h2>
            <div class="flex items-center mt-4 mb-5">
                <div class="flex items-center space-x-1 rtl:space-x-reverse">
                    <svg xmlns="http://www.w3.org/2000/svg" class="place-content-center w-5  h-5  text-main" width="1em" height="1em" viewBox="0 0 24 24"><circle cx="12" cy="9.5" r="1.5" fill="currentColor"/><path fill="currentColor" d="M12 2a8 8 0 0 0-8 7.92c0 5.48 7.05 11.58 7.35 11.84a1 1 0 0 0 1.3 0C13 21.5 20 15.4 20 9.92A8 8 0 0 0 12 2m0 11a3.5 3.5 0 1 1 3.5-3.5A3.5 3.5 0 0 1 12 13"/></svg>
                </div>
                <span class="text-xs rounded ms-2">Jakarta Barat</span>
            </div>
            <div class="flex items-center justify-between">
                <div class="flex items-center mt-2.5">
                    <div class="flex items-center space-x-1 rtl:space-x-reverse b">
                        <svg class="w-4 h-4 text-yellow-300 place-self-center" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 22 20">
                            <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
                        </svg>
                    </div>
                    <span class="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded ms-3">5.0</span>
                </div>
                <button class="text-sm px-5 py-2.5 text-center "> 
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 stroke-1 text-gray-600 hover:text-main" width="1em" height="1em" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9h8m-8 3h8m-8 3h3m10-3a9 9 0 0 1-13.815 7.605L3 21l1.395-4.185A9 9 0 1 1 21 12"/></svg>
                </button>
              
            </div>
        </div>
      </div>
    </div>

  </div>
</template>