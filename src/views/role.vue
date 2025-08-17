<template>
  <div class="roleBox">
    <el-card class="cardBox" shadow="always" :body-style="{ padding: '20px' }">
      <div slot="header" class="head">
        <div>
          <span>角色管理</span>
          <el-button
            type="success"
            size="small"
            class="el-icon-plus"
            style="margin-left: 50px"
            @click="addShow = true"
            >添加</el-button
          >
        </div>
      </div>
      <el-table
        v-loading="tableLoading"
        :data="userTable"
        border
        stripe
        :default-sort="{ prop: 'id ', order: 'descending' }"
        :header-cell-style="{ 'text-align': 'center' }"
        :cell-style="{ 'text-align': 'center' }"
      >
        <el-table-column prop="id" label="ID" sortable></el-table-column>
        <el-table-column prop="name" label="角色名"></el-table-column>
        <el-table-column prop="remark" label="备注"></el-table-column>
        <el-table-column label="操作">
          <template slot-scope="scope">
            <el-button size="mini" type="primary" @click="editRole(scope.row)"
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
        :page-sizes="[1, 10, 20, 50, 100]"
        :page-size="form.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="count"
      >
      </el-pagination>
    </el-card>
    <el-dialog title="添加角色" :visible.sync="addShow" width="50%">
      <el-form
        :model="dialogform"
        ref="form"
        label-width="80px"
        :inline="false"
        size="normal"
      >
        <el-form-item label="角色名">
          <el-input v-model="dialogform.addName"></el-input>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="dialogform.addremark" type="textarea"></el-input>
        </el-form-item>
      </el-form>

      <span slot="footer">
        <el-button @click="addShow = false">取消</el-button>
        <el-button type="primary" @click="addRole">提交</el-button>
      </span>
    </el-dialog>
    <el-dialog title="修改角色" :visible.sync="isShow" width="50%">
      <el-form
        :model="dialogform"
        ref="form"
        label-width="80px"
        :inline="false"
        size="normal"
      >
        <el-form-item label="角色名">
          <el-input v-model="dialogform.name"></el-input>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="dialogform.remark" type="textarea"></el-input>
        </el-form-item>
      </el-form>

      <span slot="footer">
        <el-button @click="isShow = false">取消</el-button>
        <el-button type="primary" @click="updateRole">提交</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { roleList, updateRole, addRole, deleteRole } from "@/api/role.js"
export default {
  name: "role",
  data() {
    return {
      tableLoading: false,
      isShow: false,
      addShow: false,
      userTable: [],
      form: {
        pageSize: 10,
        pageBegin: 1,
        currentPage: 1,
      },
      count: 400,
      dialogform: {
        id: "",
        name: "",
        remark: "",
        addName: "",
        addremark: "",
      },
      roleOptions: [
        { label: "管理员", value: "管理员" },
        { label: "普通用户", value: "普通用户" },
      ],
    }
  },
  created() {
    this.roleList()
  },
  methods: {
    roleList() {
      this.tableLoading = true
      roleList(this.form.pageBegin, this.form.pageSize, "", "").then((res) => {
        this.count = res.data.data.count
        this.userTable = res.data.data.data
        this.tableLoading = false
      })
    },
    updateRole() {
      let params = {
        id: this.dialogform.id,
        name: this.dialogform.name,
        remark: this.dialogform.remark,
      }
      updateRole(params).then((res) => {
        if (res.data.code == 200) {
          this.$message({
            message: res.data.msg,
            type: "success",
          })
          this.isShow = false
          this.roleList()
        } else {
          this.$message({
            message: res.data.msg,
            type: "error",
          })
        }
      })
    },
    addRole() {
      let params = {
        id: "",
        name: this.dialogform.addName,
        remark: this.dialogform.addremark,
      }
      addRole(params).then((res) => {
        if (res.data.code == 200) {
          this.$message({
            message: res.data.msg,
            type: "success",
          })
          this.addShow = false
          this.roleList()
        } else {
          this.$message({
            message: res.data.msg,
            type: "error",
          })
        }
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
            name: data.name,
            remark: data.remark,
          }
          deleteRole(params).then((res) => {
            if (res.data.code == 200) {
              this.$message({
                type: "success",
                message: "删除成功!",
              })
              this.roleList()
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
    handleSizeChange(val) {
      this.form.pageSize = val
      this.form.pageBegin = 1
      this.form.currentPage = 1
      this.roleList()
    },
    handleCurrentChange(val) {
      this.form.pageBegin = val
      this.roleList()
    },
    editRole(data) {
      this.isShow = true
      this.dialogform.name = data.name
      this.dialogform.remark = data.remark
      this.dialogform.id = data.id
    },
  },
}
</script>

<style lang="scss" scoped>
.roleBox {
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
