import { createApp } from 'vue'
import App from './App.vue'


// 全局用的话在这弄
// import axios from 'axios';

const app = createApp(App)

// 全局这里修改axios
// app.config.globalProperties.$axios = axios

app.mount('#app')
