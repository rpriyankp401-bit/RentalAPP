<template>
  <div class="sidebar">
    <div class="brand">
      <i class="pi pi-briefcase"></i>
      <span>Asset Rental</span>
    </div>

    <nav class="nav">
      <button class="btn manager" @click="goManager" :aria-pressed="$route.path === '/manager'">
        <i class="pi pi-user-plus" /> Asset Manager
      </button>

      <button class="btn employee" @click="goEmployee" :aria-pressed="$route.path === '/employee'">
        <i class="pi pi-user" /> Employee
      </button>
    </nav>

    <div class="note"></div>


    <button class="logout-btn" @click="logout">
      <i class="pi pi-sign-out"></i> Logout
    </button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

// Get current role from localStorage
const currentRole = localStorage.getItem('role')

function switchRole(targetRole) {
  if (currentRole === targetRole) return // already on that role, do nothing

  // Show confirmation popup
  if (confirm(`You need to login as ${targetRole}. Do you want to proceed?`)) {
    // Clear previous role/token
    localStorage.removeItem('token')
    localStorage.removeItem('role')

    // Redirect to login page
    router.push('/')
  }
}

function goManager() {
  switchRole('manager')
}

function goEmployee() {
  switchRole('employee')
}

function logout() {
  localStorage.removeItem('token')    
  localStorage.removeItem('role')     
  router.push('/')               
}
</script>


<style scoped>
.sidebar {
  width: 220px;
  padding: 18px;
  background: var(--surface-0, #f7f9fc);
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  box-shadow: 2px 0 8px rgba(0,0,0,0.06);
  display: flex;
  flex-direction: column;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 1.05rem;
  padding-bottom: 12px;
  color: #333;
}

.nav {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 8px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: none;
  padding: 10px 12px;
  cursor: pointer;
  font-weight: 600;
  border-radius: 6px;
  color: white;
}

.manager {
  background: linear-gradient(180deg,#4caf50,#388e3c);
}

.employee {
  background: linear-gradient(180deg,#2196f3,#1976d2);
}

.note {
  margin-top: auto;
  font-size: 0.85rem;
  color: #666;
}


.logout-btn {
  margin-top: 12px;
  padding: 10px 12px;
  border: none;
  background: #d32f2f;
  color: #fff;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: 0.2s;
}

.logout-btn:hover {
  background: #b71c1c;
}
</style>
