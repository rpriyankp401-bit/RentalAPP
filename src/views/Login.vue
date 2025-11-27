<template>
  <div class="login-wrapper">
    <Card class="login-card">
      <!-- PRIMEVUE v4 CONTENT SLOT -->
      <template #content>

        <div class="mode-toggle">
          <Button :class="{ active: mode === 'login' }"
                  label="Login"
                  @click="mode = 'login'" />

          <Button :class="{ active: mode === 'register' }"
                  label="Register"
                  @click="mode = 'register'" />
        </div>

        <!-- LOGIN MODE -->
        <div v-if="mode === 'login'">
          <h2>Sign In</h2>

          <div class="field">
            <label>Email</label>
            <InputText v-model="email" placeholder="you@company.com" />
          </div>

          <div class="field">
            <label>Password</label>
            <InputText v-model="password" type="password" placeholder="Password" />
          </div>

          <div class="actions">
            <Button label="Login" @click="login" />
          </div>
        </div>

        <!-- REGISTER MODE -->
        <div v-else>
          <h2>Register</h2>

          <div class="field">
            <label>User Name</label>
            <InputText v-model="regUserName" placeholder="Full name or username" />
          </div>

          <div class="field">
            <label>Email</label>
            <InputText v-model="regEmail" placeholder="you@company.com" />
          </div>

          <div class="field">
            <label>Password</label>
            <InputText v-model="regPassword" type="password" placeholder="Password" />
          </div>

          <div class="field">
            <label>Role</label>
            <select v-model="regRole" class="p-inputtext p-component">
              <option value="Employee">Employee</option>
              <option value="AssetManager">Asset Manager</option>
            </select>
          </div>

          <div class="actions">
            <Button label="Register" @click="register" />
          </div>
        </div>

      </template>
    </Card>
  </div>
</template>

<script setup>
import api from '../services/api'
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const mode = ref('login')

const email = ref('')
const password = ref('')

const regUserName = ref('')
const regEmail = ref('')
const regPassword = ref('')
const regRole = ref('Employee')

const router = useRouter()

// LOGIN FUNCTION
async function login() {
  try {
    const res = await api.post('/auth/login', {
      email: email.value,
      password: password.value
    })

    localStorage.setItem('token', res.data.token)
    localStorage.setItem('role', res.data.role)

    if (res.data.role === 'AssetManager')
      router.push('/manager')
    else
      router.push('/employee')

  } catch (err) {
    alert(err?.response?.data?.message || 'Login failed')
  }
}


async function register() {
  try {
    const endpoint =
      regRole.value === 'AssetManager'
        ? '/auth/register/manager'
        : '/auth/register/employee'

    const payload = {
      userName: regUserName.value,
      email: regEmail.value,
      password: regPassword.value
    }

    await api.post(endpoint, payload)

    alert('Registration successful! Please login.')

    mode.value = 'login'  
    router.push('/')      

  } catch (err) {
    alert(err?.response?.data?.message || 'Registration failed')
  }
}
</script>

<style scoped>
.login-wrapper {
  display: flex;
  height: 100vh;
  align-items: center;
  justify-content: center;
  background: #e9f4ff;
}

.login-card {
  width: 380px;
  padding: 20px;
}

.login-card h2 {
  margin-bottom: 12px;
  text-align: center;
}

.field {
  margin-bottom: 12px;
}

.field label {
  display: block;
  font-size: 0.85rem;
  color: #444;
  margin-bottom: 6px;
}

.actions {
  display: flex;
  justify-content: flex-end;
}

.mode-toggle {
  display: flex;
  gap: 8px;
  margin-bottom: 14px;
}

.mode-toggle .p-button {
  flex: 1;
}

.mode-toggle .p-button.active {
  box-shadow: inset 0 -2px 0 rgba(0, 0, 0, 0.12);
}
</style>
