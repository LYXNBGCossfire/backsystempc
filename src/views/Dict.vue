<template>
  <div class="dictBox">
    <el-card class="cardBox" shadow="always" :body-style="{ padding: '20px' }">
      <div slot="header" class="head">
        <div>
          <span>字典管理</span>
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
              style="margin-left: 10px"
              type="text"
              size="default"
              class="el-icon-folder-opened userButton"
              :loading="excelLoading"
              @click="dictExcel"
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
        id="dicttableid"
        v-loading="dictLoading"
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
          label="名称"
          v-if="checkArr[1].ischeack"
        ></el-table-column>
        <el-table-column
          prop="parentName"
          label="所属父类"
          v-if="checkArr[2].ischeack"
        ></el-table-column>
        <el-table-column prop="remark" label="备注"></el-table-column>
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
    <el-dialog title="添加字典" :visible.sync="addShow" width="50%">
      <el-form
        class="formAdd"
        :model="dialogform"
        ref="form"
        label-width="80px"
        :inline="false"
        size="normal"
      >
        <el-form-item label="名称">
          <el-input v-model="dialogform.addname"></el-input>
        </el-form-item>
        <el-form-item label="父类">
          <el-select
            v-model="dialogform.addparentName"
            value-key=""
            placeholder=""
            filterable
          >
            <el-option
              v-for="item in parents"
              :key="item.label"
              :label="item.label"
              :value="item.val"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="dialogform.addremark"></el-input>
        </el-form-item>
      </el-form>

      <span slot="footer">
        <el-button @click="addShow = false">取消</el-button>
        <el-button type="primary" @click="addDict">提交</el-button>
      </span>
    </el-dialog>
    <el-dialog title="修改字典" :visible.sync="isShow" width="50%">
      <el-form
        :model="dialogform"
        ref="form"
        label-width="80px"
        :inline="false"
        size="normal"
      >
        <el-form-item label="名称">
          <el-input v-model="dialogform.name"></el-input>
        </el-form-item>
        <el-form-item label="父类">
          <el-select
            disabled
            v-model="dialogform.parentName"
            value-key=""
            placeholder=""
            filterable
          >
            <el-option
              v-for="item in parents"
              :key="item.label"
              :label="item.label"
              :value="item.val"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="dialogform.remark"></el-input>
        </el-form-item>
      </el-form>

      <span slot="footer">
        <el-button @click="isShow = false">取消</el-button>
        <el-button type="primary" @click="updateDict">提交</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import print from "print-js"
import {
  dictList,
  dictExcel,
  addSelectDict,
  updateDict,
  addDict,
  deleteDict,
} from "@/api/dict.js"
export default {
  name: "Dict",
  data() {
    return {
      excelLoading: false,
      dictLoading: false,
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
        parentName: "",
        level: "",
        remark: "",
        addname: "",
        addparentName: "",
        addremark: "",
      },
      parents: [],
      checkArr: [
        { label: "ID", ischeack: true },
        { label: "名称", ischeack: true },
        { label: "所属父类", ischeack: true },
      ],
    }
  },
  created() {
    this.dictList()
    this.addSelectDict()
  },
  methods: {
    billPrintClick() {
      // const style = '@page {margin:0 10mm};'//打印时去掉眉页眉尾
      //打印为什么要去掉眉页眉尾？因为眉页title时打印当前页面的title，相当于是获取html中title标签里面的内容，但是比如我打印的内容只是一个弹框里面的内容，是没有title的，这时候就会出现undefined，为了避免出现这种情况，就可以隐藏眉页眉尾
      printJS({
        printable: "dicttableid", // 标签元素id
        type: "html",
        header: "",
        targetStyles: ["*"],
        // style
      })
    },
    addSelectDict() {
      addSelectDict().then((res) => {
        for (let i in res.data.data) {
          let obj = {
            label: res.data.data[i],
            val: i,
          }
          this.parents.push(obj)
        }
      })
    },
    dictList() {
      this.dictLoading = true
      dictList(this.form.pageBegin, this.form.pageSize, "", "").then((res) => {
        if (res.data.code == 200) {
          this.userTable = res.data.data.data
          this.count = res.data.data.count
          this.dictLoading = false
        } else {
          this.dictLoading = false
        }
      })
    },
    updateDict() {
      let params = {
        id: this.dialogform.id,
        level: this.dialogform.level,
        name: this.dialogform.name,
        parentName: this.dialogform.parentName,
        remark: this.dialogform.remark,
      }
      updateDict(params).then((res) => {
        if (res.data.code == 200) {
          this.$message({
            type: "success",
            message: res.data.msg,
          })
          this.isShow = false
          this.dictList()
        } else {
          this.$message({
            type: "error",
            message: res.data.msg,
          })
        }
      })
    },
    addDict() {
      console.log(1)
      let params = {
        id: "",
        level: "",
        name: this.dialogform.addname,
        parentName: this.dialogform.addparentName,
        remark: this.dialogform.addremark,
      }
      addDict(params).then((res) => {
        if (res.data.code == 200) {
          this.$message({
            type: "success",
            message: res.data.msg,
          })
          this.addShow = false
          this.dictList()
        } else {
          this.$message({
            type: "error",
            message: res.data.msg,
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
            level: data.level,
            name: data.name,
            parentName: data.parentName,
            remark: data.remark,
          }
          deleteDict(params).then((res) => {
            console.log(res)
            if (res.data.code == 200) {
              this.$message({
                type: "success",
                message: "删除成功!",
              })
              this.dictList()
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
      this.dictList()
    },
    handleCurrentChange(val) {
      this.form.pageBegin = val
      // console.log(`当前页: ${val}`);
      this.dictList()
    },
    editUser(data) {
      this.isShow = true
      this.dialogform.name = data.name
      this.dialogform.id = data.id
      this.dialogform.parentName = data.parentId
      this.dialogform.remark = data.remark
      this.dialogform.level = data.level
    },
    dictExcel() {
      this.excelLoading = true
      dictExcel("", "", this.form.pageBegin, this.form.pageSize, "", "").then(
        (res) => {
          this.excelLoading = false
          const link = document.createElement("a")
          let blob = new Blob([res.data], {
            type: "application/vnd.ms-excel",
          })
          link.style.display = "none"
          link.href = URL.createObjectURL(blob)
          link.download = "字典管理.xls"
          document.body.appendChild(link)
          link.click()
          document.body.removeChild(link)
        }
      )
    },
  },
}
</script>

<style lang="scss" scoped>
.dictBox {
  .cardBox {
    width: 95%;
    margin: 10px auto;
    .head {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
  }
  .formAdd {
    width: 45%;
    margin: 10px auto;
  }
}
</style>
