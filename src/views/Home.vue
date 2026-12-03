<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-bg">
        <div class="hero-gradient"></div>
        <div class="noise-overlay"></div>
      </div>
      <div class="hero-content">
        <div class="hero-eyebrow">Welcome to</div>
        <h1 class="hero-title">z<span>Flix</span></h1>
        <p class="hero-tagline">Your personal movie catalog. Discover, explore, and share your favorite films.</p>
        <div class="hero-cta">
          <router-link to="/movies" class="btn btn-red">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            Browse Movies
          </router-link>
          <router-link v-if="!loggedIn" to="/register" class="btn btn-ghost">
            Create Account
          </router-link>
        </div>
      </div>
      <div class="hero-scroll">
        <span>Scroll to explore</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 10l5 5 5-5z"/></svg>
      </div>
    </section>

    <!-- Features strip -->
    <section class="features">
      <div class="page-container">
        <div class="features-grid">
          <div class="feature-item">
            <div class="feat-icon">🎬</div>
            <h3>Curated Catalog</h3>
            <p>Browse a carefully curated collection of movies across all genres.</p>
          </div>
          <div class="feature-item">
            <div class="feat-icon">💬</div>
            <h3>Community Reviews</h3>
            <p>Read and share comments on your favorite films with the community.</p>
          </div>
          <div class="feature-item">
            <div class="feat-icon">⚡</div>
            <h3>Instant Access</h3>
            <p>No subscription needed to browse. Register for full features.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Latest movies preview -->
    <section class="latest-section" v-if="movies.length">
      <div class="page-container">
        <h2 class="section-title">Latest <span>Additions</span></h2>
        <div class="movies-row">
          <MovieCard v-for="m in movies.slice(0, 4)" :key="m._id" :movie="m" />
        </div>
        <div class="see-all">
          <router-link to="/movies" class="btn btn-outline">View All Movies</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import MovieCard from '../components/MovieCard.vue'
import api from '../api'
import { authStore } from '../auth'

const movies = ref([])
const loggedIn = computed(() => authStore.isLoggedIn)

onMounted(async () => {
  try {
    const { data } = await api.get('/movies/getMovies')
    movies.value = Array.isArray(data) ? data : (data.movies || [])
  } catch {}
})
</script>

<style scoped>
.home { padding-top: 0; }

/* Hero */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
}
.hero-bg {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse at 20% 50%, #1a0a0a 0%, #0a0a0a 60%),
              radial-gradient(ellipse at 80% 20%, rgba(229,9,20,0.08) 0%, transparent 50%);
}
.hero-gradient {
  position: absolute; inset: 0;
  background: linear-gradient(105deg,
    rgba(229,9,20,0.06) 0%,
    transparent 40%,
    rgba(229,9,20,0.03) 100%);
}
.noise-overlay {
  position: absolute; inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  opacity: 0.4;
}
.hero-content {
  position: relative;
  z-index: 1;
  max-width: 680px;
  padding: 0 48px;
  animation: heroIn 0.8s ease both;
}
@keyframes heroIn {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
.hero-eyebrow {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  color: var(--red);
  margin-bottom: 12px;
}
.hero-title {
  font-family: var(--font-display);
  font-size: clamp(5rem, 12vw, 9rem);
  line-height: 0.9;
  color: var(--white);
  letter-spacing: 0.03em;
  margin-bottom: 24px;
}
.hero-title span { color: var(--red); }
.hero-tagline {
  font-size: 1.1rem;
  color: var(--muted);
  max-width: 460px;
  margin-bottom: 36px;
  line-height: 1.7;
}
.hero-cta { display: flex; gap: 12px; flex-wrap: wrap; }
.hero-scroll {
  position: absolute;
  bottom: 32px;
  left: 48px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--muted);
  letter-spacing: 0.1em;
  text-transform: uppercase;
  animation: bob 2s ease-in-out infinite;
}
@keyframes bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(5px); }
}

/* Features */
.features {
  padding: 80px 0;
  background: var(--black);
  border-top: 1px solid var(--border);
}
.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 32px;
}
.feature-item {
  text-align: center;
  padding: 32px 24px;
  border-radius: 8px;
  border: 1px solid var(--border);
  background: var(--surface);
  transition: border-color 0.2s, transform 0.2s;
}
.feature-item:hover { border-color: var(--red); transform: translateY(-4px); }
.feat-icon { font-size: 2.5rem; margin-bottom: 14px; }
.feature-item h3 {
  font-family: var(--font-display);
  font-size: 1.3rem;
  letter-spacing: 0.05em;
  color: var(--white);
  margin-bottom: 10px;
}
.feature-item p { font-size: 14px; color: var(--muted); line-height: 1.6; }

/* Latest */
.latest-section { padding: 80px 0; }
.movies-row {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}
.see-all { text-align: center; }

@media (max-width: 900px) {
  .features-grid { grid-template-columns: 1fr; }
  .movies-row { grid-template-columns: repeat(2, 1fr); }
  .hero-content { padding: 0 24px; }
}
</style>

<style>
/* Mobile overrides for Home */
@media (max-width: 768px) {
  .features-grid { grid-template-columns: 1fr !important; }
  .movies-row { grid-template-columns: repeat(2, 1fr) !important; gap: 12px !important; }
  .hero-content { padding: 0 20px !important; }
  .hero-scroll { left: 20px !important; }
}
@media (max-width: 480px) {
  .movies-row { grid-template-columns: 1fr !important; }
  .hero-cta { flex-direction: column !important; }
  .hero-cta .btn { width: 100% !important; justify-content: center !important; }
}
</style>
