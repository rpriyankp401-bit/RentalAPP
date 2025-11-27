import { createApp } from 'vue'
import App from './App.vue'

import PrimeVue from 'primevue/config'
import Button from 'primevue/button'
import DataTable from 'primevue/datatable'
import Column from 'primevue/column'
import Sidebar from 'primevue/sidebar'
import Dropdown from 'primevue/dropdown'
import MultiSelect from 'primevue/multiselect'
import Card from 'primevue/card'
import Tag from 'primevue/tag'
import Calendar from 'primevue/calendar'
import InputText from 'primevue/inputtext'
import Dialog from 'primevue/dialog'
import Tooltip from 'primevue/tooltip'  

import Aura from '@primevue/themes/aura'
import 'primeicons/primeicons.css'
import './assets/fallback.css'

import router from './router'

const app = createApp(App)

app.use(PrimeVue, {
  theme: { preset: Aura }
})

app.use(router)

// Register global components
app.component('Button', Button)
app.component('DataTable', DataTable)
app.component('Column', Column)
app.component('Sidebar', Sidebar)
app.component('Dropdown', Dropdown)
app.component('MultiSelect', MultiSelect)
app.component('Card', Card)
app.component('Tag', Tag)
app.component('Calendar', Calendar)
app.component('InputText', InputText)
app.component('Dialog', Dialog)


app.directive('tooltip', Tooltip)  

app.mount('#app')