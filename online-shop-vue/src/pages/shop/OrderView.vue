<script setup>
import { getCategories } from "@/api/shop/category.api";
import { getUserOrders } from "@/api/shop/order.api";
import { getProducts } from "@/api/shop/product.api";
import { getStatuses } from "@/api/shop/status.api";
import { getObjectMap } from "@/lib/getObjectMap";
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";

const route = useRoute();
const order = ref();
const products = ref();
const statuses = ref();
const colorStatus = ref();

const getStatusClass = (id) =>
  `bg-${colorStatus.value[id]}-100 text-${colorStatus.value[id]}-800`;

/**
 * {
	"0": {
		"id": 2,
		"amount": 6,
		"total": "6000.00",
		"status_id": 1,
		"meta": {
			"address": "1",
			"customer": "1",
			"paymentMethod": "card"
		},
		"created_at": "2026-03-11 20:55:59",
		"items": [
			{
				"id": 1,
				"order_id": 2,
				"product_id": 11,
				"amount": 1,
				"total": "1000.00"
			},
			{
				"id": 2,
				"order_id": 2,
				"product_id": 2,
				"amount": 3,
				"total": "3000.00"
			},
			{
				"id": 3,
				"order_id": 2,
				"product_id": 1,
				"amount": 1,
				"total": "1000.00"
			},
			{
				"id": 4,
				"order_id": 2,
				"product_id": 8,
				"amount": 1,
				"total": "1000.00"
			}
		]
	}
}
 * 
 */
const formatDate = (date) => new Date(date).toLocaleDateString();

const loadData = async () => {
  const orderId = route.params.id;
  const response = await getUserOrders(orderId);
  const data = response.data[0];
  order.value = data;
  console.log(data);

  if ("items" in data) {
    const items = data.items;
    console.log(items);
    const _products = [];

    for (const index in items) {
      const responseProduct = await getProducts(items[index].product_id);
      if (responseProduct) {
        // console.log(responseProduct.data[0]);
        const responseCategory = await getCategories(
          responseProduct.data[0].category_id,
        );
        responseProduct.data[0].categoryTitle =
          responseCategory.data[0].meta.title;
        _products.push(responseProduct.data[0]);
      }
    }
    console.log(_products);

    const responseStatuses = await getStatuses();
    if (responseStatuses) {
      statuses.value = getObjectMap(responseStatuses);
      colorStatus.value = getObjectMap(
        responseStatuses.map((val) => {
          if (val?.meta) {
            val.meta = JSON.parse(val.meta);
          }
          return val;
        }),
        "color",
      );
    }
  }
};
onMounted(async () => {
  await loadData();
});
</script>
<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8 max-w-5xl" v-if="order">
      <!-- Заголовок -->
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-gray-800">Заказ #{{ order.id }}</h1>
        <button
          @click="$router.push({ name: 'orders' })"
          class="text-gray-600 hover:text-indigo-600"
        >
          &larr; Назад
        </button>
      </div>

      <!-- Статус и основная информация -->
      <div v-if="false" class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div class="bg-white p-6 rounded-lg shadow">
          <h2 class="text-lg font-semibold text-gray-700">Статус</h2>
          <span
            :class="statusClass(order.status)"
            class="text-lg3 py-1 rounded-full"
          >
            {{ order.statusText }}
          </span>
        </div>

        <div class="bg-white p-6 rounded-lg shadow">
          <h2 class="text-lg font-semibold text-gray-700">Дата</h2>
          <p class="text-gray-600">{{ formatDate(order.createdAt) }}</p>
        </div>

        <div class="bg-white p-6 rounded-lg shadow">
          <h2 class="text-lg font-semibold text-gray-700">Общая сумма</h2>
          <p class="text-xl font-bold text-indigo-600">{{ order.total }} ₽</p>
        </div>
      </div>
      <!-- Состав заказа -->
      <div v-if="false" class="bg-white p-6 rounded-lg shadow mb-8">
        <h2 class="text-xl font-bold mb-6">Состав заказа</h2>
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th>Товар</th>
                <th>Цена</th>
                <th>Количество</th>
                <th>Сумма</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr v-for="item in order.items" :key="item.productId">
                <td>
                  <div class="flex items-center">
                    <img
                      :src="item.image || '/placeholder.jpg'"
                      :alt="item.title"
                      class="w-12 h-12 object-cover rounded mr-4"
                    />
                    <div>
                      <p class="font-medium">{{ item.title }}</p>
                      <p v-if="item.attributes" class="text-gray-500 text-sm">
                        {{ formatAttributes(item.attributes) }}
                      </p>
                    </div>
                  </div>
                </td>
                <td>{{ item.price }} ₽</td>
                <td>{{ item.quantity }}</td>
                <td class="font-semibold">{{ item.totalPrice }} ₽</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Информация о доставке и оплате -->
      <div v-if="false" class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-white p-6 rounded-lg shadow">
          <h2 class="text-lg font-bold mb-4">Доставка</h2>
          <p>
            <span class="font-semibold">Адрес:</span>
            {{ order.deliveryAddress }}
          </p>
          <p>
            <span class="font-semibold">Метод:</span>
            {{ order.shippingMethod || "Не указан" }}
          </p>
          <p v-if="order.shippingCost">
            <span class="font-semibold">Стоимость:</span>
            {{ order.shippingCost }} ₽
          </p>
        </div>

        <div class="bg-white p-6 rounded-lg shadow">
          <h2 class="text-lg font-bold mb-4">Оплата</h2>
          <p>
            <span class="font-semibold">Метод:</span>
            {{ paymentMethodText(order.paymentMethod) }}
          </p>
          <p>
            <span class="font-semibold">Статус:</span>
            {{ order.paymentStatus || "Не оплачен" }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
