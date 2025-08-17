<template>
  <div class="logBox">
    <el-card class="cardBox" shadow="always" :body-style="{ padding: '20px' }">
      <div slot="header" class="head">
        <div class="head-left">
          <span style="width: 160px">登录记录</span>
          <span style="width: 40px">搜索:</span>
          <el-input
            v-model="searchform.keyWords"
            style="width: 200px"
          ></el-input>
          <el-button
            type="success"
            size="small"
            class="el-icon-search"
            style="margin-left: 50px"
            @click="searchList"
            >搜索</el-button
          >
        </div>
      </div>
      <el-table
      v-loading="tableloading"
        :data="userTable"
        border
        stripe
        :default-sort="{ prop: 'id ', order: 'descending' }"
        :header-cell-style="{ 'text-align': 'center' }"
        :cell-style="{ 'text-align': 'center' }"
      >
        <el-table-column prop="id" label="ID" sortable></el-table-column>
        <el-table-column prop="type" label="操作类型"></el-table-column>
        <el-table-column prop="name" label="操作人"></el-table-column>
        <el-table-column prop="data" label="数据" show-overflow-tooltip></el-table-column>
        <el-table-column prop="model" label="模块"></el-table-column>
        <el-table-column prop="time" label="时间"></el-table-column>
      </el-table>
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page.sync="form.currentPage"
        :page-sizes="[2,10, 20, 50, 100]"
        :page-size="form.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="count"
      >
      </el-pagination>
    </el-card>
  </div>
</template>


<script>
import {logList} from "@/api/log.js"
export default {
  data() {
    return {
      tableloading:false,
      isShow: false,
      userTable: [],
      searchform: {
        keyWords: "",
      },
      form: {
        pageSize: 10,
        pageBegin: 1,
        currentPage: 1,
      },
      count: 400,
      dialogform: {
        roleName: "",
        ps: "",
      },
      roleOptions: [
        { label: "主管", value: "主管" },
        { label: "员工", value: "员工" },
        { label: "经理", value: "经理" },
      ],
      checkArr: [
        { label: "ID", ischeack: true },
        { label: "姓名", ischeack: true },
        { label: "登录名", ischeack: true },
      ],
    };
  },
  created(){
    this.logList();
  },
  methods: {
    searchList(){
      this.form.pageBegin = 1;
      this.form.currentPage =1;
      this.logList();
    },
    logList(){
      this.tableloading = true;
      logList(this.form.pageBegin,this.form.pageSize,this.searchform.keyWords).then((res)=>{
        // console.log(res)
        if(res.data.code == 200){
          this.tableloading = false
          this.userTable = res.data.data.data;
          this.count = res.data.data.count;
        }else{
          this.tableloading = false
          this.$message({
            type:'error',
            message:res.data.msg
          })
        }
      })
    },
    handleSizeChange(val) {
      this.form.pageSize = val;
      this.form.pageBegin = 1;
      this.form.currentPage = 1;
      this.logList();
    },
    handleCurrentChange(val) {
      this.form.pageBegin = val;
      this.logList();
    },
    editRole(data) {
      this.isShow = true;
      this.dialogform.roleName = data.roleName;
      this.dialogform.ps = data.ps;
    },
  },
};
</script>


<style lang="scss" scoped>
.logBox {
  .cardBox {
    width: 95%;
    margin: 10px auto;
    .head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .head-left {
        display: flex;
        align-items: center;
        .el-button {
          margin-left: 30px !important;
        }
      }
    }
  }
}
</style>