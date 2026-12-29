<template>
  <div v-if="show" class="toast" :class="type">{{ text }}</div>
</template>

<script>
export default {
  name: "Toast",
  props: ["text", "type", "duration"],
  data() {
    return {
      show: false,
      currentTimeout: ""
    };
  },
  methods: {
    toast() {
      let that = this;
      if (that.currentTimeout) {
        window.clearTimeout(that.currentTimeout);
      }
      that.show = true;
      that.currentTimeout = window.setTimeout(p => {
        that.currentTimeout = "";
        that.show = false;
      }, that.duration);
    }
  }
};
</script>

<style scoped>
.toast {
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 10px 20px;
  z-index: 9999;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  border-radius: 5px;
  border: none;
  background-color: #f8f8f8;
  animation: fade-in-down 0.2s ease-out;
}

.toast.error {
  background-color: #faa;
  color: #600;
}

.toast.warn {
  background-color: #fda;
  color: #640;
}
</style>