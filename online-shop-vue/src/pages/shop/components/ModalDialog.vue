<script setup>
import { Teleport } from 'vue';

defineProps({
  isOpen: Boolean,
  orderId: {
    type: [String, Number],
    default: '—'
  }
});

const emit = defineEmits(['close']);

const closeModal = () => {
  emit('close');
};
</script>
<template>
  <Teleport to="body">
    <div
      v-if="isOpen"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click="closeModal"
    >
      <div class="bg-white rounded-lg shadow-lg w-full max-w-md p-8 text-center relative" @click.stop>
        <!-- Иконка успеха -->
        <div class="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
          <svg class="h-10 w-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>

        <h2 class="text-2xl font-bold text-gray-800 mb-2">Заказ оформлен!</h2>
        <p class="text-gray-600 mb-6">
          Ваш заказ №{{ orderId }} успешно создан. Мы свяжемся с вами в ближайшее время.
        </p>

        <button
          @click="closeModal"
          class="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
        >
          Продолжить покупки
        </button>
      </div>
    </div>
  </Teleport>
</template>
