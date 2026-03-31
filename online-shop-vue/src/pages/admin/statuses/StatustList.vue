<script setup>
import { deleteProduct } from "@/api/admin/product.api";
import { deleteStatus, getStatuses } from "@/api/admin/status.api";

import {  onMounted, ref } from "vue";
import { useRouter } from "vue-router";


const router = useRouter();
const statuses = ref([]);


const handleCreate = () => {
  router.push({ name: "status-create" });
};

const getApiStatuses = async () => {
  try {


    const response = await getStatuses();
    //  console.log(response);
      
    
    if (response) {
      statuses.value = response;
    }
  } catch {
    statuses.value = [];
  }
};

const updateStatus = (id) => {
  router.push({ name: "status-update", params: { id } });
};

const deleteStatusItem = async (id) => {
  if (deleteStatus(id)) {
    getApiStatuses();
  }
};

onMounted(async () => {
  
  
  getApiStatuses();
  
});
</script>
<template>
  <div class="card mb-6">
    <div class="card-header">
      <h3 class="text-lg font-medium text-gray-800">Список статусов</h3>
    </div>
    <div class="mb-2 mt-4">
      <button
        class="btn btn-outline-success ml-3 cursor-pointer"
        @click="handleCreate"
      >
        Создать статус
      </button>
    </div>
    <div class="card-body p-0">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>#</th>             
              <th>Название</th>
              <th>Действие</th>
            </tr>
          </thead>
          <tbody v-if="statuses.length">
            <tr v-for="(item, index) in statuses" :key="item.id">
              <td>{{ index + 1 }}</td>              
            
              <td>{{ item.title }}</td>

              <td>
                <div class="flex gap-1">
                  <button
                    @click="updateStatus(item.id)"
                    class="btn btn-sm btn-outline-primary"
                  >
                    Edit
                  </button>
                  <button
                    @click="deleteStatusItem(item.id)"
                    class="btn btn-sm btn-outline-danger"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
          <tbody v-else>
            <tr>
              <td colspan="4">Данные пока отсутствуют</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
