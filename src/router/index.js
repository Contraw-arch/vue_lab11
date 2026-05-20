import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import page_1_options from '../views/page_1_options.vue'
import page_2_compos from '../views/page_2_compos.vue'
import page_3_extra from '../views/page_3_extra.vue'

const routes = [
  { path: '/', name: 'options', component: page_1_options },
  { path: '/composition', name: 'composition', component: page_2_compos },
  { path: '/extra', name: 'extra', component: page_3_extra }
]

const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

export default router
