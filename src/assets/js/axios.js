import axios from "axios";
import that from "@/main";

axios.defaults.timeout = 10000;

axios.interceptors.request.use(
  config => {
    return config;
  },
  error => {
    that.$toast("网络异常，请稍后尝试刷新以重新获取数据", "error");
    return Promise.error(error);
  });

axios.interceptors.response.use(
  response => {
    return Promise.resolve(response);
  },
  error => {
    that.$toast("网络异常，请稍后尝试刷新以重新获取数据", "error");
    return Promise.reject(error);
  });