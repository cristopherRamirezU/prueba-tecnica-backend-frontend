<script setup lang="ts">
import { ref, onMounted } from 'vue'
import api from '../services/api'
import { useAuthStore } from '../stores/auth'

const auth = useAuthStore()

const records = ref<any[]>([])
const loading = ref(false)
const error = ref('')

const headers = [
  { title: 'Source ID', key: 'sourceId', sortable: true },
  { title: 'Fecha', key: 'date', sortable: true },
  { title: 'Categoría', key: 'category', sortable: true },
  { title: 'Monto', key: 'amount', sortable: true },
  { title: 'Estado', key: 'status', sortable: true },
  { title: 'Descripción', key: 'description', sortable: false },
]

const loadRecords = async () => {
  try {
    loading.value = true
    const res = await api.get('/records')
    records.value = res.data
  } catch (e) {
    error.value = 'Error cargando records'
  } finally {
    loading.value = false
  }
}

const logout = () => {
  auth.logout()
  window.location.href = '/login'
}

onMounted(loadRecords)
</script>

<template>
  <v-app>
    <!-- TOP BAR -->
    <v-app-bar color="primary" dark>
      <v-app-bar-title>Practica Test</v-app-bar-title>

      <v-spacer />

      <div class="mr-4">{{ auth.user?.email }}</div>
      <v-btn variant="outlined" @click="logout">Salir</v-btn>
    </v-app-bar>

    <!-- SIDEBAR -->
    <v-navigation-drawer permanent>
      <v-list>
        <v-list-item title="Records" />
      </v-list>
    </v-navigation-drawer>

    <!-- MAIN -->
    <v-main>
      <v-container>
        <v-card>
          <v-card-title>
            Registros
            <v-spacer />
            <v-btn color="primary" @click="loadRecords">Refrescar</v-btn>
          </v-card-title>

          <v-card-text>
            <v-alert v-if="error" type="error">{{ error }}</v-alert>

            <!-- 👇 CONTENEDOR CON SCROLL -->
            <div style="max-height: 70vh; overflow-y: auto;">
              <v-data-table
                :headers="headers"
                :items="records"
                :loading="loading"
                item-key="id"
                fixed-header
                hover
                class="elevation-1"
              />
            </div>

          </v-card-text>
        </v-card>
      </v-container>
    </v-main>
  </v-app>
</template>
