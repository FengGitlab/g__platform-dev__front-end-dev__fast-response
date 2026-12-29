<template>
  <div id="app">
    <div class="nav">
      <router-link to="/">首页</router-link>
    </div>
    <router-view/>
  </div>
</template>

<script>

</script>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
}

.nav {
  display: none;
}


</style>