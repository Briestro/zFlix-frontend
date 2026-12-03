<template>
  <div id="zflix-app">
    <Navbar />
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow:wght@300;400;500;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --red: #E50914;
  --red-dark: #B20710;
  --black: #0a0a0a;
  --bg: #141414;
  --surface: #1c1c1c;
  --surface2: #2a2a2a;
  --border: #333;
  --text: #e5e5e5;
  --muted: #999;
  --white: #fff;
  --font-display: 'Bebas Neue', sans-serif;
  --font-body: 'Barlow', sans-serif;
}

html { scroll-behavior: smooth; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-weight: 400;
  min-height: 100vh;
  line-height: 1.6;
}

#zflix-app { min-height: 100vh; }

a { color: inherit; text-decoration: none; }

.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* Scrollbar */
::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--black); }
::-webkit-scrollbar-thumb { background: var(--red); border-radius: 3px; }

/* Global button */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 24px;
  border-radius: 4px;
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
}
.btn-red { background: var(--red); color: #fff; }
.btn-red:hover { background: var(--red-dark); transform: translateY(-1px); }
.btn-outline { background: transparent; color: var(--text); border: 1.5px solid var(--border); }
.btn-outline:hover { border-color: var(--text); }
.btn-ghost { background: rgba(255,255,255,0.1); color: #fff; border: none; }
.btn-ghost:hover { background: rgba(255,255,255,0.2); }
.btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

/* Form controls */
.form-group { display: flex; flex-direction: column; gap: 6px; }
.form-group label { font-size: 13px; font-weight: 600; color: var(--muted); letter-spacing: 0.05em; text-transform: uppercase; }
.form-control {
  background: var(--surface2);
  border: 1.5px solid var(--border);
  border-radius: 4px;
  color: var(--text);
  font-family: var(--font-body);
  font-size: 15px;
  padding: 11px 14px;
  transition: border-color 0.2s;
  width: 100%;
}
.form-control:focus { outline: none; border-color: var(--red); }
.form-control::placeholder { color: var(--muted); }

/* Container */
.page-container { max-width: 1280px; margin: 0 auto; padding: 0 32px; }

/* Section heading */
.section-title {
  font-family: var(--font-display);
  font-size: 2rem;
  letter-spacing: 0.05em;
  color: var(--white);
  margin-bottom: 24px;
}
.section-title span { color: var(--red); }

/* Tag pill */
.tag {
  display: inline-block;
  background: rgba(229,9,20,0.15);
  color: var(--red);
  border: 1px solid rgba(229,9,20,0.3);
  border-radius: 3px;
  padding: 2px 10px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
</style>
