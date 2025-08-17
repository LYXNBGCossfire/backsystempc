<template>
  <div class="staffAddbox">
    <el-card class="cardBox" shadow="always" :body-style="{ padding: '20px' }">
      <div slot="header">
        <span>新增员工</span>
      </div>
      <el-form
        class="formbox"
        :model="searchform"
        ref="searchform"
        label-width="108px"
        :inline="false"
        size="normal"
      >
        <el-form-item label="姓名:" prop="name">
          <el-input v-model="searchform.name"></el-input>
        </el-form-item>
        <el-form-item label="身份证号:" prop="userId">
          <el-input v-model="searchform.userId"></el-input>
        </el-form-item>
        <el-form-item label="手机号码:" prop="telephone">
          <el-input v-model="searchform.telephone"></el-input>
        </el-form-item>
        <el-form-item label="入职时间:" prop="entryTime">
          <el-date-picker
            v-model="searchform.entryTime"
            type="date"
            value-format="yyyy-MM-dd"
            placeholder="选择日期:"
          >
          </el-date-picker>
        </el-form-item>
        <el-form-item label="公司名称:" prop="company">
          <el-select v-model="searchform.company" placeholder="" filterable>
            <el-option
              v-for="item in companyArr"
              :key="item.label"
              :label="item.label"
              :value="item.val"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="收款方式:" prop="collectType">
          <el-select v-model="searchform.collectType" placeholder="" filterable>
            <el-option label="银行卡" value="5"></el-option>
            <el-option label="存折" value="6"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="银行名称:" prop="bankDictId">
          <el-select
            v-model="searchform.bankDictId"
            placeholder="请选择银行"
            clearable
            filterable
          >
            <el-option
              v-for="item in bankDictIdArr"
              :key="item.value"
              :label="item.label"
              :value="item.val"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="卡号或存折号:" prop="bankNumber">
          <el-input
            v-model="searchform.bankNumber"
            name="bankNumber"
            autocomplete="on"
          ></el-input>
        </el-form-item>
        <el-form-item label="职工类型:" prop="employeeType">
          <el-select
            v-model="searchform.employeeType"
            placeholder=""
            filterable
            @change="changeType"
          >
            <el-option
              v-for="item in staffArr"
              :key="item.label"
              :label="item.label"
              :value="item.val"
            >
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="类型:" v-if="isShown" prop="remarks">
          <el-select v-model="searchform.remarks" placeholder="" filterable>
            <el-option label="老人70岁以上" value="老人70以上"></el-option>
            <el-option label="老人70岁以下" value="老人70以下"></el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="性别:">
          <el-radio-group v-model="searchform.gender">
            <el-radio label="男">男</el-radio>
            <el-radio label="女">女</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="insert">立即新增</el-button>
          <el-button>取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import { insert, selected } from "@/api/staffadd.js"
export default {
  name: "staffAdd",
  data() {
    return {
      isShown: false,
      companyArr: [],
      staffArr: [],
      bankDictIdArr: [],
      searchform: {
        name: "",
        bankDictId: "",
        userId: "",
        telephone: "",
        bankNumber: "",
        collectType: "",
        entryTime: "",
        company: "",
        employeeType: "",
        gender: "男",
        remark: "",
        remarks: "",
      },
    }
  },
  created() {
    this.selected("1")
    this.selected("6")
    this.selected("10")
    this.getNowDate()
  },
  methods: {
    changeType() {
      // console.log(this.searchform.employeeType)
      if (this.searchform.employeeType == "9") {
        this.isShown = true
      } else {
        this.isShown = false
        const a = this.staffArr.filter((e) => {
          return e.val == this.searchform.employeeType
        })
        this.searchform.remark = a[0].label
      }
    },
    getNowDate() {
      let now = new Date()
      let year = now.getFullYear()
      let month = now.getMonth() + 1
      let day = now.getDate()
      month = month > 9 ? month : "0" + month
      day = day > 9 ? day : "0" + day
      this.searchform.entryTime = `${year}-${month}-${day}`
    },
    insert() {
      let params = {
        company: this.searchform.company,
        employeeType: this.searchform.employeeType,
        entryTime: this.searchform.entryTime,
        gender: this.searchform.gender,
        name: this.searchform.name,
        telephone: this.searchform.telephone,
        userId: this.searchform.userId,
        remark: this.searchform.remark,
        remarks: this.searchform.remarks,
        bankDictId: this.searchform.bankDictId,
        bankNumber: this.searchform.bankNumber,
        collectType: this.searchform.collectType,
      }
      insert(params).then((res) => {
        console.log(res)
        if (res.data.code == 200) {
          this.$message({
            type: "success",
            message: "添加完成!",
          })
          this.searchform.name = ""
          this.searchform.company = ""
          this.searchform.employeeType = ""
          this.searchform.entryTime = ""
          this.searchform.gender = ""
          this.searchform.telephone = ""
          this.searchform.userId = ""
          this.$router.replace({ name: "staffListIndex" })
          this.$store.commit("tab/SET_ACTIVEINDEX", "员工列表")
          const pos = this.$store.state.tab.openTab.find((e) => {
            return e == "员工列表"
          })
          if (!pos) {
            this.$store.commit("tab/SET_OPENTAB", "员工列表")
          }
        } else {
          this.$message({
            type: "error",
            message: res.data.msg,
          })
        }
      })
    },
    selected(data) {
      //职工类型传1，公司传6
      selected(data).then((res) => {
        if (data == "1") {
          for (let i in res.data.data) {
            let obj = {
              label: res.data.data[i],
              val: i,
            }
            this.staffArr.push(obj)
          }
        } else if (data == "10") {
          this.bankDictIdArr = []
          for (let i in res.data.data) {
            let obj = {
              label: res.data.data[i],
              val: i,
            }
            this.bankDictIdArr.push(obj)
          }
        } else {
          for (let i in res.data.data) {
            let obj = {
              label: res.data.data[i],
              val: i,
            }
            this.companyArr.push(obj)
          }
        }
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.staffAddbox {
  .cardBox {
    width: 95%;
    margin: 10px auto;
    // .head {
    //   display: flex;
    //   justify-content: space-between;
    //   align-items: center;
    // }
    .formbox {
      width: 70%;
      margin: 0 auto;
      .el-form-item {
        width: 70%;
        margin: 20px auto;
        // .el-input{
        //     width: 200px;
        // }
      }
    }
  }
}
</style>
