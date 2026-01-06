<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const error = ref('')

const auth = useAuthStore()
const router = useRouter()

const submit = async () => {
  try {
    const ok = await auth.login(email.value, password.value)
    console.log('LOGIN OK, REDIRIGIENDO...')

    if (ok) {
      router.push('/records')
    }
  } catch (e) {
    console.error(e)
    error.value = 'Credenciales inválidas'
  }
}

</script>

<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-card width="400">
      <v-card-title>Login</v-card-title>
      <v-card-text>
        <v-text-field label="Email" v-model="email" />
        <v-text-field label="Password" type="password" v-model="password" />

        <v-alert v-if="error" type="error">{{ error }}</v-alert>
      </v-card-text>

      <v-card-actions>
        <v-btn color="primary" block @click="submit">Ingresar</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>
