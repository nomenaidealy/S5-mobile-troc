import { createApp } from 'vue'
import App from './App.vue'
import "./firebase"
import { IonicVue } from '@ionic/vue';
import router from './router';

const app = createApp(App)
.use(router)
.use(IonicVue)
.mount('#app');
