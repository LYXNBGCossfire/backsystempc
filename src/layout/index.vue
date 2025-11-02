<template>
  <el-container style="height: 100%">
    <el-aside width="auto">
      <el-menu
        :default-active="defaultActive"
        class="el-menu-vertical-demo"
        background-color="rgb(48, 65, 86)"
        text-color="#fff"
        active-text-color="#ffd04b"
        :collapse="isCollapse"
      >
        <!-- <h3 style="color:#fff;text-align:center;font-size:16px;line-height:48px" v-show="!isCollapse">风茂智合理算系统南京港版</h3> -->
        <el-submenu index="0">
          <template slot="title">
            <i class="el-icon-s-home"></i>
            <span slot="title">首页</span>
          </template>
          <el-menu-item-group>
            <el-menu-item
              index="HomeIndex"
              @click="
                $router.replace({ name: 'HomeIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '首页')
                $store.commit('tab/SET_ACTIVEINDEX', '首页')
              "
              >首页</el-menu-item
            >
          </el-menu-item-group>
        </el-submenu>
        <el-submenu index="1" v-if="isShown">
          <template slot="title">
            <i class="el-icon-setting"></i>
            <span slot="title">系统管理</span>
          </template>
          <el-menu-item-group>
            <el-menu-item
              index="UserIndex"
              @click="
                $router.replace({ name: 'UserIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '用户管理')
                $store.commit('tab/SET_ACTIVEINDEX', '用户管理')
              "
              >用户管理</el-menu-item
            >
            <el-menu-item
              index="RoleIndex"
              @click="
                $router.replace({ name: 'RoleIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '角色管理')
                $store.commit('tab/SET_ACTIVEINDEX', '角色管理')
              "
              >角色管理</el-menu-item
            >
            <el-menu-item
              index="DictIndex"
              @click="
                $router.replace({ name: 'DictIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '字典管理')
                $store.commit('tab/SET_ACTIVEINDEX', '字典管理')
              "
              >字典管理</el-menu-item
            >
            <el-menu-item
              index="LogIndex"
              @click="
                $router.replace({ name: 'LogIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '登录日志')
                $store.commit('tab/SET_ACTIVEINDEX', '登录日志')
              "
              >登录日志</el-menu-item
            >
          </el-menu-item-group>
        </el-submenu>
        <el-submenu index="2">
          <template slot="title">
            <i class="el-icon-data-analysis"></i>
            <span slot="title">理赔管理</span>
          </template>
          <el-menu-item-group>
            <el-menu-item
              index="AddIndex"
              v-if="!ifShow"
              @click="
                $router.replace({ name: 'AddIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '新增理赔')
                $store.commit('tab/SET_ACTIVEINDEX', '新增理赔')
              "
              >新增理赔</el-menu-item
            >
            <el-menu-item
              index="dbList"
              v-if="!ifShow"
              @click="
                $router.replace({ name: 'dbList' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '待办列表')
                $store.commit('tab/SET_ACTIVEINDEX', '待办列表')
              "
              >待办列表</el-menu-item
            >
            <el-menu-item
              index="ListIndex"
              @click="
                $router.replace({ name: 'ListIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '理赔列表')
                $store.commit('tab/SET_ACTIVEINDEX', '理赔列表')
              "
              >理赔列表</el-menu-item
            >
            <el-menu-item
              index="autoUploadIndex"
              @click="
                $router.replace({ name: 'autoUploadIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '自动录入')
                $store.commit('tab/SET_ACTIVEINDEX', '自动录入')
              "
              >自动录入</el-menu-item
            >
            <!-- <el-menu-item
              v-if="isShown"
              index="ConfirmIndex"
              @click="
                $router.push({ name: 'ConfirmIndex' }).catch(() => {});
                $store.dispatch('tab/addOpentab', '理赔审核');
                $store.commit('tab/SET_ACTIVEINDEX', '理赔审核');
              "
              >理赔审核</el-menu-item
            > -->
          </el-menu-item-group>
        </el-submenu>
        <el-submenu index="3" v-if="!ifShow">
          <template slot="title">
            <i class="el-icon-s-custom"></i>
            <span slot="title">员工管理</span>
          </template>
          <el-menu-item-group>
            <el-menu-item
              index="staffAddIndex"
              @click="
                $router.replace({ name: 'staffAddIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '新增员工')
                $store.commit('tab/SET_ACTIVEINDEX', '新增员工')
              "
              >新增员工</el-menu-item
            >
            <el-menu-item
              index="staffListIndex"
              @click="
                $router.replace({ name: 'staffListIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '员工列表')
                $store.commit('tab/SET_ACTIVEINDEX', '员工列表')
              "
              >员工列表</el-menu-item
            >
          </el-menu-item-group>
        </el-submenu>
        <el-submenu index="4" v-if="!ifShow">
          <template slot="title">
            <i class="el-icon-pie-chart"></i>
            <span slot="title">统计管理</span>
          </template>
          <el-menu-item-group>
            <el-menu-item
              index="ordertotalIndex"
              @click="
                $router.replace({ name: 'ordertotalIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '员工工作统计')
                $store.commit('tab/SET_ACTIVEINDEX', '员工工作统计')
              "
              >员工工作统计</el-menu-item
            >
            <el-menu-item
              index="cliamtotalIndex"
              @click="
                $router.replace({ name: 'cliamtotalIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '理赔统计')
                $store.commit('tab/SET_ACTIVEINDEX', '理赔统计')
              "
              >理赔统计</el-menu-item
            >
            <el-menu-item
              index="reclaimIndex"
              @click="
                $router.replace({ name: 'reclaimIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '理赔数据上传')
                $store.commit('tab/SET_ACTIVEINDEX', '理赔数据上传')
              "
              >理赔数据上传</el-menu-item
            >
            <el-menu-item
              index="approvalTotalIndex"
              @click="
                $router.replace({ name: 'approvalTotalIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '审批统计')
                $store.commit('tab/SET_ACTIVEINDEX', '审批统计')
              "
              >审批统计</el-menu-item
            >
          </el-menu-item-group>
        </el-submenu>
        <el-submenu index="5">
          <template slot="title">
            <i class="el-icon-data-analysis"></i>
            <span slot="title">设置</span>
          </template>
          <el-menu-item-group>
            <el-menu-item
              index="lbtSettingIndex"
              @click="
                $router.replace({ name: 'lbtSettingIndex' }).catch(() => {})
                $store.dispatch('tab/addOpentab', '文件上传')
                $store.commit('tab/SET_ACTIVEINDEX', '文件上传')
              "
              >文件上传</el-menu-item
            >
          </el-menu-item-group>
        </el-submenu>
      </el-menu>
    </el-aside>
    <el-container class="el-right">
      <el-header>
        <div class="headBox">
          <div class="headBox-left">
            <el-button
              type="text"
              size="default"
              :class="classStyle"
              @click="isCollapse = !isCollapse"
            ></el-button>
            <el-button
              type="text"
              size="default"
              class="el-icon-refresh-right elIcon"
              @click="reload"
            ></el-button>
          </div>
          <div class="headBox-center"><span>理赔管理系统</span></div>

          <div class="headBox-right">
            <el-button
              style="margin-right: 10px"
              type="text"
              size="default"
              class="el-icon-rank elIcon"
              @click="screen"
            ></el-button>
            <el-dropdown
              class="avatar-container right-menu-item hover-effect"
              trigger="click"
            >
              <div class="avatar-wrapper">
                <div>
                  <img src="../../public/head.png" class="user-avatar" />
                </div>

                <el-button type="text" size="default">{{
                  isShowName
                }}</el-button>
                <i class="el-icon-caret-bottom" />
              </div>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item @click.native="dialogopen = true"
                  >修改密码</el-dropdown-item
                >
                <el-dropdown-item @click.native="outLogin"
                  >退出</el-dropdown-item
                >
              </el-dropdown-menu>
            </el-dropdown>
          </div>
        </div>
        <div class="tabBox">
          <el-tabs
            v-model="activeIndex"
            type="card"
            tab-position="top"
            closable
            @tab-click="tabClick"
            @tab-remove="tabRemove"
          >
            <el-tab-pane
              v-for="item in openTab"
              :key="item"
              :label="item"
              :name="item"
            >
            </el-tab-pane>
          </el-tabs>
        </div>
      </el-header>
      <el-main>
        <keep-alive :exclude="['list', 'stafflist']" :include="keepLiveRouter">
          <router-view></router-view>
        </keep-alive>
      </el-main>
    </el-container>
    <el-dialog title="修改密码" :visible.sync="dialogopen" width="30%">
      <el-input
        v-model="password"
        type="password"
        size="normal"
        clearable
      ></el-input>

      <span slot="footer">
        <el-button @click="dialogopen = false">关闭</el-button>
        <el-button type="primary" @click="authupdate">确定修改</el-button>
      </span>
    </el-dialog>
  </el-container>
</template>

<script>
import { authupdate } from "@/api/user.js"
// const screenfull = require('screenfull')
import screenfull from "screenfull"
export default {
  inject: ["reload"],
  data() {
    return {
      isShown: false,
      isShowing: false,
      fullscreen: false,
      defaultActive: "HomeIndex",
      isCollapse: false,
      classStyle: "el-icon-s-fold",
      password: "",
      dialogopen: false,
      ifShow: false,
      keepLiveRouter: [],
    }
  },
  created() {
    this.defaultActive = this.$route.name
    // this.$router.replace({ name: this.$router.currentRoute.name })
    this.addOpen(this.$router.currentRoute.meta.title)
    this.activeIndex = this.$router.currentRoute.meta.title
    this.isShow()
  },
  mounted() {
    console.log(this.$router, "this.$router")
  },
  computed: {
    isShowName() {
      return localStorage.name
    },
    openTab: {
      get() {
        return this.$store.state.tab.openTab
      },
      set(val) {
        return this.$store.commit("tab/SET_OPENTAB", val)
      },
    },
    activeIndex: {
      get() {
        return this.$store.state.tab.activeIndex
      },
      set(val) {
        return this.$store.commit("tab/SET_ACTIVEINDEX", val)
      },
    },

    tabsArry() {
      return this.$router.options.routes.filter((e) => {
        return e.name != "Login"
      })
      // return this.$router.options.routes;
    },
  },
  watch: {
    activeIndex: {
      immediate: true,
      handler(value) {
        const val = this.tabsArry.filter((e) => {
          return value == e.children[0].meta.title
        })
        // console.log(val);
        this.defaultActive = val[0].children[0].name
      },
    },
  },
  methods: {
    open() {
      this.$confirm("修改完密码后需重新登录", "提示", {
        confirmButtonText: "确定",
        type: "warning",
      }).then(() => {
        this.outLogin()
      })
    },
    isShow() {
      if (localStorage.roleId == 1 || localStorage.roleId == 3) {
        this.isShown = true
      } else {
        this.isShown = false
      }
      if (
        localStorage.roleId == 1 ||
        localStorage.roleId == 3 ||
        localStorage.name == "刘惠"
      ) {
        this.isShowing = true
      } else {
        this.isShowing = false
      }

      if (localStorage.roleId == 4) {
        this.ifShow = true
      } else {
        this.ifShow = false
      }
    },
    authupdate() {
      let params = {
        name: localStorage.name,
        password: this.$md5(this.password),
      }
      authupdate(params).then((res) => {
        // console.log(res)
        if (res.data.code == 200) {
          this.$message({
            type: "success",
            message: "修改成功",
          })
          this.dialogopen = false
          this.open()
        }
      })
    },
    outLogin() {
      this.$router.replace({ name: "Login" })
      this.$store.commit("tab/SET_CLEOPENTAB")
      document.cookie = "name=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;"

      // this.$cookies.remove("name");
    },
    addOpen(data) {
      const flag = this.openTab.indexOf(data)
      let pos = true
      if (flag < 0) {
        pos = false
      }
      // console.log(flag,pos)
      if (!pos) {
        this.$store.commit("tab/SET_OPENTAB", data)
      }
    },
    screen() {
      // 如果不允许进入全屏，发出不允许提示
      if (!screenfull.isEnabled) {
        this.$message("您的浏览器不能全屏")
        return false
      }
      screenfull.toggle()
      // this.$message.success("全屏啦");
    },
    tabClick(data) {
      this.tabsArry.forEach((e) => {
        if (data.label == e.children[0].meta.title) {
          this.defaultActive = e.children[0].name
          this.$router.replace({ name: this.defaultActive })
          this.activeIndex = data.label
        }
      })
    },
    tabRemove(data) {
      let pos = this.openTab.findIndex((e) => {
        return e == data
      })
      this.$store.commit("tab/DEL_OPENTAB", pos)
      if (this.openTab.length == 0) {
        this.$store.commit("tab/SET_OPENTAB", "首页")
        this.$router.replace({ name: "HomeIndex" })
        this.activeIndex = "首页"
      } else {
        if (data == this.activeIndex) {
          let tabs = this.openTab[pos - 1] || this.openTab[pos + 1]
          this.tabsArry.forEach((e) => {
            if (tabs == e.children[0].meta.title) {
              this.defaultActive = e.children[0].name
              this.$router.replace({ name: this.defaultActive })
              this.activeIndex = tabs
            }
          })
        }
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.el-container {
  .el-right {
    .el-header {
      padding: 0;
      width: 100%;
      height: 95px !important;
      .el-button {
        color: black;
      }
      .headBox {
        display: flex;
        justify-content: space-between;
        border-bottom: 1px solid gray;
        align-items: center;
        .headBox-right {
          .avatar-wrapper {
            display: flex;
            align-items: center;
          }
        }
      }
      .tabBox {
        height: 45px;
        overflow-x: auto;
        // border-bottom: 1px solid gray;
        .el-tabs {
          .el-tabs__item.is_active {
            background-color: rgb(56, 174, 113) !important;
          }
        }
      }
      .user-avatar {
        cursor: pointer;
        width: 20px;
        height: 20px;
        border-radius: 5px;
      }
      .el-icon-rank {
        transform: rotate(45deg);
      }
    }
    .el-main {
      position: relative;
      padding: 0;
    }
  }
}
.el-menu {
  height: 100%;
  border: none;
  .el-submenu {
    .el-menu-item:hover {
      background-color: #001528 !important;
    }
    .el-menu-item-group {
      background-color: #1f2d3d !important;
    }

    .el-menu-item {
      min-width: 0 !important;
      background-color: #1f2d3d !important;
    }
  }
}
.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 200px;
  min-height: 400px;
}
</style>
