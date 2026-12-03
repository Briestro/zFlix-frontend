<template>
  <div class="auth-page">
    <div class="auth-card">
      <div class="auth-logo">z<span>Flix</span></div>
      <h2 class="auth-title">Create Account</h2>
      <p class="auth-sub">Join zFlix and start exploring movies.</p>

      <form class="auth-form" @submit.prevent="handleRegister">
        <div class="form-group">
          <label>Email</label>
          <input v-model="form.email" type="email" class="form-control" placeholder="you@example.com" required autocomplete="email" />
        </div>
        <div class="form-group">
          <label>Password</label>
          <div class="pw-wrap">
            <input v-model="form.password" :type="showPw ? 'text' : 'password'" class="form-control" placeholder="Min. 8 characters" required minlength="8" autocomplete="new-password" />
            <button type="button" class="pw-toggle" @click="showPw = !showPw">{{ showPw ? '🙈' : '👁️' }}</button>
          </div>
        </div>
        <div class="form-group">
          <label>Confirm Password</label>
          <div class="pw-wrap">
            <input v-model="form.confirm" :type="showPw2 ? 'text' : 'password'" class="form-control" placeholder="Repeat password" required autocomplete="new-password" />
            <button type="button" class="pw-toggle" @click="showPw2 = !showPw2">{{ showPw2 ? '🙈' : '👁️' }}</button>
          </div>
          <span v-if="form.confirm && form.password !== form.confirm" class="field-error">Passwords do not match</span>
        </div>
        <button type="submit" class="btn btn-red w-full" :disabled="loading || (form.confirm && form.password !== form.confirm)">
          {{ loading ? 'Creating account…' : 'Create Account' }}
        </button>
      </form>

      <p class="auth-footer">
        Already have an account?
        <router-link to="/login" class="auth-link">Sign in here</router-link>
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'
import { notyf } from '../notyf'

const router = useRouter()
const form = ref({ email: '', password: '', confirm: '' })
const loading = ref(false)
const showPw = ref(false)
const showPw2 = ref(false)

const handleRegister = async () => {
  if (form.value.password !== form.value.confirm) {
    notyf.error('Passwords do not match')
    return
  }
  loading.value = true
  try {
    await api.post('/users/register', {
      email: form.value.email,
      password: form.value.password
    })
    notyf.success('Account created! Please sign in.')
    router.push('/login')
  } catch (err) {
    const msg = err.response?.data?.message || err.response?.data?.error || 'Registration failed'
    notyf.error(msg)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex; align-items: center; justify-content: center;
  padding: 100px 24px 40px;
  background: radial-gradient(ellipse at 50% 0%, rgba(229,9,20,0.05) 0%, transparent 60%);
}
.auth-card {
  width: 100%; max-width: 420px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 44px;
}
@media (max-width: 480px) {
  .auth-card { padding: 32px 24px; }
}
.auth-logo {
  font-family: var(--font-display);
  font-size: 2.2rem; letter-spacing: 0.05em;
  color: var(--white); text-align: center; margin-bottom: 28px;
}
.auth-logo span { color: var(--red); }
.auth-title {
  font-family: var(--font-display);
  font-size: 1.8rem; letter-spacing: 0.05em;
  color: var(--white); margin-bottom: 8px;
}
.auth-sub { font-size: 14px; color: var(--muted); margin-bottom: 28px; }
.auth-form { display: flex; flex-direction: column; gap: 18px; margin-bottom: 20px; }
.w-full { width: 100%; justify-content: center; padding: 13px; font-size: 15px; }
.pw-wrap { position: relative; }
.pw-toggle {
  position: absolute; right: 12px; top: 50%; transform: translateY(-50%);
  background: none; border: none; cursor: pointer; font-size: 16px;
}
.field-error { font-size: 12px; color: var(--red); margin-top: 4px; }
.auth-footer { font-size: 13px; color: var(--muted); text-align: center; margin-top: 12px; }
.auth-link { color: var(--red); font-weight: 600; }
.auth-link:hover { text-decoration: underline; }
</style>
