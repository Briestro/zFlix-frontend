<template>
  <div class="movies-page">
    <div class="page-header">
      <div class="page-container">
        <h1 class="section-title">Movie <span>Catalog</span></h1>
        <p class="page-sub">{{ movies.length }} titles available</p>
      </div>
    </div>

    <div class="page-container">
      <!-- Admin Table View -->
      <template v-if="authStore.isAdmin">
        <div class="admin-bar">
          <span class="admin-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
            Admin Dashboard
          </span>
          <router-link to="/addMovie" class="btn btn-red">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
            Add Movie
          </router-link>
        </div>

        <div class="table-wrap" v-if="!loading">
          <table class="movies-table">
            <thead>
              <tr>
                <th>Title</th>
                <th class="hide-sm">Director</th>
                <th class="hide-sm">Year</th>
                <th class="hide-xs">Genre</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="m in movies" :key="m._id">
                <td class="td-title">{{ m.title }}</td>
                <td class="hide-sm">{{ m.director }}</td>
                <td class="hide-sm">{{ m.year }}</td>
                <td class="hide-xs"><span class="tag">{{ m.genre }}</span></td>
                <td>
                  <router-link :to="`/movies/${m._id}`" class="btn btn-ghost btn-xs">View</router-link>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </template>

      <!-- User Card Grid -->
      <template v-else>
        <div class="search-bar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
          <input v-model="search" type="text" placeholder="Search by title, director, or genre…" class="search-input" />
          <button v-if="search" class="clear-btn" @click="search = ''">✕</button>
        </div>

        <div v-if="loading" class="loading-grid">
          <div v-for="i in 8" :key="i" class="skeleton-card"></div>
        </div>
        <div v-else-if="filtered.length === 0" class="empty-state">
          <div class="empty-icon">🎬</div>
          <p>No movies found{{ search ? ` matching "${search}"` : '' }}</p>
          <button v-if="search" class="btn btn-outline" @click="search = ''">Clear search</button>
        </div>
        <div v-else class="movies-grid">
          <MovieCard v-for="m in filtered" :key="m._id" :movie="m" />
        </div>
      </template>

      <!-- Skeleton for admin loading -->
      <div v-if="loading && authStore.isAdmin" class="loading-grid">
        <div v-for="i in 5" :key="i" class="skeleton-row"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import MovieCard from '../components/MovieCard.vue'
import api from '../api'
import { authStore } from '../auth'
import { notyf } from '../notyf'

const movies = ref([])
const loading = ref(true)
const search = ref('')

const filtered = computed(() => {
  const q = search.value.toLowerCase().trim()
  if (!q) return movies.value
  return movies.value.filter(m =>
    m.title?.toLowerCase().includes(q) ||
    m.director?.toLowerCase().includes(q) ||
    m.genre?.toLowerCase().includes(q)
  )
})

onMounted(async () => {
  try {
    const { data } = await api.get('/movies/getMovies')
    // Handle possible shapes: { movies: [] } or []
    movies.value = Array.isArray(data) ? data : (data.movies || data.movie || [])
  } catch {
    notyf.error('Failed to load movies')
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.movies-page { padding-top: 68px; min-height: 100vh; }
.page-header {
  padding: 48px 0 32px;
  background: linear-gradient(to bottom, rgba(229,9,20,0.04), transparent);
  border-bottom: 1px solid var(--border);
  margin-bottom: 40px;
}
.page-sub { color: var(--muted); font-size: 14px; margin-top: 6px; }

.admin-bar {
  display: flex; align-items: center; justify-content: space-between;
  flex-wrap: wrap; gap: 12px;
  margin-bottom: 24px; padding: 16px 20px;
  background: rgba(229,9,20,0.05);
  border: 1px solid rgba(229,9,20,0.2); border-radius: 6px;
}
.admin-badge {
  display: flex; align-items: center; gap: 8px;
  color: var(--red); font-weight: 700; font-size: 14px;
  letter-spacing: 0.08em; text-transform: uppercase;
}

.table-wrap { overflow-x: auto; border-radius: 8px; border: 1px solid var(--border); margin-bottom: 60px; }
.movies-table { width: 100%; border-collapse: collapse; font-size: 14px; }
.movies-table th {
  background: var(--surface2); color: var(--muted);
  font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
  padding: 14px 18px; text-align: left; white-space: nowrap;
}
.movies-table td { padding: 14px 18px; border-top: 1px solid var(--border); color: var(--text); }
.movies-table tr:hover td { background: rgba(255,255,255,0.02); }
.td-title { font-weight: 600; color: var(--white); }
.btn-xs { padding: 5px 12px; font-size: 12px; }

@media (max-width: 640px) {
  .hide-sm { display: none; }
}
@media (max-width: 480px) {
  .hide-xs { display: none; }
}

.search-bar {
  display: flex; align-items: center; gap: 12px;
  background: var(--surface); border: 1.5px solid var(--border);
  border-radius: 6px; padding: 12px 16px;
  margin-bottom: 32px; color: var(--muted); transition: border-color 0.2s;
}
.search-bar:focus-within { border-color: var(--red); }
.search-input {
  background: none; border: none; outline: none;
  color: var(--text); font-family: var(--font-body); font-size: 15px; flex: 1;
}
.search-input::placeholder { color: var(--muted); }
.clear-btn { background: none; border: none; color: var(--muted); cursor: pointer; font-size: 14px; flex-shrink: 0; }
.clear-btn:hover { color: var(--text); }

.movies-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px; padding-bottom: 60px;
}
@media (max-width: 480px) {
  .movies-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
}

.loading-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
.skeleton-card {
  height: 300px; border-radius: 6px;
  background: linear-gradient(90deg, var(--surface) 25%, var(--surface2) 50%, var(--surface) 75%);
  background-size: 200% 100%; animation: shimmer 1.4s infinite;
}
.skeleton-row {
  height: 48px; border-radius: 4px;
  background: linear-gradient(90deg, var(--surface) 25%, var(--surface2) 50%, var(--surface) 75%);
  background-size: 200% 100%; animation: shimmer 1.4s infinite;
  margin-bottom: 4px;
}
@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }

.empty-state { text-align: center; padding: 80px 0; color: var(--muted); display: flex; flex-direction: column; align-items: center; gap: 16px; }
.empty-icon { font-size: 3rem; }
</style>
