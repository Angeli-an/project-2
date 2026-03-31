<script setup>
import { ref } from 'vue';

import { useRoute } from 'vue-router';

const route = useRoute();

const orderId = ref(route.params.id || 1); // Пример
const currentStatus = ref('processing');
const newStatus = ref('');
const comment = ref('');

const updateStatus = () => {
  console.log('Обновление статуса заказа:', {
    orderId: orderId.value,
    newStatus: newStatus.value,
    comment: comment.value
  });
};

const cancel = () => {
  // router.go(-1);
  console.log('Отмена');
};
</script>
<template>
  <div class="min-h-screen bg-gray-50">    
    <div class="container mx-auto px-4 py-8 max-w-2xl">
      <h1 class="text-2xl font-bold mb-6">Изменить статус заказа #{{ orderId }}</h1>

      <form @submit.prevent="updateStatus">
        <div class="mb-6">
          <label class="block text-gray-700 mb-2">Текущий статус</label>
          <p class="text-lg font-semibold">{{ currentStatus }}</p>
        </div>

        <div class="mb-6">
          <label class="block text-gray-700 mb-2">Новый статус</label>
          <select v-model="newStatus" class="w-full p-2 border rounded-lg" required>
            <option value="pending">Ожидание</option>
            <option value="processing">Обработка</option>
            <option value="shipped">Отправлен</option>
            <option value="delivered">Доставлен</option>
            <option value="cancelled">Отменён</option>
          </select>
        </div>

        <div class="mb-6">
          <label class="block text-gray-700 mb-2">Комментарий (опционально)</label>
          <textarea
            v-model="comment"
            class="w-full p-2 border rounded-lg"
            placeholder="Дополнительная информация..."
          ></textarea>
        </div>

        <div class="flex space-x-4">
          <button type="submit" class="bg-green-600 text-white px-6 py-3 rounded-lg">
            Сохранить
          </button>
          <button type="button" @click="cancel" class="bg-gray-600 text-white px-6 py-3 rounded-lg">
            Отмена
          </button>
        </div>
      </form>
    </div>
  </div>
</template>