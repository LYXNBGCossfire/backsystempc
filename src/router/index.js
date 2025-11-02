import Vue from "vue"
import VueRouter from "vue-router"
import Layout from "../layout/index.vue"

Vue.use(VueRouter)

//处理路由跳转时重复点击时的报错，需要重写push方法
//首先保存原型对象的方法
const originalreplace = VueRouter.prototype.replace
//重写push方法，location参数是为了告诉原来的push方法往哪里跳（传递哪些参数）
VueRouter.prototype.replace = function replace(location) {
  return originalreplace.call(this, location).catch((err) => err)
}
const routes = [
  {
    path: "/login",
    name: "Login",
    component: () => import("../views/login.vue"),
  },
  {
    path: "/",
    name: "Home",
    component: Layout,
    redirect: "index",
    children: [
      {
        path: "index",
        name: "HomeIndex",
        component: () => import("../views/home.vue"),
        meta: { title: "首页" },
      },
    ],
  },

  {
    path: "/user",
    name: "User",
    component: Layout,
    redirect: "user/index",
    children: [
      {
        path: "index",
        name: "UserIndex",
        component: () => import("../views/User.vue"),
        meta: { title: "用户管理" },
      },
    ],
  },
  {
    path: "/role",
    name: "Role",
    component: Layout,
    redirect: "Role/index",
    children: [
      {
        path: "index",
        name: "RoleIndex",
        component: () => import("../views/role.vue"),
        meta: { title: "角色管理" },
      },
    ],
  },
  {
    path: "/dict",
    name: "Dict",
    component: Layout,
    redirect: "Dict/index",
    children: [
      {
        path: "index",
        name: "DictIndex",
        component: () => import("../views/Dict.vue"),
        meta: { title: "字典管理" },
      },
    ],
  },
  {
    path: "/log",
    name: "Log",
    component: Layout,
    redirect: "log/index",
    children: [
      {
        path: "index",
        name: "LogIndex",
        component: () => import("../views/Log.vue"),
        meta: { title: "登录日志" },
      },
    ],
  },
  {
    path: "/add",
    name: "Add",
    component: Layout,
    // redirect: "add/index",
    children: [
      {
        path: "index",
        name: "AddIndex",
        component: () => import("../views/add.vue"),
        meta: { title: "新增理赔" },
      },
    ],
  },
  {
    path: "/dbList",
    name: "Db",
    component: Layout,
    // redirect: "dbList/index",
    children: [
      {
        path: "index",
        name: "dbList",
        component: () => import("../views/dbList.vue"),
        meta: { title: "待办列表" },
      },
    ],
  },
  {
    path: "/list",
    name: "List",
    component: Layout,
    redirect: "list/index",
    children: [
      {
        path: "index",
        name: "ListIndex",
        component: () => import("../views/list.vue"),
        meta: { title: "理赔列表" },
      },
    ],
  },
  {
    path: "/lbtSetting",
    name: "lbtSetting",
    component: Layout,
    redirect: "lbtSetting/index",
    children: [
      {
        path: "index",
        name: "lbtSettingIndex",
        component: () => import("../views/lbtSetting.vue"),
        meta: { title: "文件上传" },
      },
    ],
  },
  {
    path: "/confirm",
    name: "Confirm",
    component: Layout,
    redirect: "confirm/index",
    children: [
      {
        path: "index",
        name: "ConfirmIndex",
        component: () => import("../views/Confirm.vue"),
        meta: { title: "理赔审核" },
      },
    ],
  },
  {
    path: "/staffAdd",
    name: "staffAdd",
    component: Layout,
    redirect: "staffAdd/index",
    children: [
      {
        path: "index",
        name: "staffAddIndex",
        component: () => import("../views/staffAdd.vue"),
        meta: { title: "新增员工" },
      },
    ],
  },
  {
    path: "/staffList",
    name: "staffList",
    component: Layout,
    redirect: "staffList/index",
    children: [
      {
        path: "index",
        name: "staffListIndex",
        component: () => import("../views/staffList.vue"),
        meta: { title: "员工列表" },
      },
    ],
  },
  {
    path: "/ordertotal",
    name: "ordertotal",
    component: Layout,
    redirect: "ordertotal/index",
    children: [
      {
        path: "index",
        name: "ordertotalIndex",
        component: () => import("../views/orderStatistics.vue"),
        meta: { title: "员工工作统计" },
      },
    ],
  },
  {
    path: "/cliamtotal",
    name: "cliamtotal",
    component: Layout,
    redirect: "cliamtotal/index",
    children: [
      {
        path: "index",
        name: "cliamtotalIndex",
        component: () => import("../views/cliamtotal.vue"),
        meta: { title: "理赔统计" },
      },
    ],
  },
  {
    path: "/reclaim",
    name: "reclaim",
    component: Layout,
    redirect: "reclaim/index",
    children: [
      {
        path: "index",
        name: "reclaimIndex",
        component: () => import("../views/reClaim.vue"),
        meta: { title: "理赔数据上传" },
      },
    ],
  },
  {
    path: "/approval",
    name: "approvalTotal",
    component: Layout,
    redirect: "approvalTotal/index",
    children: [
      {
        path: "index",
        name: "approvalTotalIndex",
        component: () => import("../views/approvalTotal.vue"),
        meta: { title: "审批统计" },
      },
    ],
  },
  {
    path: "/autoupload",
    name: "autoUpload",
    component: Layout,
    redirect: "autoUpload/index",
    children: [
      {
        path: "index",
        name: "autoUploadIndex",
        component: () => import("../views/autoUpload.vue"),
        meta: { title: "自动录入" },
      },
    ],
  },
  // {
  //   path: '/about',
  //   name: 'About',
  //   // route level code-splitting
  //   // this generates a separate chunk (about.[hash].js) for this route
  //   // which is lazy-loaded when the route is visited.
  //   component: () => import(/* webpackChunkName: "about" */ '../views/About.vue')
  // }
]

const router = new VueRouter({
  routes,
})
// router.beforeEach((to, from, next)=>{})

router.beforeEach((to, from, next) => {
  if (to.name !== "Login") {
    if (document.cookie) {
      next()
    } else {
      next({ name: "Login" })
    }
  } else {
    next()
  }
})

export default router
