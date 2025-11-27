

<template>
  <AppSidebar />

  <div class="main-content">
    <div class="header-row">
      <h2>Asset Manager Dashboard</h2>
    </div>

    <!-- ASSIGN PANEL -->
    <div class="assign-panel">
      <Card>
        <template #content>
          <div class="assign-grid">

            <!-- Employee -->
            <div>
              <label>Employee</label>
              <Dropdown
                v-model="selectedEmployee"
                :options="employees"
                optionLabel="email"
                optionValue="id"
                placeholder="Select Employee"
              />
            </div>

<!-- Assets -->
<div>
  <label>Assets</label>
  <div class="asset-add-row">
    <MultiSelect
      v-model="selectedAssets"
      :options="availableAssets"
      optionLabel="name"
      optionValue="id"
      placeholder="Select Assets"
      class="multiselect-assets"
      :filter="true"
      :showClear="true"
      display="chip"
    />
    <Button
      icon="pi pi-plus"
      class="p-button-rounded p-button-success p-button-sm add-asset-btn"
      @click="showAddAssetDialog = true"
    />
  </div>
</div>

            <!-- Return Date -->
            <div>
              <label>Expected Return</label>
              <Calendar v-model="returnDate" dateFormat="yy-mm-dd" />
            </div>

            <!-- Action Button -->
            <div class="actions">
              <Button label="Assign Assets" @click="assign" />
            </div>

          </div>
        </template>
      </Card>
    </div>

    <!-- RENTALS TABLE -->
    <div class="table-panel">
      <DataTable :value="rentals" dataKey="id">
        <Column field="employeeEmail" header="Employee" />

        <Column header="Assets">
          <template #body="row">
            <div>
              {{ row.data.assetNames || row.data.assets?.map(a => a.name).join(', ') }}
            </div>
          </template>
        </Column>

        <Column header="Status">
          <template #body="row">
            <Tag :value="row.data.status" :severity="statusSeverity(row.data)" />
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

        <Column header="Action">
          <template #body="row">
            <Button
              v-if="row.data.status === 'Confirmed'"
              label="Confirm Return"
              @click="returnAsset(row.data.id)"
            />
          </template>
        </Column>

      </DataTable>
    </div>
  </div>

  <!-- Add Asset Dialog -->
<Dialog
  v-model:visible="showAddAssetDialog"
  header="Create New Asset"
  :modal="true"
  :closable="true"
  :style="{ width: '400px' }"
>
  <div class="p-fluid">
    <div class="field">
      <label for="assetName">Asset Name</label>
      <InputText id="assetName" v-model="newAssetName" placeholder="Enter asset name" />
    </div>

    <div class="mt-3 text-right">
      <Button label="Create Asset" @click="createAsset" />
    </div>
  </div>
</Dialog>

</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '../services/api'
import AppSidebar from '../components/AppSidebar.vue'
const showAddAssetDialog = ref(false)
const newAssetName = ref('')

const employees = ref([])
const availableAssets = ref([])
const rentals = ref([])

const selectedAssets = ref([])  
const selectedEmployee = ref(null)  
const returnDate = ref(null)

async function load() {
  try {
    const [empRes, assetsRes, rentalsRes] = await Promise.all([
      api.get('/assetmanager/employees'),
      api.get('/assetmanager/assets/available'),
      api.get('/assetmanager/rentals')
    ])

    employees.value = empRes.data
    availableAssets.value = assetsRes.data
    rentals.value = rentalsRes.data
  } catch (e) {
    console.error('Load error', e)
    alert('Failed to load data. Check if logged in.')
  }
}

async function assign() {
  if (!selectedEmployee.value || selectedAssets.value.length === 0 || !returnDate.value) {
    alert('Select employee, at least one asset, and a return date.')
    return
  }

  const safeDateUtc = new Date(
    returnDate.value.getFullYear(),
    returnDate.value.getMonth(),
    returnDate.value.getDate(),
    23, 59, 59
  )

  // Ensure selectedAssets is always an array
  const assetIds = Array.isArray(selectedAssets.value) 
    ? selectedAssets.value 
    : [selectedAssets.value]

  const payload = {
    EmployeeId: selectedEmployee.value,
    AssetIds: assetIds,
    ExpectedReturnDate: safeDateUtc.toISOString()
  }

  try {
    await api.post('/assetmanager/assign', payload)
    await load()
    selectedAssets.value = [] // Reset to empty array
    selectedEmployee.value = null
    returnDate.value = null
  } catch (e) {
    console.error('Assign error', e)
    alert(e?.response?.data || 'Failed to assign assets')
  }
}

async function returnAsset(id) {
  try {
    await api.post(`/assetmanager/return/${id}`)
    await load()
  } catch (e) {
    console.error('Return error', e)
    alert('Failed to confirm return')
  }
}

onMounted(load)

function formatDate(d) {
  if (!d) return '-'
  return new Date(d).toLocaleDateString()
}

function isDue(d) {
  if (!d) return false
  const today = new Date()
  const dt = new Date(d)
  const todayDateOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const diffDays = (dt - todayDateOnly) / (1000 * 60 * 60 * 24)
  return diffDays <= 3
}

function statusSeverity(row) {
  if (!row) return 'info'
  if (row.status === 'Pending') return 'warning'
  if (row.status === 'Confirmed') return isDue(row.expectedReturnDate) ? 'danger' : 'success'
  if (row.status === 'Returned') return 'success'
  return 'info'
}

async function createAsset() {
  if (!newAssetName.value.trim()) {
    alert('Asset name is required')
    return
  }

  try {
    await api.post('/assetmanager/assets', { name: newAssetName.value })

    // Reload available assets
    const res = await api.get('/assetmanager/assets/available')
    availableAssets.value = res.data

    newAssetName.value = ''
    showAddAssetDialog.value = false
  } catch (err) {
    console.error('Create asset error', err)
    alert('Failed to create asset')
  }
}

</script>

<style scoped>
.main-content {
  margin-left: 240px;
  padding: 24px;
}

.header-row {
  margin-bottom: 16px;
}

.assign-panel {
  margin-bottom: 18px;
}

.assign-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr auto;
  gap: 12px;
  align-items: flex-end;
}

.assign-grid label {
  display: block;
  font-size: 0.85rem;
  color: #555;
  margin-bottom: 6px;
}

.table-panel .due {
  color: #b71c1c;
  font-weight: 700;
}
.asset-add-row {
  display: flex;
  gap: 6px;
  align-items: center;
}

.add-asset-btn {
  width: 2.2rem;
  height: 2.2rem;
}

.asset-add-row {
  display: flex;
  gap: 6px;
  align-items: flex-start; /* Changed from center to flex-start */
}

.dropdown-with-button {
  flex: 1;
  min-width: 200px;
}

/* Ensure chips in dropdown are visible */
.asset-add-row {
  display: flex;
  gap: 8px;
  align-items: flex-start;
}

.multiselect-assets {
  flex: 1;
  min-width: 250px;
}

/* Style the multiselect chips */
.p-multiselect .p-multiselect-label {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 0.5rem;
}

.p-multiselect .p-multiselect-token {
  background: var(--primary-color);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 16px;
  font-size: 0.875rem;
}

.p-multiselect-panel .p-multiselect-items-wrapper {
  max-height: 200px;
}

.add-asset-btn {
  width: 2.5rem;
  height: 2.5rem;
  flex-shrink: 0;
}

</style>
