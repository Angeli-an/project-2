<script setup>
import { getCategories } from "@/api/admin/category.api";
import {
  createProduct,
  getProducts,
  updateProduct,
} from "@/api/admin/product.api";
import { onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getObjectMap } from "@/lib/getObjectMap";
import {
  createStatus,
  getStatuses,
  updateStatus,
} from "@/api/admin/status.api";

// import router from '@/router';
const router = useRouter();
const route = useRoute();
const statusModel = ref({
  title: "",
  alias: "",
  meta: null,
  statusId: null,
});
const responseError = ref(false);

const reset = () => {
  statusModel.value.title = "";
};
const back = () => {
  router.push({ name: "statuses" });
};

const submit = async () => {
  if (statusModel.value.title && statusModel.value.title.length) {
    const formData = new FormData();
    formData.append("title", statusModel.value.title);
    formData.append("alias", statusModel.value.alias);
    // const meta = statusModel.value.meta;
    // if (meta && typeof meta === "object") {
    //   formData.append("meta", JSON.stringify(meta));
    // }
    formData.append("meta", statusModel.value.meta);

    const response = await (async () => {
      if (statusModel.value.statusId) {
        //update\
        return await updateStatus(statusModel.value.statusId, formData);
      } else {
        // create
        return await createStatus(formData);
      }
    })();
    if (response) {
      router.push({ name: "statuses" });
    }
  }
};

onMounted(async () => {
  if (route.params?.id) {
    statusModel.value.statusId = route.params.id;
    const response = await getStatuses(statusModel.value.statusId);

    if (response) {
      statusModel.value = {
        ...statusModel.value,
        ...response,
      };
    } else {
      responseError.value = true;
    }
  }
});
</script>
<template>
  <div class="card card-primary">
    <div class="card-header">
      <h3 class="text-lg font-medium text-gray-800">
        <span v-if="statusModel.statusId">Редактирование статуса</span>
        <span v-else>Создание статуса</span>
      </h3>
    </div>
    <div class="card-body">
      <div class="form-group">
        <label class="form-label">Title</label>
        <input
          v-model.trim="statusModel.title"
          type="text"
          class="form-control"
          placeholder="Enter title status..."
        />
      </div>

      <div class="form-group">
        <label class="form-label">Alias</label>
        <input
          v-model.trim="statusModel.alias"
          type="text"
          class="form-control"
          placeholder="Enter title status..."
        />
      </div>

      <div class="form-group">
        <label class="form-label">Meta</label>
        <textarea
          v-model.trim="statusModel.meta"
          class="form-control"
          placeholder="Enter meta information..."
        ></textarea>
      </div>

      <div class="flex gap-2">
        <button @click="back" class="btn btn-info">Back</button>
        <button @click="submit" class="btn btn-primary">Submit</button>
        <button @click="reset" class="btn btn-secondary">Reset</button>
      </div>
    </div>
    <div v-if="responseError" class="p-5 bg-red-800 text-gray-200 m-3">
      Ошибка запроса на сервер
    </div>
  </div>
</template>
