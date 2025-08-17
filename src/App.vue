<template>
  <div id="app">
      <router-view v-if="isRouterShow"></router-view>
  </div>
</template>


<script>
export default {
  name: "App",
  provide(){
    return {
      reload:this.reload
    }
  },
  data(){
    return {
      isRouterShow:true,
    }
  },
  methods:{
    reload(){
      this.isRouterShow = false;
      this.$nextTick(()=>{
        this.isRouterShow = true
      })
    },
  }
}
</script>
<style lang="scss">
@import "./assets/css/elementui";

* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}
// html,body{
//   margin: 0;
//   padding: 0;
// }
#app {
  height: 100vh;
}
</style>
