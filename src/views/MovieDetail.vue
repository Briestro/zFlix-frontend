<template>
  <div class="detail-page" v-if="movie">
    <div class="detail-hero">
      <div class="detail-bg"></div>
      <div class="detail-hero-inner page-container">
        <button class="back-btn" @click="$router.push('/movies')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
          Back to Movies
        </button>
        <div class="detail-layout">
          <div class="detail-poster">
            <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor" opacity="0.2"><path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"/></svg>
          </div>
          <div class="detail-meta">
            <span class="tag">{{ movie.genre }}</span>
            <h1 class="detail-title">{{ movie.title }}</h1>
            <div class="detail-stats">
              <span class="stat">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/></svg>
                {{ movie.director }}
              </span>
              <span class="stat-divider">·</span>
              <span class="stat">{{ movie.year }}</span>
              <span class="stat-divider">·</span>
              <span class="stat">{{ comments.length }} comment{{ comments.length !== 1 ? 's' : '' }}</span>
            </div>
            <p class="detail-desc">{{ movie.description }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Comments Section -->
    <div class="comments-section page-container">
      <h2 class="section-title">Comments <span>({{ comments.length }})</span></h2>

      <!-- Add Comment -->
      <div class="comment-form" v-if="authStore.isLoggedIn">
        <textarea
          v-model="commentText"
          class="form-control comment-textarea"
          placeholder="Share your thoughts on this movie…"
          rows="3"
        ></textarea>
        <button class="btn btn-red" @click="submitComment" :disabled="!commentText.trim() || submitting">
          {{ submitting ? 'Posting…' : 'Post Comment' }}
        </button>
      </div>
      <div class="comment-cta" v-else>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
        <span>
          <router-link to="/login" class="red-link">Sign in</router-link> to leave a comment
        </span>
      </div>

      <!-- Comments list -->
      <div class="comments-list" v-if="comments.length">
        <div class="comment-item" v-for="(c, i) in comments" :key="i">
          <div class="comment-avatar">{{ getInitial(anonName(c.userId)) }}</div>
          <div class="comment-body">
            <div class="comment-header">
              <span class="comment-user">{{ anonName(c.userId) }}</span>
            </div>
            <p class="comment-text">{{ c.comment }}</p>
          </div>
        </div>
      </div>
      <div class="no-comments" v-else>
        <p>No comments yet. Be the first to share your thoughts!</p>
      </div>
    </div>
  </div>

  <div class="loading-page" v-else-if="loading">
    <div class="spinner"></div>
    <p>Loading movie…</p>
  </div>

  <div class="not-found" v-else>
    <div style="font-size:3rem">🎬</div>
    <p>Movie not found.</p>
    <router-link to="/movies" class="btn btn-red">Browse Movies</router-link>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import api from '../api'
import { authStore } from '../auth'
import { notyf } from '../notyf'
import { anonName } from '../utils/anonName'

const route = useRoute()
const movie = ref(null)
const comments = ref([])
const loading = ref(true)
const commentText = ref('')
const submitting = ref(false)

const getInitial = (str) => String(str).charAt(0).toUpperCase()

// Handle various possible API response shapes
const extractMovie = (data) => data.movie || data.movies || data

const extractComments = (data) => {
  if (Array.isArray(data)) return data
  if (Array.isArray(data.comments)) return data.comments
  if (Array.isArray(data.comment)) return data.comment
  return []
}

onMounted(async () => {
  try {
    const [movieRes, commentRes] = await Promise.all([
      api.get(`/movies/getMovie/${route.params.id}`),
      api.get(`/movies/getComments/${route.params.id}`)
    ])
    movie.value = extractMovie(movieRes.data)
    comments.value = extractComments(commentRes.data)
  } catch (err) {
    console.error('MovieDetail error:', err.response?.data || err.message)
    notyf.error('Failed to load movie details')
  } finally {
    loading.value = false
  }
})

const submitComment = async () => {
  submitting.value = true
  try {
    await api.post(`/movies/addComment/${route.params.id}`, { comment: commentText.value })
    notyf.success('Comment posted!')
    commentText.value = ''
    const { data } = await api.get(`/movies/getComments/${route.params.id}`)
    comments.value = extractComments(data)
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to post comment')
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.detail-page { padding-top: 68px; min-height: 100vh; }

.detail-hero {
  position: relative;
  padding: 60px 0;
  overflow: hidden;
}
.detail-bg {
  position: absolute; inset: 0;
  background: linear-gradient(135deg, rgba(229,9,20,0.08) 0%, transparent 60%),
              radial-gradient(ellipse at 80% 50%, rgba(20,20,50,0.5) 0%, transparent 70%);
  border-bottom: 1px solid var(--border);
}
.detail-hero-inner { position: relative; }
.back-btn {
  display: inline-flex; align-items: center; gap: 6px;
  background: none; border: none; color: var(--muted);
  font-family: var(--font-body); font-size: 14px; cursor: pointer;
  margin-bottom: 32px; transition: color 0.2s;
}
.back-btn:hover { color: var(--white); }

.detail-layout { display: flex; gap: 40px; align-items: flex-start; }
.detail-poster {
  flex-shrink: 0;
  width: 200px; height: 280px;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  border-radius: 8px; border: 1px solid var(--border);
  display: flex; align-items: center; justify-content: center;
}
.detail-meta { flex: 1; display: flex; flex-direction: column; gap: 14px; }
.detail-title {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 3.5rem);
  letter-spacing: 0.03em; color: var(--white); line-height: 1.1;
}
.detail-stats { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.stat { display: flex; align-items: center; gap: 5px; font-size: 14px; color: var(--muted); }
.stat-divider { color: var(--border); }
.detail-desc { font-size: 15px; color: var(--text); line-height: 1.7; max-width: 600px; }

/* Comments */
.comments-section { padding: 60px 0 80px; }
.comment-form {
  display: flex; flex-direction: column; gap: 12px;
  margin-bottom: 40px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 8px; padding: 20px;
}
.comment-textarea { resize: vertical; min-height: 80px; }
.comment-cta {
  display: flex; align-items: center; gap: 10px;
  padding: 16px 20px;
  background: var(--surface); border: 1px solid var(--border);
  border-radius: 6px; color: var(--muted); font-size: 14px; margin-bottom: 32px;
}
.red-link { color: var(--red); font-weight: 600; }
.comments-list { display: flex; flex-direction: column; gap: 16px; }
.comment-item {
  display: flex; gap: 14px; padding: 18px;
  background: var(--surface); border: 1px solid var(--border); border-radius: 6px;
}
.comment-avatar {
  flex-shrink: 0; width: 38px; height: 38px; border-radius: 50%;
  background: var(--red); color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 15px;
}
.comment-body { flex: 1; }
.comment-user { font-size: 13px; font-weight: 600; color: var(--white); display: block; margin-bottom: 6px; }
.comment-text { font-size: 14px; color: var(--text); line-height: 1.6; }
.no-comments { color: var(--muted); font-size: 14px; padding: 32px 0; }

.loading-page, .not-found {
  min-height: 100vh;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 20px; color: var(--muted); padding-top: 68px;
}
.spinner {
  width: 40px; height: 40px;
  border: 3px solid var(--border); border-top-color: var(--red);
  border-radius: 50%; animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

@media (max-width: 700px) {
  .detail-layout { flex-direction: column; }
  .detail-poster { width: 100%; height: 180px; }
  .detail-hero { padding: 40px 0; }
}
</style>
