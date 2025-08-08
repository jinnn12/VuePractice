// 중괄호가 쳐져 있으면 export 된 항목 중 하나만 선택하여 import
// 중괄호가 없으면 default(대표요소) 요소를 import, 기본값 사용을 위해 중괄호 X

import { createApp } from 'vue'
import App from './App.vue'
import router from './router';
import vutify from './plugins/vutify';
import '@mdi/font/css/materialdesignicons.css';

createApp(App)

const app = createApp(App);

app.use(vutify)
app.use(router);
app.mount('#app')

