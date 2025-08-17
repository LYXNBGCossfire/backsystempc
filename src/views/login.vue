<template>
  <div class="loginbox">
    <el-card shadow="always" :body-style="{ padding: '20px' }">
      <div slot="header" class="head">
        <span>理赔管理系统</span>
      </div>

      <el-form label-position="left">
        <el-form-item>
          <!-- <template slot="label">
            <span>账号</span>
          </template> -->

          <el-input
            prefix-icon="el-icon-user"
            v-model="username"
            placeholder="账号"
          ></el-input>
        </el-form-item>
        <el-form-item>
          <!-- <template slot="label">
            <span>密码</span>
          </template> -->
          <el-input
            :type="type"
            prefix-icon="el-icon-unlock"
            v-model="password"
            placeholder="密码"
          >
            <i
              slot="suffix"
              class="icon-style"
              :class="elIcon"
              autocomplete="auto"
              @click="flag = !flag"
            />
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            :disabled="$store.getters['login/disabled']"
            @click="login"
            style="width: 100%"
            >登陆</el-button
          >
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>


<script>
import { login } from "../api/login";
export default {
  data() {
    return {
      username: "",
      password: "",
      flag: false,
    };
  },
  created(){
    // this.enterLogin();
  },
  computed: {
    type() {
      return this.flag ? "text" : "password";
    },
    elIcon() {
      return this.flag ? "el-icon-view" : "el-icon-minus";
    },
  },
  methods: {
    enterLogin(){
            // document.onkeydown = e =>{
            //     //13表示回车键
            //     if (e.keyCode === 13 ) {
            //     //回车后执行搜索方法
            //         this.login()
            //     }
            // }
        },
    login() {
      login(this.username, this.$md5(this.password)).then((res) => {
        if (res.data.code == 200) {
          localStorage.setItem('roleId',res.data.data.ROLE_ID);
          localStorage.setItem('name',res.data.data.NAME);
          this.$router.replace({ name: "HomeIndex" });
        }
        else{
          this.$message({
          message: "密码错误",
          type: "error",
        });
        }
      }).catch(()=>{
        this.$message({
          message: "密码错误",
          type: "error",
        });
      });
    },
  },
  destroyed(){
    // document.onkeydown = null;
  },
};
</script>

<style lang="scss" scoped>
.loginbox {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background-image: url("../../public/bg_login2.png");
  background-color: rgba($color: #c1c1c1, $alpha: 0.2);
  background-repeat: no-repeat;
  // background:transparent;
  .el-card {
    position: relative;
    width: 35%;
    margin: 40px auto;
    .head {
      text-align: center;
    }
  }
}
</style>