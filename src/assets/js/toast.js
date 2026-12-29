import Vue from "vue";
import Toast from "@/components/common/Toast.vue";
import util from "@/assets/js/util";

const ToastConstrunctor = Vue.extend(Toast);
const toast = new ToastConstrunctor().$mount();
let toastInitialized = false;
Vue.prototype.$toast = function (text, type, duration) {
  if (util.isBlank(text)) {
    return;
  }
  if (util.isBlank(type) ) {
    type = "info";
  }
  if (util.isBlank(duration)) {
    duration = 4000;
  }
  
  Object.assign(toast, {
    text: text,
    type: type,
    duration: duration
  });

  if (!toastInitialized) {
    document.body.appendChild(toast.$el);
    toastInitialized = true;
  }

  toast.toast();
}