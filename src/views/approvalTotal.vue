<template>
  <div class="totalbox">
    <el-card shadow="always" :body-style="{ padding: '20px' }" class="cardBox">
      <div slot="header" class="header">
        <div class="header-left">
          <span>员工审批统计</span>
          <el-form
            :model="form"
            ref="form"
            label-width="80px"
            :inline="true"
            size="normal"
          >
            <el-form-item label="审批人人:">
              <el-select
                v-model="form.inputUser"
                placeholder="请选择审批人"
                clearable
                filterable
                multiple
              >
                <el-option
                  v-for="item in operator"
                  :key="item.name"
                  :label="item.name"
                  :value="item.name"
                >
                </el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="审批时间:">
              <el-date-picker
                v-model="form.inputDate"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                value-format="yyyyMMdd"
              >
              </el-date-picker>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="search">搜索</el-button>
            </el-form-item>
          </el-form>
        </div>

        <div class="header-right">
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
        v-loading="loading"
        :data="tableData"
        border
        show-summary
        stripe
        :header-cell-style="{ 'text-align': 'center' }"
        :cell-style="{ 'text-align': 'center' }"
      >
        <el-table-column
          v-for="col in columns"
          :prop="col.id"
          :key="col.id"
          :label="col.label"
        >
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
  </div>
</template>

<script>
import print from "print-js"
import { staticSelect } from "@/api/statics.js"
import { shenheList } from "@/api/approvalTotal.js"
export default {
  name: "approvalTotal",
  data() {
    return {
      loading: false,
      operator: [],
      form: {
        inputUser: [],
        inputDate: [],
        pageSize: 10,
        pageBegin: 1,
        currentPage: 1,
      },
      count: 0,
      tableData: [
        // { saleDate: "2020-01-01", operator: "张三", count: "10" },
        // { saleDate: "2020-01-01", operator: "李四", count: "10" },
      ],
      columns: [
        { label: "时间", id: "saleDate" },
        { label: "审批人", id: "operator" },
        { label: "审批次数", id: "count" },
        // { label:'审批次数' ,id:'updateUser'}
      ],
    }
  },
  created() {
    this.getNow()
    this.staticSelect()
  },
  mounted() {
    this.shenheList()
  },
  methods: {
    getNow() {
      let date = new Date()
      let year = date.getFullYear()
      let month = date.getMonth() + 1
      let day = date.getDate()
      month = month < 10 ? "0" + month : month
      day = day < 10 ? "0" + day : day
      let nowDate = `${year}${month}${day}`
      this.form.inputDate.push(nowDate)
      this.form.inputDate.push(nowDate)
    },
    search() {
      this.form.pageBegin = 1
      this.form.currentPage = 1
      this.shenheList()
    },
    billPrintClick() {
      printJS({
        printable: "printId", // 标签元素id
        type: "html",
        header: "",
        targetStyles: ["*"],
      })
    },
    handleSizeChange(val) {
      this.form.pageSize = val
      this.form.pageBegin = 1
      this.form.currentPage = 1
      this.shenheList()
    },
    handleCurrentChange(val) {
      this.form.pageBegin = val
      this.shenheList()
    },
    shenheList() {
      this.loading = true
      shenheList({
        inputUsers: this.form.inputUser,
        startDate: this.form.inputDate?.[0] || "",
        endDate: this.form.inputDate?.[1] || "",
        pageSize: this.form.pageSize,
        pageIndex: this.form.pageBegin,
      }).then((res) => {
        // console.log(res);
        this.loading = false
        this.tableData = res.data.data.data
        this.count = res.data.data.count
      })
    },
    staticSelect() {
      staticSelect().then((res) => {
        // console.log(res)
        this.operator = res.data.data
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.totalbox {
  .cardBox {
    width: 95%;
    margin: 10px auto;
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      .header-left {
        display: flex;
        align-items: center;
      }
    }
    /deep/ .el-table .el-table__footer-wrapper .cell {
      text-align: center;
    }
  }
}
</style>
