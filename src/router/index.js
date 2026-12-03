import { createRouter, createWebHashHistory } from 'vue-router'
import { authStore } from '../auth'

import Home from '../views/Home.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Movies from '../views/Movies.vue'
import MovieDetail from '../views/MovieDetail.vue'
import AddMovie from '../views/AddMovie.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/movies', component: Movies },
  { path: '/movies/:id', component: MovieDetail },
  {
    path: '/addMovie',
    component: AddMovie,
    beforeEnter: (to, from, next) => {
      if (!authStore.isLoggedIn) return next('/login')
      if (!authStore.isAdmin) return next('/movies')
      next()
    }
  }
]

export default createRouter({
  history: createWebHashHistory(),
  routes
})
