import { reactive, computed } from 'vue'

// Reactive auth state — Vue can track this unlike localStorage reads
const state = reactive({
  token: localStorage.getItem('token') || null,
  user: (() => {
    try { return JSON.parse(localStorage.getItem('user')) } catch { return null }
  })()
})

export const authStore = {
  state,
  setAuth(token, user) {
    state.token = token
    state.user = user
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
  },
  clearAuth() {
    state.token = null
    state.user = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },
  get isLoggedIn() { return !!state.token },
  get isAdmin() { return state.user?.isAdmin === true },
  get userEmail() { return state.user?.email || '' }
}
