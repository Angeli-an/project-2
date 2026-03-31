<script setup>
import { getUserOrders } from "@/api/shop/order.api";
import { getStatuses } from "@/api/shop/status.api";
import { getObjectMap } from "@/lib/getObjectMap";
import { onMounted, ref } from "vue";

const orders = ref([]);
const statuses = ref();
const colorStatus = ref();

// const statusClass = (status) => {
//   const map = {
//     pending: "bg-yellow-100 text-yellow-800",
//     processing: "bg-blue-100 text-blue-800",
//     shipped: "bg-purple-100 text-purple-800",
//     delivered: "bg-green-100 text-green-800",
//     cancelled: "bg-red-100 text-red-800",
//   };
//   return map[status] || "";
// };

const getStatusClass = (id) =>
  `bg-${colorStatus.value[id]}-100 text-${colorStatus.value[id]}-800`;

const formatDate = (dateIn) => {
  const date = new Date(dateIn);
  let month = date.getMonth() + 1;
  month = month < 10 ? `0${month}` : month;

  return `${date.getDate()}.${month}.${date.getFullYear()}`;
};

// const getStatusTitle = (id) => {
//     if (statuses.value.length) {
//       const data = statuses.value.filter(val => val.id === id);
//       if (data.length) {
//         return data[0].title
//       }
//     }
// }

onMounted(async () => {
  const responseStatuses = await getStatuses();
  if (responseStatuses) {
    statuses.value = getObjectMap(responseStatuses);
    colorStatus.value = getObjectMap(
      responseStatuses.map((val) => {
        if (val?.meta) {
          val.meta = JSON.parse(val.meta);
          // console.log(val);
        }
        return val;
      }),
      "color",
    );
  }

  const responseOrders = await getUserOrders();
  orders.value = responseOrders.data;
});
</script>
<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-2xl font-bold mb-6">Мои заказы</h1>

      <div v-if="orders.length === 0" class="text-center py-12">
        <p>У вас пока нет заказов.</p>
      </div>

      <div v-else>
        <div
          v-for="order in orders"
          :key="order.id"
          class="bg-white p-6 rounded-lg shadow mb-6"
        >
          <div class="flex justify-between items-start">
            <div>
              <h3 class="text-lg font-semibold">Заказ #{{ order.id }}</h3>
              <p class="text-gray-600">
                Дата: {{ formatDate(order.created_at) }}
              </p>
            </div>
            <span
              :class="getStatusClass(order.status_id)"
              class="px-3 py-1 rounded-full text-sm"
            >
              {{ statuses[order.status_id] }}
            </span>
          </div>

          <div class="mt-4">
            <p class="font-bold">Количество товаров: {{ order.amount }}</p>
            <p class="font-bold">Сумма: {{ order.total }} ₽</p>
            <div class="mt-2 flex space-x-2">
              <button
                @click="
                  $router.push({
                    name: 'order-view',
                    params: {
                      id: order.id,
                    },
                  })
                "
                class="text-indigo-600 hover:underline"
              >
                Детали
              </button>
              <button class="text-gray-600 hover:underline">Повторить</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
