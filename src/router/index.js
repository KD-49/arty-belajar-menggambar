import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import TentangView from '@/views/TentangView.vue'
import MateriListView from '@/views/MateriListView.vue'
import MateriDetailView from '@/views/MateriDetailView.vue'
import TutorialView from '@/views/TutorialView.vue'
import TipsView from '@/views/TipsView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/tentang', name: 'tentang', component: TentangView },
  { path: '/materi', name: 'materi', component: MateriListView },
  { path: '/materi/:slug', name: 'materi-detail', component: MateriDetailView },
  { path: '/tutorial', name: 'tutorial', component: TutorialView },
  { path: '/tips', name: 'tips', component: TipsView }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router