import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import AssetManager from '../views/AssetManagerDashboard.vue'
import Employee from '../views/EmployeeDashboard.vue'

const routes = [
  { path: '/', component: Login },
  { path: '/manager', component: AssetManager },
  { path: '/employee', component: Employee }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
