<script setup>
import { createUserOrder } from "@/api/shop/order.api";
import { getIdAliasStatus } from "@/api/shop/status.api";
import { useAppStore } from "@/stores/store.app";
import { onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const statusId = ref();

const order = ref({
  customer: "",
  address: "",
  paymentMethod: "card",
});

const createOrder = async () => {
  try {
    // 'status_id', 'meta'
    const formData = new FormData();
    formData.append("status_id", statusId.value);
    formData.append("meta", JSON.stringify(order.value));

    const response = await createUserOrder(formData);

    if (response) {
      router.push({ name: "orders" });
    }
  } catch (e) {
    const app = useAppStore();
    app.setFlash(e.data.message);
    router.push({ name: "catalog" });
  }
};

onMounted(async () => {
  statusId.value = await getIdAliasStatus("new");
});
</script>
<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8 max-w-3xl">
      <h1 class="text-2xl font-bold mb-6">Создать заказ</h1>

      <div class="mb-4">
        <div class="form-group">
          <label class="form-label">Клиент</label>
          <input
            v-model.trim="order.customer"
            type="text"
            class="form-control"
            placeholder="Enter name customer..."
          />
        </div>
      </div>
      <div class="mb-4">
        <label class="block text-gray-700 mb-2">Адрес доставки</label>
        <textarea
          v-model="order.address"
          class="w-full p-2 border rounded-lg"
          required
        ></textarea>
      </div>

      <div class="mb-6">
        <label class="block text-gray-700 mb-2">Метод оплаты</label>
        <select
          v-model="order.paymentMethod"
          class="w-full p-2 border rounded-lg"
          required
        >
          <option value="card">Картой онлайн</option>
          <option value="cash">Наличные</option>
        </select>
      </div>

      <button
        @click="createOrder"
        class="bg-indigo-600 text-white px-6 py-3 rounded-lg"
      >
        Создать заказ
      </button>
    </div>
  </div>
</template>
