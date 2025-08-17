<template>
  <div class="homeClass">
    <div>
      <h2>欢迎使用理赔管理系统 !</h2>
      <!-- <img src="../../public/351.jpg" alt="" /> -->
    </div>
  </div>
</template>

<script>
export default {
  mounted() {},
  methods: {},
}
</script>

<style lang="scss" scoped>
.homeClass {
  background-image: url("../../public/351.jpg");
  background-repeat: no-repeat;
  height: 90%;
  // width: 100%;
  background-size: cover;
  div {
    // width: 70%;
    // margin: 150px auto;
    text-align: center;

    h2 {
      text-align: center;
      font-size: 28px;
      // color: #91ADDC;
      color: #fff;
    }
  }
}
</style>
