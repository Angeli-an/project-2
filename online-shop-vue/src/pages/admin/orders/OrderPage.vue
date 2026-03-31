<script setup>
import { ref } from 'vue';

const orders = ref([
  {
    id: 1,
    customer: { name: 'Иван Петров' },
    total: 12000,
    status: 'processing',
    createdAt: new Date()
  },
  {
    id: 2,
    customer: { name: 'Мария Сидорова' },
    total: 8500,
    status: 'delivered',
    createdAt: new Date()
  }
]);

const statusClass = (status) => {
  const map = {
    pending: 'text-yellow-600',
    processing: 'text-blue-600',
    shipped: 'text-purple-600',
    delivered: 'text-green-600',
    cancelled: 'text-red-600'
  };
  return map[status] || '';
};

const formatDate = (date) => new Date(date).toLocaleDateString();

const editStatus = (order) => {
  // router.push(`/admin/orders/${order.id}/edit-status`);
  console.log('Редактировать статус заказа:', order.id);
};
</script>
<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-2xl font-bold mb-6">Управление заказами</h1>

      <div class="overflow-x-auto bg-white rounded-lg shadow">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th>ID</th>
              <th>Клиент</th>
              <th>Сумма</th>
              <th>Статус</th>
              <th>Дата</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="order in orders" :key="order.id">
              <td>{{ order.id }}</td>
              <td>{{ order.customer.name }}</td>
              <td>{{ order.total }} ₽</td>
              <td>
                <span :class="statusClass(order.status)">{{ order.status }}</span>
              </td>
              <td>{{ formatDate(order.createdAt) }}</td>
              <td>
                <button @click="editStatus(order)" class="text-indigo-600 hover:underline">
                  Изменить статус
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
