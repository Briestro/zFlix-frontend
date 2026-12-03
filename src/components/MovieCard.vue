<template>
  <div class="movie-card" @click="$router.push(`/movies/${movie._id}`)">
    <div class="card-poster">
      <div class="poster-placeholder">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" opacity="0.3"><path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"/></svg>
      </div>
      <div class="card-overlay">
        <span class="view-btn">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          View
        </span>
      </div>
      <span class="year-badge">{{ movie.year }}</span>
    </div>
    <div class="card-info">
      <div class="tag">{{ movie.genre }}</div>
      <h3 class="card-title">{{ movie.title }}</h3>
      <p class="card-director">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/></svg>
        {{ movie.director }}
      </p>
      <p class="card-desc">{{ truncate(movie.description, 90) }}</p>
    </div>
  </div>
</template>

<script setup>
defineProps({ movie: Object })
const truncate = (str, n) => str?.length > n ? str.slice(0, n) + '…' : str
</script>

<style scoped>
.movie-card {
  background: var(--surface);
  border-radius: 6px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  border: 1px solid var(--border);
}
.movie-card:hover {
  transform: translateY(-6px) scale(1.02);
  box-shadow: 0 20px 50px rgba(0,0,0,0.6), 0 0 0 1px rgba(229,9,20,0.3);
}
.card-poster {
  position: relative;
  height: 180px;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.poster-placeholder { color: var(--muted); }
.card-overlay {
  position: absolute; inset: 0;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s;
}
.movie-card:hover .card-overlay { opacity: 1; }
.view-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  background: var(--red);
  color: #fff;
  padding: 10px 20px;
  border-radius: 4px;
  font-weight: 700;
  font-size: 14px;
  letter-spacing: 0.05em;
}
.year-badge {
  position: absolute;
  top: 10px; right: 10px;
  background: rgba(0,0,0,0.7);
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
  padding: 3px 8px;
  border-radius: 3px;
}
.card-info { padding: 16px; display: flex; flex-direction: column; gap: 6px; }
.card-title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  letter-spacing: 0.03em;
  color: var(--white);
  line-height: 1.2;
}
.card-director {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: var(--muted);
}
.card-desc { font-size: 13px; color: var(--muted); line-height: 1.5; }
</style>
