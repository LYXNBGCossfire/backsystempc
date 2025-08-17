<template>
  <div class="reClaim">
    <el-card class="cardBox" shadow="always" :body-style="{ padding: '20px' }">
      <div slot="header" class="head">
        <div class="head-left">
          <el-upload
            ref="upload4"
            :auto-upload="false"
            :on-change="importExcel"
            :on-remove="handleRemove"
            :on-success="handleRemove"
            class="upload-demo uploadUser"
            action=""
            :file-list="fileListInfor"
            accept=".xlsx,.xls"
            list-type="text"
            multiple
          >
            <el-button size="small" type="primary">选取文件</el-button>
          </el-upload>
          <el-button
            type="primary"
            size="small"
            @click="submit"
            :loading="uploading"
            style="margin-left: 10px"
            >提交文件</el-button
          >
        </div>
        <div class="head-right">
          <!-- <el-button type="danger" size="small" @click="isOpen"
            >重新审核</el-button
          > -->
        </div>
      </div>
      <!-- <el-form
        :model="form"
        ref="form"
        label-width="100px"
        :inline="true"
        size="normal"
      >
        <el-form-item label="姓名">
          <el-input v-model="form.name"></el-input>
        </el-form-item>
        <el-form-item label="身份证号">
          <el-input v-model="form.userId"></el-input>
        </el-form-item>
        <el-form-item label="是否重新生成">
          <el-select
            v-model="form.isRebuild"
            placeholder="请选择"
            clearable
            filterable
          >
            <el-option label="是" value="2"></el-option>
            <el-option label="否" value="1"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" size="default" @click="search"
            >搜索</el-button
          >
        </el-form-item>
      </el-form> -->

      <!-- <el-table
        :data="tableList"
        ref="multipleTable"
        border
        stripe
        v-loading="upLoading"
        element-loading-text="拼命加载中"
        :header-cell-style="{ 'text-align': 'center' }"
        :cell-style="{ 'text-align': 'center' }"
        @selection-change="handleSelectionChange"
      >
        <el-table-column type="selection" width="55"> </el-table-column>
        <el-table-column
          v-for="col in columns"
          :prop="col.id"
          :key="col.id"
          :label="col.label"
          :width="col.width"
        >
        </el-table-column>
        <el-table-column label="是否重新生成">
          <template slot-scope="scope">
            {{ scope.row.isRebuild == 1 ? "否" : "是" }}
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page.sync="form.currentPage"
        :page-sizes="[10, 20, 30, 50]"
        :page-size="form.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="count"
      >
      </el-pagination>
      <el-dialog title="提示" :visible.sync="isOpening" width="30%">
        <span>选择时间</span>
        <el-date-picker
          v-model="form.date"
          type="datetime"
          placeholder="选择日期时间"
          format="yyyy-MM-dd HH:mm:ss"
          value-format="yyyy-MM-dd HH:mm:ss"
        >
        </el-date-picker>
        <span slot="footer">
          <el-button @click="isOpening = false">取消</el-button>
          <el-button type="primary" @click="agentDoClaim">OK</el-button>
        </span>
      </el-dialog> -->
    </el-card>
  </div>
</template>

<script>
import { agentSubmit, agentList, agentDoClaim } from "@/api/reClaim.js"
import XLSX from "xlsx"
export default {
  name: "reClaim",
  data() {
    return {
      count: 0,
      isOpening: false,
      form: {
        name: "",
        userId: "",
        isRebuild: "1",
        pageIndex: 1,
        pageSize: 10,
        currentPage: 1,
        date: "",
      },
      fileListInfor: [],
      uploading: false,
      upLoading: false,
      tableData: [],
      newTableData: [],
      tableList: [],
      columns: [
        { label: "姓名", id: "name" },
        { label: "身份证号", id: "userId" },
        { label: "收单时间", id: "firstTime" },
        { label: "重新理赔时间", id: "secondTime" },
        { label: "重新上传时间", id: "uploadTime" },
        { label: "理赔金额", id: "money" },
      ],
      multipleSelection: [],
    }
  },
  mounted() {
    this.agentList()
  },
  methods: {
    handleRemove(file, fileList) {
      console.log(file, this.newTableData)
      this.newTableData = []
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
      console.log(this.multipleSelection)
    },
    search() {
      this.form.pageIndex = 1
      this.form.currentPage = 1
      this.agentList()
    },
    handleSizeChange(val) {
      this.form.pageSize = val
      this.form.pageIndex = 1
      this.form.currentPage = 1
      this.agentList()
    },
    handleCurrentChange(val) {
      this.form.pageIndex = val
      this.agentList()
    },
    importExcel(param) {
      let _this = this
      _this
        .file2Xce(param)
        .then((item) => {
          this.newTableData = []
          if (item && item.length > 0) {
            // xlsxJson就是解析出来的json数据,数据格式如下
            // [{sheetName: sheet1, sheet: sheetData }]
            if (item[0] && item[0].sheet && item[0].sheet.length) {
              _this.tableData = item[0].sheet //把数据塞到表格预览
            }
          }
          // console.log(_this.tableData);
          _this.newTableData = _this.changeKey(_this.tableData)
          // console.log(_this.newTableData);
        })
        .catch((error) => {
          loading.close()
        })
    },
    file2Xce(file) {
      return new Promise(function (resolve, reject) {
        const reader = new FileReader()
        reader.onload = function (e) {
          const data = e.target.result
          this.wb = XLSX.read(data, {
            type: "binary",
          })
          const result = []
          this.wb.SheetNames.forEach((sheetName) => {
            result.push({
              sheetName: sheetName,
              sheet: XLSX.utils.sheet_to_json(this.wb.Sheets[sheetName]),
            })
          })
          let a = result[0].sheet
          // console.log(a)
          this.tableData = a
          // console.log(this.tableData, "this.tableData");
          resolve(result)
        }
        reader.readAsBinaryString(file.raw)
      })
    },
    changeKey(arr) {
      //更改数组属性
      let newArr = []
      arr.forEach((item, index) => {
        let newObj = {}
        newObj = {
          name: item["主被保险人"],
          userId: item["证件号码"],
          date: item["出险日期"],
          money: item["报案估损"],
        }
        // for (let i = 0; i < key.length; i++) {
        //   newObj[key[i]] = item[Object.keys(item)[i]];
        // }
        newArr.push(newObj)
      })
      // console.log(newArr);
      return newArr
    },
    submit() {
      this.agentSubmit()
    },
    agentSubmit() {
      this.uploading = true
      agentSubmit(this.newTableData).then((res) => {
        this.uploading = false
        if (res.data.code == 200) {
          this.newTableData = []
          this.fileListInfor = []
          this.$message({
            message: "提交成功",
            type: "success",
          })
        } else {
          this.$message({
            type: "error",
            message: "提交失败",
          })
        }
      })
    },
    agentList() {
      this.upLoading = true
      agentList({
        name: this.form.name,
        userId: this.form.userId,
        isRebuild: this.form.isRebuild,
        pageIndex: this.form.pageIndex,
        pageSize: this.form.pageSize,
      }).then((res) => {
        this.upLoading = false
        this.count = res.data.data.count
        this.tableList = res.data.data.data
      })
    },
    isOpen() {
      if (this.multipleSelection.length == 0) {
        this.$message({
          type: "error",
          message: "请选择数据！",
        })
      } else {
        this.isOpening = true
      }
    },
    agentDoClaim() {
      if (this.form.date) {
        agentDoClaim({
          date: this.form.date,
          agentQueryList: this.multipleSelection,
        }).then((res) => {
          console.log(res)
          if (res.data.code == 200) {
            this.isOpening = false
            this.multipleSelection = []
            this.search()
            this.$message({
              message: "操作成功",
              type: "success",
            })
          } else {
            this.$message({
              type: "error",
              message: "操作失败",
            })
          }
        })
      } else {
        this.$message({
          type: "error",
          message: "请选择日期！",
        })
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.reClaim {
  .cardBox {
    overflow: auto;
    width: 95%;
    margin: 10px auto;
    .head {
      display: flex;
      justify-content: space-between;
      .head-left {
        display: flex;
        align-items: center;
      }
    }
  }
}
</style>
