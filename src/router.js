import Vue from "vue";
import VueRouter from "vue-router";
import XmlPageIndex from "@/views/xml_page/XmlPageIndex.vue";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "xmlPageIndex",
    component: XmlPageIndex
  }
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes
});

export default router;
