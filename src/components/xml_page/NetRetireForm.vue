<template>
  <div v-if="display" class="net-retire-form">
    <div class="row">
      <label>地面站</label>
      <select class="row-input" v-model="selectedGroundStation">
        <option
          v-for="groundStation of groundStations"
          :key="groundStation.DMZBS"
          :value="groundStation.DMZBS"
        >{{ groundStation.DMZBS }}</option>
      </select>
    </div>
    <div class="row">
      <label>维护开始时间</label>
      <input v-model="startTime" class="row-input" type="text" placeholder="yyyyMMddHHmmss" />
    </div>
    <div class="row">
      <label>维护结束时间</label>
      <input v-model="endTime" class="row-input" type="text" placeholder="yyyyMMddHHmmss" />
    </div>
    <div class="row">
      <label>原因</label>
      <textarea v-model="reason" class="row-input"></textarea>
    </div>
    <div class="button-group">
      <button class="cancel-button" @click="display = false">取消</button>
      <button class="confirm-button" @click="onConfirmClick">确定</button>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import urls from "@/assets/js/urls";
import util from "@/assets/js/util";

export default {
  name: "NetRetireForm",
  components: {},
  mounted() {
    this.requestGroundStations();
  },
  data() {
    return {
      display: false,
      groundStations: [],
      selectedGroundStation: "",
      startTime: util.formatDate(new Date(), "yyyyMMddHHmmss"),
      endTime: util.formatDate(new Date(), "yyyyMMddHHmmss"),
      reason: ""
    };
  },
  methods: {
    show() {
      this.display = true;
    },
    requestGroundStations() {
      let that = this;
      axios.get(urls.database.groundStation).then(response => {
        that.groundStations = response.data;
      });
    },
    onConfirmClick() {
      let that = this;
      
      let data = new FormData();
      data.append("groundStation", that.selectedGroundStation);
      data.append("startTime", that.startTime);
      data.append("endTime", that.endTime);
      data.append("reason", that.reason);

      axios.post(urls.netRetireStat.add, data).then(response => {
        if (response.data) {
          that.$toast("已发送");
          that.$emit("ok");
          that.display = false;
        } else {
          that.$toast("失败，请联系维护人员", "error");
        }
      });
    }
  }
};
</script>

<style scoped>
.net-retire-form {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 600px;
  height: 350px;
  background-color: #fff;
  border-radius: 5px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  padding: 10px;
}

.row {
  display: flex;
  line-height: 20px;
  margin-bottom: 10px;
}

.row label {
  flex: 1;
  text-align: right;
  margin-right: 10px;
  padding: 10px;
}

.row-input {
  flex: 3;
}

.row input,
.row select,
.row textarea {
  background-color: #eee;
  border: none;
  border-radius: 2px;
  outline: none;
  padding: 10px;
}

.row select {
  cursor: pointer;
}

.row textarea {
  resize: none;
  height: 120px;
  max-height: 120px;
}

.button-group {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  text-align: right;
  height: 40px;
  padding: 0 10px;
}

.cancel-button,
.confirm-button {
  border: none;
  background: none;
  padding: 0 10px;
  border-radius: 2px;
  line-height: 30px;
  margin-left: 10px;
  cursor: pointer;
  outline: none;
}

.cancel-button {
  color: #888;
}

.confirm-button {
  color: #26a;
}

.cancel-button:active,
.confirm-button:active {
  background-color: #eee;
}
</style>