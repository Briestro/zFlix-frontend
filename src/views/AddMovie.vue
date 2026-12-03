<template>
  <div class="add-movie-page">
    <div class="page-container">
      <div class="add-header">
        <button class="back-btn" @click="$router.back()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
          Back
        </button>
        <div class="admin-badge-wrap">
          <span class="admin-chip">ADMIN</span>
          <h1 class="section-title" style="margin-bottom:0">Add New <span>Movie</span></h1>
        </div>
        <p class="page-sub">Fill in the details to add a movie to the catalog.</p>
      </div>

      <div class="form-card">
        <form @submit.prevent="handleSubmit" class="movie-form">
          <div class="form-row">
            <div class="form-group">
              <label>Title *</label>
              <input v-model="form.title" type="text" class="form-control" placeholder="e.g. The Dark Knight" required />
            </div>
            <div class="form-group">
              <label>Director *</label>
              <input v-model="form.director" type="text" class="form-control" placeholder="e.g. Christopher Nolan" required />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Year *</label>
              <input v-model.number="form.year" type="number" class="form-control" placeholder="e.g. 2024" min="1900" :max="currentYear" required />
            </div>
            <div class="form-group">
              <label>Genre *</label>
              <input v-model="form.genre" type="text" class="form-control" placeholder="e.g. Action, Drama, Sci-Fi" required />
            </div>
          </div>
          <div class="form-group">
            <label>Description *</label>
            <textarea v-model="form.description" class="form-control" placeholder="Write a brief synopsis of the movie…" rows="5" required></textarea>
          </div>

          <div class="form-actions">
            <button type="button" class="btn btn-outline" @click="resetForm">Clear Form</button>
            <button type="submit" class="btn btn-red" :disabled="loading">
              <svg v-if="!loading" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
              <span>{{ loading ? 'Adding Movie…' : 'Add Movie' }}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'
import { notyf } from '../notyf'

const router = useRouter()
const currentYear = new Date().getFullYear()
const loading = ref(false)

const defaultForm = () => ({ title: '', director: '', year: currentYear, description: '', genre: '' })
const form = ref(defaultForm())

const resetForm = () => { form.value = defaultForm() }

const handleSubmit = async () => {
  loading.value = true
  try {
    await api.post('/movies/addMovie', form.value)
    notyf.success('Movie added to the catalog!')
    router.push('/movies')
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to add movie')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.add-movie-page {
  padding-top: 68px;
  min-height: 100vh;
  padding-bottom: 80px;
}
.page-container { max-width: 860px; }
.add-header { padding: 48px 0 32px; }
.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  color: var(--muted);
  font-family: var(--font-body);
  font-size: 14px;
  cursor: pointer;
  margin-bottom: 20px;
  transition: color 0.2s;
}
.back-btn:hover { color: var(--white); }
.admin-badge-wrap { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
.admin-chip {
  background: var(--red);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 2px;
  letter-spacing: 0.1em;
}
.page-sub { color: var(--muted); font-size: 14px; }

.form-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 40px;
}
.movie-form { display: flex; flex-direction: column; gap: 22px; }
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  padding-top: 8px;
}
textarea.form-control { resize: vertical; }

@media (max-width: 600px) {
  .form-row { grid-template-columns: 1fr; }
  .form-card { padding: 24px; }
}
</style>
