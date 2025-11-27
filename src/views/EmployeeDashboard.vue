<template>
  <AppSidebar />

  <div class="main-content">
    <div class="header-row">
      <h2>Employee Dashboard</h2>
    </div>

    <DataTable :value="rentals">
      <Column header="Assets">
        <template #body="row">
          <div>{{ row.data.assetNames || row.data.assets?.map(a=>a.name).join(', ') }}</div>
        </template>
      </Column>

      <Column header="Status">
        <template #body="row">
          <Tag :value="row.data.status" :severity="tagSeverity(row.data)" />
        </template>
      </Column>

   <Column field="expectedReturnDate" header="Return Date">
  <template #body="row">
    <span 
      :class="{ 'due': isDue(row.data.expectedReturnDate) }"
      v-tooltip="isDue(row.data.expectedReturnDate) ? 'Rent is due' : ''"
    >
      {{ formatDate(row.data.expectedReturnDate) }}
    </span>
  </template>
</Column>

      <Column header="Confirm">
        <template #body="row">
          <Button v-if="row.data.status === 'Pending'" label="Confirm" @click="confirm(row.data.id || row.data._id || row.data.rentalId)" />
        </template>
      </Column>
    </DataTable>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'
import AppSidebar from '../components/AppSidebar.vue'

const rentals = ref([])

async function load() {
  const result = (await api.get('/employee/rentals')).data

rentals.value = result.map(r => ({
  ...r,
  id: r.id || r._id || r.rentalId        
}))
}

async function confirm(id) {
  await api.post(`/employee/confirm/${id}`)
  load()
}

onMounted(load)

function formatDate(d) {
  if (!d) return '-'
  const dt = new Date(d)
  return dt.toLocaleDateString()
}

function isDue(d) {
  if (!d) return false
  const today = new Date()
  const dt = new Date(d)
  const diff = (dt - new Date(today.getFullYear(), today.getMonth(), today.getDate())) / (1000*60*60*24)
  return diff <= 3
}

function tagSeverity(row) {
  if (!row) return 'info'
  if (row.status === 'Pending') return 'warning'
  if (row.status === 'Confirmed') return isDue(row.expectedReturnDate) ? 'danger' : 'success'
  return 'info'
}
</script>

<style scoped>
.main-content {
  margin-left: 240px;   /* pushes content right of sidebar */
  padding: 20px;
}
.due { color: #b71c1c; font-weight:700 }
</style>
