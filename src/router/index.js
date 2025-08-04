import { createRouter, createWebHistory } from "vue-router";
const routes = [
  {
    name: "Main",
    path: "/",
    component: () => import("@/views/HomePage.vue"),
    meta: {
      title: "Home Page",
    },
  },
  {
    name: "ShowTodos",
    path: "/show",
    component: () => import("@/views/showTo.vue"),
    meta: {
      title: "Show Todos",
    },
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  document.title = to.meta.title;
  next();
});

export default router;
