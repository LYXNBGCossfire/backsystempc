<template>
  <div class="cliamtotal">
    <div
      style="
        width: 95%;
        margin: 10px auto;
        color: red;
        text-align: center;
        font-weight: bold;
        font-size: 20px;
      "
    >
      理赔数据表格上传成功后当天中午12点更新理赔状态!!!
    </div>
    <el-card shadow="always" :body-style="{ padding: '20px' }" class="cardBox">
      <div slot="header" class="header">
        <div class="header-left">
          <span>录入理赔单统计</span>
          <el-form
            :model="form"
            ref="form"
            label-width="100px"
            :inline="true"
            size="normal"
          >
            <el-form-item label="身份证号:">
              <el-input
                v-model="form.userId"
                placeholder=""
                size="normal"
                clearable
              ></el-input>
            </el-form-item>
            <el-form-item label="姓名:">
              <el-input
                v-model="form.name"
                placeholder=""
                size="normal"
                clearable
              ></el-input>
            </el-form-item>
            <el-form-item label="是否理赔成功:">
              <el-select v-model="form.isClaim" clearable filterable>
                <el-option label="全部" value=""> </el-option>
                <el-option label="是" value="1"> </el-option>
                <el-option label="否" value="2"> </el-option>
              </el-select>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="search">搜索</el-button>
              <el-button
                type="primary"
                @click="exportExcel"
                :loading="isLoading"
                >导出</el-button
              >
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
        stripe
        show-summary
        :summary-method="totalOutPrice"
        :header-cell-style="{ 'text-align': 'center' }"
        :cell-style="{ 'text-align': 'center' }"
      >
        <el-table-column
          v-for="col in columns"
          :prop="col.id"
          :key="col.id"
          :label="col.label"
          show-overflow-tooltip=""
        >
        </el-table-column>
        <el-table-column label="理赔状态">
          <template slot-scope="scope">
            {{ scope.row.isClaim == 1 ? "理赔成功" : "未理赔" }}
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
  </div>
</template>

<script>
import print from "print-js"
import { staticClaimList, claimListExcel } from "@/api/statics"
export default {
  name: "cliamtotal",
  data() {
    return {
      count: 0,
      isLoading: false,
      loading: false,
      tableData: [],
      columns: [
        { label: "姓名", id: "name" },
        { label: "身份证号", id: "userId" },
        { label: "人员类型", id: "remark" },
        { label: "类型", id: "dictName" },
        { label: "保单号", id: "coverNo" },
        { label: "理赔编号", id: "orderId" },
        // { label: "发票编号", id: "invoiceNumber" },
        // { label: "发票名称", id: "invoiceName" },
        { label: "金额", id: "money" },
        { label: "个人自理", id: "userMoney" },
        { label: "统筹支付", id: "medicalMoney" },
        { label: "理赔金额", id: "claimMoney" },
        { label: "收单时间", id: "receipt" },
        // { label: "发票日期", id: "invoiceDate" },
      ],
      total: "",
      form: {
        userId: "",
        name: "",
        pageSize: 10,
        pageBegin: 1,
        currentPage: 1,
        isClaim: "",
      },
    }
  },
  created() {
    this.staticClaimList()
  },
  methods: {
    billPrintClick() {
      printJS({
        printable: this.tableData, // 标签元素id
        properties: [
          { field: "name", displayName: "姓名" },
          { field: "dictName", displayName: "类型" },
          { field: "userId", displayName: "身份证号" },
          { field: "remark", displayName: "人员类型" },
          { field: "money", displayName: "金额" },
          { field: "userMoney", displayName: "个人自理" },
          { field: "medicalMoney", displayName: "统筹支付" },
          { field: "claimMoney", displayName: "理赔金额" },
          { field: "receipt", displayName: "理赔金额" },
        ],
        type: "json",
        header: "",
        // targetStyles: ["*"],
        gridStyle: "border: 1px solid #000;text-align:center;padding:5px 0",
      })
    },
    exportExcel() {
      this.isLoading = true
      claimListExcel({
        pageSize: this.form.pageSize,
        pageIndex: this.form.pageBegin,
        userId: this.form.userId,
        name: this.form.name,
        isClaim: this.form.isClaim,
      }).then((res) => {
        this.isLoading = false
        const link = document.createElement("a")
        let blob = new Blob([res.data], {
          type: "application/vnd.ms-excel",
        })
        link.style.display = "none"
        link.href = URL.createObjectURL(blob)
        link.download = "理赔统计.xls"
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      })
    },
    handleSizeChange(val) {
      this.form.currentPage = 1
      this.form.pageSize = val
      this.form.pageBegin = 1
      this.staticClaimList()
    },
    handleCurrentChange(val) {
      this.form.pageBegin = val
      this.staticClaimList()
    },
    search() {
      this.form.currentPage = 1
      this.form.pageBegin = 1
      this.staticClaimList()
    },
    staticClaimList() {
      this.loading = true
      staticClaimList({
        pageSize: this.form.pageSize,
        pageIndex: this.form.pageBegin,
        userId: this.form.userId,
        name: this.form.name,
        isClaim: this.form.isClaim,
      }).then((res) => {
        // console.log(res);

        this.loading = false
        // this.tableData = res.data.data.data;
        let data123 = []
        res.data.data.data.forEach((e) => {
          e.medicalMoney = Number(e.medicalMoney).toFixed(2)
          data123.push(e)
        })
        this.tableData = data123
        this.count = res.data.data.count
        this.total = res.data.data.total
      })
    },
    totalOutPrice(params) {
      //   console.log(params);
      const { columns, data } = params
      const sums = []
      columns.forEach((column, index) => {
        if (index == 0) {
          sums[index] = "合计"
          return
        }
        const values = data.map((item) => Number(item[column.property]))
        // console.log(values)
        // console.log(column.property)
        if (column.property == "claimMoney") {
          sums[index] = this.total
        }
      })
      return sums
    },
  },
}
</script>

<style lang="scss" scoped>
.cliamtotal {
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
