<template>
  <div class="dbList">
    <el-card shadow="always" :body-style="{ padding: '20px' }">
      <div slot="header">
        <span>待办列表</span>
        <el-tooltip
          content="每隔60秒自动刷新一次，也可以点击手动刷新"
          placement="top"
        >
          <el-button
            type="text"
            icon="el-icon-refresh"
            @click="handleManualRefresh"
            class="refresh-btn"
          >
            刷新
          </el-button>
        </el-tooltip>
      </div>
      <div class="content">
        <el-table
          :data="tableData"
          style="width: 100%"
          border
          :header-cell-style="{ 'text-align': 'center' }"
          :cell-style="{ 'text-align': 'center' }"
        >
          <el-table-column
            v-for="e in columns"
            :key="e.prop"
            :prop="e.prop"
            :label="e.label"
            :width="e.width"
          >
          </el-table-column>
          <el-table-column label="操作">
            <template slot-scope="scope">
              <el-button
                type="text"
                size="small"
                @click="handleClick(scope.row)"
                >办理</el-button
              >
              <el-button type="text" size="small" @click="handleht(scope.row)"
                >退回</el-button
              >
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page.sync="form.pageIndex"
          :page-sizes="[10, 20, 50, 100]"
          :page-size="form.pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="count"
        >
        </el-pagination>
      </div>
    </el-card>
  </div>
</template>

<script>
import { listNew, verifyTo } from "@/api/dbList"
export default {
  name: "dbList",
  data() {
    return {
      tableData: [
        {
          orderno: "123456",
          xingming: "张三",
          time: "2023-10-01",
          imgUrl: "http://example.com/image.jpg",
        },
      ],
      columns: [
        { prop: "orderId", label: "单号" },
        { prop: "name", label: "姓名" },
        { prop: "time", label: "录入时间" },
        // { prop: "imgUrl", label: "发票照片", width: "180" },
      ],
      form: {
        pageIndex: 1,
        pageSize: 10,
      },
      count: 0,
    }
  },
  mounted() {
    this.getTableData()
    this.startAutoRefresh()
  },
  beforeDestroy() {
    this.clearAutoRefresh()
  },
  methods: {
    getTableData() {
      listNew().then((res) => {
        // this.data = res.data.list
        console.log(res)
        if (res && res.data.code === 200) {
          this.tableData = res.data.data.data
          this.count = res.data.data.count
        } else {
          this.$message.error("获取数据失败")
        }
      })
    },
    handleClick(row) {
      this.$router.replace({
        path: "/add/index",
        query: {
          ...row,
        },
      })
      this.$store.dispatch("tab/addOpentab", "新增理赔")
      this.$store.commit("tab/SET_ACTIVEINDEX", "新增理赔")
    },
    handleSizeChange(val) {
      this.form.pageSize = val
      this.form.pageIndex = 1
      this.form.currentPage = 1
      this.getTableData()
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.form.pageIndex = val
      this.getTableData()
      // console.log(`当前页: ${val}`);
    },
    startAutoRefresh() {
      this.refreshTimer = setInterval(() => {
        this.getTableData()
        console.log("自动刷新表格数据")
      }, 60000) // 60秒 = 60000毫秒
    },
    clearAutoRefresh() {
      if (this.refreshTimer) {
        clearInterval(this.refreshTimer)
        this.refreshTimer = null
      }
    },
    handleManualRefresh() {
      this.getTableData()
    },
    handleht(val) {
      this.$prompt("是否退回该订单？是，请填写原因", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        inputErrorMessage: "请输入退回原因",
        type: "warning",
        inputValidator: (value) => {
          if (!value || value.trim() === "") {
            return "退回原因不能为空"
          }
          if (value.trim().length < 5) {
            return "退回原因至少需要5个字符"
          }
          return true
        },
        inputPlaceholder: "请输入退回原因...",
        inputType: "textarea",
      })
        .then(({ value }) => {
          this.verifyTo(val, value)
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消退回",
          })
        })
    },
    verifyTo(val, value) {
      const params = {
        orderIds: [val.orderId],
        updateUser: localStorage.getItem("name"),
        handleResult: value,
        status: "4",
      }

      verifyTo(params).then((res) => {
        if (res && res.data.code === 200) {
          this.$message.success("操作成功")
          this.getTableData()
        } else {
          this.$message.error("操作失败")
        }
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.dbList {
  padding: 20px;
  background-color: #f5f5f5;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  ::v-deep .el-card {
    .el-card__header {
      .refresh-btn {
        float: right;
      }
    }
  }
}
</style>
