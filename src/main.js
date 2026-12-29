import Vue from "vue";
import App from "./App.vue";
import router from "./router";

import "./assets/js/axios";
import "./assets/js/toast";

import "./assets/css/common.css";

Vue.config.productionTip = false;

const that = new Vue({
  router,
  render: h => h(App)
});

that.$mount("#app");

export default that;