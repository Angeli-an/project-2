<script setup>
import { useRouter } from 'vue-router';


const router = useRouter();

const userOrders = () => {
    router.push({name: "orders"})
}
</script>
<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col md:flex-row">
        <aside class="md:w-1/4 bg-white p-6 rounded-lg shadow mr-6">
          <h3 class="text-lg font-bold mb-4">Меню</h3>
          <ul>
            <li>
              <a href="#" class="block py-2 hover:text-indigo-600">Профиль</a>
            </li>
            <li>
              <a href="#" @click="userOrders" class="block py-2 hover:text-indigo-600 font-semibold"
                >История заказов</a
              >
            </li>
            …
          </ul>
        </aside>
      </div>
    </div>
  </div>
</template>
