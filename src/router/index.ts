import { createRouter, createWebHistory } from 'vue-router';

import HomeView from '../views/HomeView.vue';
import ScholarshipListView from '../views/scholarships/ScholarshipListView.vue';
import ScholarshipDetailView from '../views/scholarships/ScholarshipDetailView.vue';
import SavedScholarshipsView from '../views/scholarships/SavedScholarshipsView.vue';
import ApplicationTrackerView from '../views/applications/ApplicationTrackerView.vue';
import LoginView from '../views/auth/LoginView.vue';
import RegisterView from '../views/auth/RegisterView.vue';
import AdminView from '../views/admin/AdminView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/scholarships',
      name: 'scholarships',
      component: ScholarshipListView,
    },
    {
      path: '/scholarships/:id',
      name: 'scholarship-detail',
      component: ScholarshipDetailView,
    },
    {
      path: '/saved',
      name: 'saved-scholarships',
      component: SavedScholarshipsView,
    },
    {
      path: '/tracker',
      name: 'application-tracker',
      component: ApplicationTrackerView,
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterView,
    },
    {
      path: '/admin',
      name: 'admin',
      component: AdminView,
    },
  ],
});

export default router;
