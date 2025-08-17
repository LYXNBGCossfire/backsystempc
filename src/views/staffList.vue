<template>
  <div class="stafflistbox">
    <el-card class="cardBox" shadow="always" :body-style="{ padding: '20px' }">
      <div slot="header" class="head">
        <div class="head-left">
          <span style="width: 40px">搜索:</span>
          <el-input
            v-model="searchform.keyWords"
            style="width: 200px"
          ></el-input>
          <el-button
            type="success"
            size="small"
            class="el-icon-search"
            style="margin-left: 20px"
            @click="searchlist"
            >搜索</el-button
          >
          <el-button
            :loading="loadingExcel"
            type="success"
            size="small"
            class="el-icon-folder-opened"
            style="margin-left: 20px"
            @click="userExcel"
            >导出</el-button
          >
        </div>
      </div>
      <el-table
        v-loading="staffLoading"
        :data="staffTable"
        border
        stripe
        :header-cell-style="{ 'text-align': 'center' }"
        :cell-style="{ 'text-align': 'center' }"
      >
        <el-table-column prop="name" label="姓名"></el-table-column>
        <el-table-column label="性别" prop="gender">
          <!-- <template #default="{ row }">
            {{ ["女", "男"][row.gender] }}
          </template> -->
        </el-table-column>
        <el-table-column prop="telephone" label="手机号"></el-table-column>
        <el-table-column
          prop="userId"
          show-overflow-tooltip
          label="身份证号"
        ></el-table-column>
        <el-table-column prop="type" label="职工类型"></el-table-column>
        <el-table-column
          prop="company"
          label="公司名称"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column prop="isIncid" label="是否在职"></el-table-column>
        <el-table-column label="操作">
          <template slot-scope="scope">
            <el-button
              type="text"
              class="el-icon-edit"
              @click="editStaff(scope.row)"
              >编辑</el-button
            >
            <el-button
              type="text"
              class="el-icon-delete"
              style="color: red"
              @click="del(scope.row)"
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
    <el-dialog title="编辑" :visible.sync="isDialog" width="50%">
      <el-form
        :model="userform"
        ref="userform"
        label-width="100px"
        :inline="false"
        size="normal"
      >
        <el-form-item label="姓名">
          <el-input v-model="userform.name"></el-input>
        </el-form-item>
        <el-form-item label="身份证号">
          <el-input v-model="userform.userId"></el-input>
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="userform.telephone"></el-input>
        </el-form-item>
        <el-form-item label="公司名称">
          <el-select v-model="userform.companyId" clearable filterable>
            <el-option
              v-for="e in companyArr"
              :key="e.label"
              :label="e.label"
              :value="e.value"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="收款方式:" prop="collectType">
          <el-select v-model="userform.collectType" placeholder="" filterable>
            <el-option label="银行卡" value="5"></el-option>
            <el-option label="存折" value="6"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="银行名称:" prop="bankDictId">
          <el-select
            v-model="userform.bankDictId"
            placeholder="请选择银行"
            clearable
            filterable
          >
            <el-option
              v-for="item in bankDictIdArr"
              :key="item.value"
              :label="item.label"
              :value="item.label"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="卡号或存折号:" prop="bankNumber">
          <el-input
            v-model="userform.bankNumber"
            name="bankNumber"
            autocomplete="on"
          ></el-input>
        </el-form-item>
        <el-form-item label="入职时间">
          <el-date-picker
            v-model="userform.entryTime"
            value-format="yyyy-MM-dd"
            type="date"
            placeholder="选择日期:"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item label="性别">
          <el-radio v-model="userform.gender" label="男">男</el-radio>
          <el-radio v-model="userform.gender" label="女">女</el-radio>
        </el-form-item>
        <el-form-item label="职工类型">
          <el-select v-model="userform.type" clearable filterable disabled>
            <el-option
              v-for="item in staffArr"
              :key="item.label"
              :label="item.label"
              :value="item.val"
            >
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>

      <span slot="footer">
        <el-button @click="isDialog = false">关闭</el-button>
        <el-button type="primary" @click="update">提交</el-button>
      </span>
    </el-dialog>
  </div>
</template>


<script>
import { list, update, del, userExcel } from "@/api/staffList.js";
import { selected } from "@/api/staffadd.js";
export default {
  name: "stafflist",
  data() {
    return {
      test:{},
      bankDictIdArr: [],
      loadingExcel: false,
      staffLoading: false,
      isDialog: false,
      staffTable: [],
      searchform: {
        keyWords: "",
      },
      form: {
        pageSize: 10,
        pageBegin: 1,
        currentPage: 1,
      },
      userform: {
        name: "",
        userId: "",
        telephone: "",
        companyId: "",
        gender: "",
        entryTime: "",
        type: "",
        collectType: "",
        bankDictId: "",
        bankNumber: "",
        id:'',
      },
      count: 400,
      dialogform: {
        roleName: "",
        ps: "",
      },
      companyArr: [],
      staffArr: [],
      checkArr: [
        { label: "ID", ischeack: true },
        { label: "姓名", ischeack: true },
        { label: "登录名", ischeack: true },
      ],
    };
  },
  created() {
    this.list();
    this.selected("1");
    this.selected("6");
    console.log(this.companyArr)
  },
  methods: {
    searchlist() {
      this.form.pageBegin = 1;
      this.form.currentPage = 1;
      this.list();
    },
    userExcel() {
      this.loadingExcel = true;
      userExcel(
        this.form.pageBegin,
        this.form.pageSize,
        this.searchform.keyWords,
        "",
        "",
        ""
      ).then((res) => {
        this.loadingExcel = false;
        console.log(res);
        const link = document.createElement("a");
        let blob = new Blob([res.data], {
          type: "application/vnd.ms-excel",
        });
        link.style.display = "none";
        link.href = URL.createObjectURL(blob);
        link.download = "员工列表.xls";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
    },
    list() {
      this.staffLoading = true;
      list(
        this.form.pageBegin,
        this.form.pageSize,
        "",
        this.searchform.keyWords
      ).then((res) => {
        // console.log(res)
        this.staffLoading = false;
        if (res.data.code == 200) {
          this.count = res.data.data.count;
          this.staffTable = res.data.data.data;
        } else {
          this.$message({
            type: "error",
            message: res.data.msg,
          });
        }
      });
    },
    update() {
      let params = {
        company: this.userform.companyId,
        employeeType: this.userform.type,
        entryTime: this.userform.entryTime,
        gender: this.userform.gender,
        name: this.userform.name,
        telephone: this.userform.telephone,
        userId: this.userform.userId,
        collectType: this.userform.collectType,
        bankName: this.userform.bankDictId,
        bankNumber: this.userform.bankNumber,
        id:this.userform.id
      };
      update(params).then((res) => {
        console.log(res);
        if (res.data.code == 200) {
          this.$message({
            type: "success",
            message: res.data.msg,
          });
          this.isDialog = false;
          this.list();
        } else {
          this.$message({
            type: "error",
            message: res.data.msg,
          });
        }
      });
    },
    del(data) {
      this.$confirm("此操作将永久删除该文件, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          let params = {
            company: data.companyId,
            employeeType: data.dictId,
            entryTime: data.entryTime,
            gender: data.gender,
            name: data.name,
            telephone: data.telephone,
            userId: data.userId,
          };
          del(params).then((res) => {
            if (res.data.code == 200) {
              this.$message({
                type: "success",
                message: "删除成功!",
              });
              this.list();
            } else {
              this.$message({
                type: "error",
                message: res.data.msg,
              });
            }
          });
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消删除",
          });
        });
    },

    handleSizeChange(val) {
      this.form.pageSize = val;
      this.form.pageBegin = 1;
      this.form.currentPage = 1;
      this.list();
    },
    handleCurrentChange(val) {
      this.form.pageBegin = val;
      this.list();
    },
    selected(data) {
      //职工类型传1，公司传6
      selected(data).then((res) => {
        if (data == "1") {
          for (let i in res.data.data) {
            let obj = {
              label: res.data.data[i],
              val: i,
            };
            this.staffArr.push(obj);
          }
        } else if (data == "10") {
          this.bankDictIdArr = [];
          this.test = res.data.data;
          // console.log(test)
          for (let i in res.data.data) {
            let obj = {
              label: res.data.data[i],
              val: i,
            };
            this.bankDictIdArr.push(obj);
          }
        } else {
          for (let i in res.data.data) {
            let obj = {
              label: res.data.data[i],
              value: i,
            };
            this.companyArr.push(obj);
          }
        }
      });
    },
    editStaff(data) {
      console.log(data);
      this.selected("10");
      this.isDialog = true;
      this.userform.name = data.name;
      this.userform.companyId = data.companyId;
      this.userform.gender = data.gender;
      this.userform.telephone = data.telephone;
      this.userform.type = data.dictId;
      this.userform.userId = data.userId;
      this.userform.entryTime = data.entryTime;
      this.userform.bankDictId = data.bankName;
      // console.log(data.bankName);
      this.userform.id = data.id
      this.userform.bankNumber = data.bankNumber;
      this.userform.collectType = data.collectType == "存折"?'6':'5';
    },
  },
};
</script>


<style lang="scss" scoped>
.stafflistbox {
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

