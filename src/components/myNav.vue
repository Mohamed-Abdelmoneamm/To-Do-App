<template>
  <div class="main">
    <ul>
      <li v-for="route in router.options.routes" :key="route.name">
        <RouterLink :to="{ name: route.name }">{{
          route.meta.title
        }}</RouterLink>
      </li>
    </ul>
  </div>
</template>
<script setup>
import { useRouter } from "vue-router";
const router = useRouter();
console.log(router);
</script>

<style scoped lang="scss">
ul {
  margin: 0;
  display: flex;
  justify-content: center;
  gap: 30px;
  list-style: none;
  padding: 10px 0;
  background: #42a37b;
  a {
    color: white;
    text-decoration: none;
    font-size: 18px;
    &.router-link-active {
      text-decoration: underline;
    }
  }
}
</style>
