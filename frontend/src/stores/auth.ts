import { defineStore } from 'pinia'
import api from '../services/api'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || '',
    user: null as null | { email: string },
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async login(email: string, password: string) {
      console.log('LOGIN FRONT → enviando a backend:', email, password)

      const res = await api.post('/auth/login', { email, password })

      console.log('RESPUESTA BACKEND →', res.data)

      this.token = res.data.access_token
      localStorage.setItem('token', this.token)

      this.user = { email }

      return true
    },

    logout() {
      this.token = ''
      this.user = null
      localStorage.removeItem('token')
    },
  },
})
