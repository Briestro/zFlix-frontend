<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="nav-inner">
      <router-link to="/" class="logo">z<span>Flix</span></router-link>

      <!-- Desktop links -->
      <div class="nav-links desktop-only">
        <router-link to="/movies" class="nav-link">Browse</router-link>
        <router-link v-if="authStore.isAdmin" to="/addMovie" class="nav-link">Add Movie</router-link>
      </div>

      <!-- Desktop right -->
      <div class="nav-right desktop-only">
        <template v-if="authStore.isLoggedIn">
          <span class="user-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/></svg>
            {{ authStore.userEmail.split('@')[0] }}
            <span v-if="authStore.isAdmin" class="admin-chip">ADMIN</span>
          </span>
          <button class="btn btn-outline btn-sm" @click="handleLogout">Sign Out</button>
        </template>
        <template v-else>
          <router-link to="/login" class="btn btn-ghost btn-sm">Sign In</router-link>
          <router-link to="/register" class="btn btn-red btn-sm">Register</router-link>
        </template>
      </div>

      <!-- Mobile hamburger -->
      <button class="hamburger mobile-only" @click="mobileOpen = !mobileOpen">
        <span :class="{ open: mobileOpen }"></span>
        <span :class="{ open: mobileOpen }"></span>
        <span :class="{ open: mobileOpen }"></span>
      </button>
    </div>

    <!-- Mobile drawer -->
    <div class="mobile-menu" v-if="mobileOpen" @click.self="mobileOpen = false">
      <div class="mobile-menu-inner">
        <router-link to="/movies" class="mobile-link" @click="mobileOpen = false">Browse</router-link>
        <router-link v-if="authStore.isAdmin" to="/addMovie" class="mobile-link" @click="mobileOpen = false">Add Movie</router-link>
        <div class="mobile-divider"></div>
        <template v-if="authStore.isLoggedIn">
          <span class="mobile-user">
            {{ authStore.userEmail.split('@')[0] }}
            <span v-if="authStore.isAdmin" class="admin-chip">ADMIN</span>
          </span>
          <button class="btn btn-outline w-full" @click="handleLogout">Sign Out</button>
        </template>
        <template v-else>
          <router-link to="/login" class="btn btn-ghost w-full" @click="mobileOpen = false">Sign In</router-link>
          <router-link to="/register" class="btn btn-red w-full" @click="mobileOpen = false">Register</router-link>
        </template>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { authStore } from '../auth'
import { notyf } from '../notyf'

const router = useRouter()
const route = useRoute()
const isScrolled = ref(false)
const mobileOpen = ref(false)

// Close mobile menu on route change
watch(() => route.path, () => { mobileOpen.value = false })

const handleScroll = () => { isScrolled.value = window.scrollY > 20 }
onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))

const handleLogout = () => {
  authStore.clearAuth()
  mobileOpen.value = false
  notyf.success('Signed out successfully')
  router.push('/')
}
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
  padding: 0 48px;
  height: 68px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: linear-gradient(to bottom, rgba(10,10,10,0.95) 0%, transparent 100%);
  transition: background 0.3s ease;
}
.navbar.scrolled {
  background: rgba(10,10,10,0.98);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
}
.nav-inner {
  display: flex;
  align-items: center;
  gap: 36px;
  width: 100%;
  height: 68px;
}
.logo {
  font-family: var(--font-display);
  font-size: 2rem;
  letter-spacing: 0.05em;
  color: var(--white);
  flex-shrink: 0;
}
.logo span { color: var(--red); }

.nav-links { display: flex; gap: 8px; flex: 1; }
.nav-link {
  color: var(--muted);
  font-size: 14px;
  font-weight: 500;
  padding: 6px 12px;
  border-radius: 4px;
  transition: color 0.2s;
}
.nav-link:hover, .nav-link.router-link-active { color: var(--white); }

.nav-right { display: flex; align-items: center; gap: 12px; margin-left: auto; }
.user-badge {
  display: flex; align-items: center; gap: 6px;
  font-size: 13px; color: var(--muted); font-weight: 500;
}
.admin-chip {
  background: var(--red); color: #fff;
  font-size: 10px; font-weight: 700;
  padding: 2px 6px; border-radius: 2px; letter-spacing: 0.08em;
}
.btn-sm { padding: 7px 16px; font-size: 13px; }

/* Hamburger */
.hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  margin-left: auto;
}
.hamburger span {
  display: block;
  width: 22px; height: 2px;
  background: var(--text);
  border-radius: 2px;
  transition: all 0.25s ease;
}
.hamburger span.open:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
.hamburger span.open:nth-child(2) { opacity: 0; }
.hamburger span.open:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

/* Mobile menu */
.mobile-menu {
  position: fixed;
  inset: 68px 0 0 0;
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(4px);
  z-index: 999;
}
.mobile-menu-inner {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  padding: 20px 24px;
}
.mobile-link {
  font-size: 16px;
  font-weight: 600;
  color: var(--text);
  padding: 10px 0;
  border-bottom: 1px solid var(--border);
}
.mobile-divider { height: 1px; background: var(--border); margin: 4px 0; }
.mobile-user {
  display: flex; align-items: center; gap: 8px;
  font-size: 14px; color: var(--muted);
  padding: 8px 0;
}
.w-full { width: 100%; justify-content: center; }

/* Responsive */
.desktop-only { display: flex; }
.mobile-only { display: none; }

@media (max-width: 768px) {
  .navbar { padding: 0 20px; }
  .desktop-only { display: none !important; }
  .mobile-only { display: flex !important; }
}
</style>
