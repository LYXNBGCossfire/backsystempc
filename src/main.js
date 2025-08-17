import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';

import Viewer from 'v-viewer'
import 'viewerjs/dist/viewer.css'
import Print from 'vue-print-nb'
import md5 from 'js-md5';  // 加密
import XLSX from 'xlsx';
// import FileSaver from 'file-saver';
// Vue.prototype.$FileSaver = FileSaver;
Vue.prototype.$XLSX = XLSX;
// Vue.use(XLSX);
Vue.prototype.$md5 = md5;


Vue.use(Print);

Vue.use(Viewer)
Viewer.setDefaults({
  Options: { "zIndex":100000,"inline": true, "button": true, "navbar": true, "title": true, "toolbar": true, "tooltip": true, "movable": true, "zoomable": true, "rotatable": true, "scalable": true, "transition": true, "fullscreen": true, "keyboard": true, "url": "data-source" }
});

Vue.use(ElementUI);
Vue.config.productionTip = false

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')



