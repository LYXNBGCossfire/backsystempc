<template>
  <div class="UserBox">
    <el-card class="cardBox" shadow="always" :body-style="{ padding: '20px' }">
      <div slot="header" class="head">
        <div>
          <span>用户列表</span>
          <el-button
            type="success"
            size="small"
            class="el-icon-plus"
            style="margin-left: 50px"
            @click="addShow = true"
            >添加</el-button
          >
        </div>

        <div>
          <el-tooltip
            class="item"
            effect="dark"
            content="刷选列"
            placement="top-start"
          >
            <el-dropdown
              class="avatar-container right-menu-item hover-effect"
              trigger="click"
              :hide-on-click="false"
            >
              <div class="avatar-wrapper">
                <el-button
                  style="margin-left: 10px"
                  type="text"
                  size="default"
                  class="el-icon-s-grid userButton"
                ></el-button>
              </div>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item v-for="e in checkArr" :key="e.label">
                  <el-checkbox
                    v-model="e.ischeack"
                    :label="e.label"
                    :indeterminate="false"
                  ></el-checkbox>
                </el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </el-tooltip>
          <el-tooltip
            class="item"
            effect="dark"
            content="导出"
            placement="top-start"
          >
            <el-button
              :loading="excelLoading"
              style="margin-left: 10px"
              type="text"
              size="default"
              class="el-icon-folder-opened userButton"
              @click="userExcel"
            ></el-button>
          </el-tooltip>
          <el-tooltip
            class="item"
            effect="dark"
            content="打印"
            placement="top-start"
          >
            <el-button
              type="text"
              size="default"
              class="el-icon-printer userButton"
              @click="billPrintClick"
            ></el-button>
          </el-tooltip>
        </div>
      </div>
      <el-table
        id="printId"
        v-loading="isloading"
        :data="userTable"
        border
        :default-sort="{ prop: 'id ', order: 'descending' }"
        :header-cell-style="{ 'text-align': 'center' }"
        :cell-style="{ 'text-align': 'center' }"
      >
        <el-table-column
          prop="id"
          label="ID"
          sortable
          v-if="checkArr[0].ischeack"
        ></el-table-column>
        <el-table-column
          prop="name"
          label="姓名"
          v-if="checkArr[1].ischeack"
        ></el-table-column>
        <el-table-column
          prop="loginName"
          label="登录名"
          v-if="checkArr[2].ischeack"
        ></el-table-column>
        <el-table-column prop="roleName" label="所属角色"></el-table-column>
        <el-table-column label="状态">
          <template slot-scope="scope">
            <el-switch
              class="switch"
              v-model="scope.row.status"
              :active-value="1"
              :inactive-value="2"
              active-text="正常"
              inactive-text="禁止"
              active-color="rgb(32,198,83)"
              inactive-color="rgb(233,44,54)"
              @change="changeStatus(scope.row)"
            >
            </el-switch>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template slot-scope="scope">
            <el-button size="mini" type="primary" @click="editUser(scope.row)"
              >编辑</el-button
            >
            <el-button size="mini" type="danger" @click="del(scope.row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page.sync="form.currentPage"
        :page-sizes="[2, 10, 20, 50, 100]"
        :page-size="form.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="count"
      >
      </el-pagination>
    </el-card>
    <el-dialog title="添加用户" :visible.sync="addShow" width="50%">
      <el-form
        :model="dialogform"
        ref="form"
        label-width="80px"
        :inline="false"
        size="normal"
      >
        <el-form-item label="姓名">
          <el-input v-model="dialogform.addname"></el-input>
        </el-form-item>
        <el-form-item label="登录名">
          <el-input v-model="dialogform.addloginName"></el-input>
        </el-form-item>
        <el-form-item label="登录密码">
          <el-input v-model="dialogform.addpassword"></el-input>
        </el-form-item>
        <el-form-item label="角色选择">
          <el-select
            v-model="dialogform.addroleName"
            value-key=""
            placeholder=""
            filterable
          >
            <el-option
              v-for="item in roleOptions"
              :key="item.label"
              :label="item.label"
              :value="item.val"
            >
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>

      <span slot="footer">
        <el-button @click="addShow = false">取消</el-button>
        <el-button type="primary" @click="addUser">提交</el-button>
      </span>
    </el-dialog>
    <el-dialog title="修改用户" :visible.sync="isShow" width="50%">
      <el-form
        :model="dialogform"
        ref="form"
        label-width="80px"
        :inline="false"
        size="normal"
      >
        <el-form-item label="姓名">
          <el-input v-model="dialogform.name"></el-input>
        </el-form-item>
        <el-form-item label="登录名">
          <el-input v-model="dialogform.loginName"></el-input>
        </el-form-item>
        <el-form-item label="登录密码">
          <el-input v-model="dialogform.password"></el-input>
        </el-form-item>
        <el-form-item label="角色选择">
          <el-select
            v-model="dialogform.roleName"
            value-key=""
            placeholder=""
            filterable
          >
            <el-option
              v-for="item in roleOptions"
              :key="item.label"
              :label="item.label"
              :value="item.val"
            >
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>

      <span slot="footer">
        <el-button @click="isShow = false">取消</el-button>
        <el-button type="primary" @click="updateUser">提交</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
// import {exportExcel} from '../assets/js/index'
import print from "print-js"
import {
  userList,
  addSelected,
  updateUser,
  addUser,
  deleteUser,
  userExcel,
} from "@/api/user.js"
export default {
  name: "user",
  data() {
    return {
      excelLoading: false,
      isShow: false,
      addShow: false,
      isloading: false,
      userTable: [],
      form: {
        pageSize: 10,
        pageBegin: 1,
        currentPage: 1,
      },
      count: 400,
      dialogform: {
        name: "",
        id: "",
        loginName: "",
        password: "",
        roleName: "",
        addname: "",
        addloginName: "",
        addpassword: "",
        addroleName: "",
        status: "",
      },
      roleOptions: [],
      checkArr: [
        { label: "ID", ischeack: true },
        { label: "姓名", ischeack: true },
        { label: "登录名", ischeack: true },
      ],
    }
  },
  created() {
    this.userList()
    this.addSelected()
  },
  methods: {
    billPrintClick() {
      // const style = '@page {margin:0 10mm};'//打印时去掉眉页眉尾
      //打印为什么要去掉眉页眉尾？因为眉页title时打印当前页面的title，相当于是获取html中title标签里面的内容，但是比如我打印的内容只是一个弹框里面的内容，是没有title的，这时候就会出现undefined，为了避免出现这种情况，就可以隐藏眉页眉尾
      printJS({
        printable: "printId", // 标签元素id
        type: "html",
        header: "",
        targetStyles: ["*"],
        // style
      })
      //各个配置项
      //printable:要打印的id。
      //type:可以是 html 、pdf、 json 等。
      //properties:是打印json时所需要的数据属性。
      //gridHeaderStyle和gridStyle都是打印json时可选的样式。
      //repeatTableHeader:在打印JSON数据时使用。设置为时false，数据表标题将仅在第一页显示。
      //scanStyles:设置为false时，库将不处理应用于正在打印的html的样式。使用css参数时很有用，此时自己设置的原来想要打印的样式就会失效，在打印预览时可以看到效果
      //targetStyles: [’*’],这样设置继承了页面要打印元素原有的css属性。
      //style:传入自定义样式的字符串，使用在要打印的html页面 也就是纸上的样子。
      //ignoreElements：传入要打印的div中的子元素id，使其不打印。非常好用
    },
    changeStatus(data) {
      console.log(data)
      let params = {
        id: String(data.id),
        name: data.name,
        status: String(data.status),
        password: "",
        roleId: "",
        loginName: "",
      }
      updateUser(params).then((res) => {
        console.log(res)
        if (res.data.code == 200) {
          this.$message({
            type: "success",
            message: res.data.msg,
          })
        }
      })
    },
    addUser() {
      let params = {
        id: "",
        loginName: this.dialogform.addloginName,
        name: this.dialogform.addname,
        password: this.$md5(this.dialogform.addpassword),
        roleId: this.dialogform.addroleName,
        status: this.dialogform.status,
      }
      addUser(params).then((res) => {
        if (res.data.code == 200) {
          this.$message({
            message: res.data.msg,
            type: "success",
          })
          this.addShow = false
          this.userList()
        } else {
          this.$message({
            message: res.data.msg,
            type: "error",
          })
        }
      })
    },
    updateUser() {
      let params = {
        id: this.dialogform.id,
        loginName: this.dialogform.loginName,
        name: this.dialogform.name,
        password: this.$md5(this.dialogform.password),
        roleId: this.dialogform.roleName,
        status: String(this.dialogform.status),
      }
      updateUser(params).then((res) => {
        // console.log(res)
        if (res.data.code == 200) {
          this.$message({
            type: "success",
            message: res.data.msg,
          })
          this.isShow = false
        }
      })
    },
    addSelected() {
      addSelected().then((res) => {
        for (let i in res.data.data) {
          let obj = {
            label: res.data.data[i],
            val: i,
          }
          this.roleOptions.push(obj)
        }
      })
    },
    userList() {
      this.isloading = true
      userList(this.form.pageBegin, this.form.pageSize, "", "").then((res) => {
        this.userTable = res.data.data.data
        this.count = res.data.data.count
        this.isloading = false
      })
    },
    del(data) {
      this.$confirm("此操作将永久删除该文件, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          let params = {
            id: data.id,
            loginName: data.loginName,
            name: data.name,
            password: data.password,
            roleId: data.roleId,
            status: data.status,
          }
          deleteUser(params).then((res) => {
            console.log(res)
            if (res.data.code == 200) {
              this.$message({
                type: "success",
                message: "删除成功!",
              })
              this.userList()
            } else {
              this.$message({
                type: "error",
                message: res.data.msg,
              })
            }
          })
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          })
        })
    },
    userExcel() {
      this.excelLoading = true
      userExcel(
        "",
        "",
        this.form.pageBegin,
        this.form.pageSize,
        "",
        this.form.password
      ).then((res) => {
        this.excelLoading = false
        console.log(res)
        const link = document.createElement("a")
        let blob = new Blob([res.data], {
          type: "application/vnd.ms-excel",
        })
        link.style.display = "none"
        link.href = URL.createObjectURL(blob)
        link.download = "用户管理.xls"
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      })
    },
    handleSizeChange(val) {
      this.form.pageSize = val
      this.form.pageBegin = 1
      this.form.currentPage = 1
      this.userList()
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.form.pageBegin = val
      // console.log(`当前页: ${val}`);
      this.userList()
    },
    editUser(data) {
      // console.log(data)
      this.isShow = true
      this.dialogform.id = data.id
      this.dialogform.status = data.status
      this.dialogform.name = data.name
      this.dialogform.loginName = data.loginName
      this.dialogform.roleName = String(data.roleId)
    },
  },
}
</script>

<style lang="scss" scoped>
.UserBox {
  .cardBox {
    width: 95%;
    margin: 10px auto;
    .head {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }
}
</style>
