import {createApp} from 'vue'
import {createRouter,createWebHashHistory} from 'vue-router'
import App from './App.vue'
import Current from './Current.vue'
import './style.css'
const routes = [
  {path:'/',component:Current},
  {path:'/hourly',component:()=>import('./Hourly.vue')},
  {path:'/forecast',component:()=>import('./Forecast.vue')},
  {path:'/:pathMatch(.*)*',redirect:'/'}
]
createApp(App).use(createRouter({history:createWebHashHistory(),routes})).mount('#app')
