<script setup>
import { onMounted, provide, ref, watch } from "vue";
import SignIn from "./../components/SignIn.vue";
import SignUp from "../components/SignUp.vue";
import { useUserStore } from "@/stores/store.user";
import { useRouter } from "vue-router";
import { useCartStore } from "@/stores/store.cart";
import { useAppStore } from "@/stores/store.app";

const router = useRouter();
const app = useAppStore();
const userStore = useUserStore();
const cartStore = useCartStore();
const modalLogin = ref(false);
const modalRegister = ref(false);
const message = ref();
const isMessage = ref(false);

const loginClose = () => (modalLogin.value = false);
const registerClose = () => (modalRegister.value = false);
const changeInUpModal = (isRegister, isLogin) => {
  modalLogin.value = isLogin;
  modalRegister.value = isRegister;
};

provide("userLoginRegister", {
  loginClose,
  registerClose,
  changeInUpModal,
});
provide("loginClose");
provide("registerClose");

watch(
  () => userStore.isAuthenticated,
  async (val) => {
    if (val) {
      await cartStore.getCart();
    }
  },
  {
    immediate: true,
  },
);

watch(
  () => app.hasFlash,
  (newValue) => {
    if (newValue) {
      isMessage.value = true;
      message.value = app.getFlash();
      setTimeout(() => (isMessage.value = false), 2000);
    }
  },
  {
    immediate: true,
  },
);

onMounted(async () => {
  if (userStore.isAuthenticated) {
    await cartStore.getCart();
  }
});
</script>
<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow">
      <div
        class="container mx-auto px-4 py-4 flex justify-between items-center"
      >
        <h1 class="text-xl font-bold text-indigo-600">ShopName</h1>
        <nav>
          <ul class="flex space-x-6">
            <li>
              <a
                href="/"
                class="font-medium text-gray-700 hover:text-indigo-600"
                >Главная</a
              >
            </li>
            <li>
              <a
                href="/catalog"
                class="font-medium text-gray-700 hover:text-indigo-600"
                >Каталог</a
              >
            </li>
            <li v-if="userStore.isAuthenticated">
              <a
                href=""
                class="font-medium text-gray-700 hover:text-indigo-600"
                @click.stop.prevent="router.push({ name: 'cart' })"
                >Корзина</a
              >
            </li>
            <li v-if="userStore.isAuthenticated">
              <a
                href=""
                @click.stop.prevent="router.push({ name: 'account' })"
                class="font-medium text-gray-700 hover:text-indigo-600"
                >Профиль</a
              >
            </li>
            <li v-if="!userStore.isAuthenticated">
              <a
                href=""
                class="font-medium text-gray-700 hover:text-indigo-600"
                @click.prevent.stop="modalLogin = true"
                >Вход</a
              >
            </li>
            <li v-if="userStore.isAuthenticated">
              <a
                href=""
                class="font-medium text-gray-700 hover:text-indigo-600"
                @click.prevent.stop="userStore.logout()"
                >Выход ({{ userStore.userData?.login }})</a
              >
            </li>
          </ul>
        </nav>
      </div>
    </header>

    <main class="p-4">
      <div v-if="isMessage" class="alert alert-info my-5">
        <svg
          class="w-5 h-5 shrink-0"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          ></path>
        </svg>
        <div><strong>Info!</strong> {{ message }}.</div>
      </div>
      <RouterView></RouterView>
    </main>
    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-8 mt-12">
      <div class="container mx-auto px-4 text-center">
        <p>&copy; 2026 ShopName. Все права защищены.</p>
      </div>
    </footer>
  </div>
  <sign-in v-if="modalLogin"></sign-in>
  <sign-up v-if="modalRegister"></sign-up>
</template>
