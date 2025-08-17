<template>
  <div class="ConfirmBox">
    <el-card shadow="always" :body-style="{ padding: '20px' }" class="cardBox">
      <div slot="header" class="head">
        <div>
          <el-form :model="form" ref="form" :inline="true" size="normal">
            <el-form-item label="关键字">
              <el-input v-model="keywords"></el-input>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="search">搜索</el-button>
            </el-form-item>
          </el-form>
          <el-button type="success" size="default" @click="submit"
            >批量审批</el-button
          >
        </div>
      </div>
      <el-table
        :data="tableData"
        border
        stripe
        ref="multipleTable"
        @selection-change="handleSelectionChange"
        :header-cell-style="{ textAlign: 'center' }"
        :cell-style="{ textAlign: 'center' }"
      >
        <el-table-column type="selection" width="55"> </el-table-column>
        <el-table-column
          v-for="e in tableArr"
          :key="e.label"
          :prop="e.prop"
          :label="e.label"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column label="操作">
          <template slot-scope="scope">
            <el-button size="mini" type="danger" @click="edit(scope.row)"
              >编辑</el-button
            >
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page.sync="currentPage"
        :page-sizes="[1, 10, 20, 50, 100]"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="count"
      >
      </el-pagination>
    </el-card>
    <el-dialog
      class="isDialog"
      :modal="false"
      title="编辑"
      :visible.sync="isDialogVisible"
      width="100%"
      :modal-append-to-body="false"
    >
      <div>
        <el-card
          shadow="always"
          class="cardBox"
          :body-style="{ padding: '20px' }"
        >
          <div slot="header">
            <span>基本信息</span>
          </div>
          <el-form
            :model="searchform"
            ref="searchform1"
            label-width="80px"
            :inline="true"
            size="normal"
          >
            <el-form-item label="理赔单号" prop="orderId">
              <el-input
                disabled
                v-model="searchform.orderId"
                style="width: 220px"
              ></el-input>
            </el-form-item>
            <el-form-item label="身份证号" prop="userId">
              <el-input
                v-model="searchform.userId"
                placeholder="请输入"
                size="normal"
                disabled
                clearable
              ></el-input>
            </el-form-item>
            <el-form-item label="手机号" prop="telephone">
              <el-input v-model="searchform.telephone" disabled></el-input>
            </el-form-item>
          </el-form>
        </el-card>

        <el-card
          shadow="always"
          class="cardBox"
          :body-style="{ padding: '20px' }"
        >
          <div slot="header">
            <span>报赔付金额理算</span>
          </div>
          <el-form
            :model="form"
            ref="formCom"
            :rules="rules"
            label-width="108px"
            :inline="true"
            size="normal"
            label-position="right"
          >
            <el-form-item label="类型" prop="dictId">
              <el-select
                v-model="form.dictId"
                placeholder="请选择类型"
                @change="changeDictID"
                filterable
              >
                <el-option
                  v-for="e in dictIdArr"
                  :key="e.label"
                  :label="e.label"
                  :value="e.val"
                ></el-option>
              </el-select>
            </el-form-item>

            <el-form-item
              label="二级赔付类型"
              prop="twoDictId"
              v-if="isTwoDictId"
            >
              <el-select
                v-model="form.twoDictId"
                placeholder="请选择类型"
                filterable
                @change="changeTwoDictID"
              >
                <el-option
                  v-for="e in twoDictIdArr"
                  :key="e.label"
                  :label="e.label"
                  :value="e.val"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              label="医院类型"
              prop="hospitaltype"
              v-if="isHospitalType"
            >
              <el-select
                v-model="form.hospitaltype"
                placeholder="请选择类型"
                filterable
              >
                <el-option
                  v-for="e in hospitaltypeArr"
                  :key="e.val"
                  :label="e.label"
                  :value="e.val"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="医院" prop="hosDictId" v-if="hosDictId">
              <el-select
                v-model="form.hosDictId"
                placeholder="请选择类型"
                filterable
              >
                <el-option
                  v-for="e in hospitalArr"
                  :key="e.val"
                  :label="e.label"
                  :value="e.val"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="子女名称" prop="childName" v-if="isChildName">
              <el-input
                v-model="form.childName"
                placeholder=""
                size="normal"
                clearable
              ></el-input>
            </el-form-item>
            <el-form-item
              label="身份证号"
              prop="childUserId"
              v-if="isChildName"
            >
              <el-input
                v-model="form.childUserId"
                placeholder=""
                size="normal"
                clearable
              ></el-input>
            </el-form-item>
            <el-form-item label="发票编号" prop="invoiceNumber">
              <el-input v-model="form.invoiceNumber"></el-input>
            </el-form-item>
            <el-form-item label="发票名称" prop="invoiceName">
              <el-input v-model="form.invoiceName"></el-input>
            </el-form-item>
            <el-form-item label="发票日期" prop="invoiceDate">
              <el-date-picker
                v-model="form.invoiceDate"
                type="date"
                value-format="yyyy-MM-dd"
                placeholder="选择日期:"
                style="width: 193px"
              >
              </el-date-picker>
            </el-form-item>
            <el-form-item label="天数" prop="days" v-if="isDateNums">
              <el-input
                v-model="form.days"
                placeholder=""
                size="normal"
                clearable
              ></el-input>
            </el-form-item>
            <el-form-item label="月数" prop="monthNums" v-if="isMonthNums">
              <el-input
                v-model="form.monthNums"
                placeholder=""
                size="normal"
                clearable
              ></el-input>
            </el-form-item>
            <el-form-item label="金额" prop="money" v-if="!isDateNums">
              <el-input v-model="form.money" @input="changeMoney"></el-input>
            </el-form-item>
            <el-form-item label="参保费" prop="cmoney" v-if="isChildName">
              <el-input v-model="form.cmoney"></el-input>
            </el-form-item>
            <el-form-item label="个人自理" prop="userMoney" v-if="isUserMoney">
              <el-input
                v-model="form.userMoney"
                @input="changeUserMoney"
              ></el-input>
            </el-form-item>
            <el-form-item
              label="医保统筹支付"
              prop="medicalMoney"
              v-if="isUserMoney"
            >
              <el-input
                v-model="form.medicalMoney"
                style="width: 193px"
              ></el-input>
            </el-form-item>
            <el-form-item label="住院时间" prop="hospitalStay">
              <el-date-picker
                v-model="form.hospitalStay"
                value-format="yyyy-MM-dd"
                type="date"
                placeholder="选择日期:"
              >
              </el-date-picker>
            </el-form-item>
            <el-form-item label="出院时间" prop="hospitalLeave">
              <el-date-picker
                v-model="form.hospitalLeave"
                value-format="yyyy-MM-dd"
                type="date"
                placeholder="选择日期:"
              >
              </el-date-picker>
            </el-form-item>
            <el-form-item>
              <el-button
                type="primary"
                size="default"
                @click="addCompensationData"
                >添加</el-button
              >
            </el-form-item>
          </el-form>
          <el-table :data="CompensationData" border stripe>
            <el-table-column
              label="序号"
              type="index"
              width="50"
            ></el-table-column>
            <el-table-column label="类型" width="150px">
              <template #default="{ row }">
                {{ objDict[row.dictId] }}
              </template>
            </el-table-column>
            <el-table-column
              v-for="col in CompensationArr"
              :prop="col.prop"
              :key="col.label"
              :label="col.label"
            >
            </el-table-column>
            <el-table-column label="操作">
              <template slot-scope="scope">
                <el-button size="mini" type="danger" @click="del(scope.row)"
                  >删除</el-button
                >
              </template>
            </el-table-column>
          </el-table>
        </el-card>

        <el-card
          shadow="always"
          class="cardBox"
          :body-style="{ padding: '20px' }"
        >
          <div slot="header">
            <span>受益人信息</span>
          </div>
          <el-form
            :model="beneficiaryform"
            ref="formBen"
            :rules="beneficiaryRules"
            label-width="108px"
            @submit.native.prevent
            :inline="true"
            size="normal"
          >
            <el-form-item label="证件类型" prop="paperDictId">
              <el-select
                v-model="beneficiaryform.paperDictId"
                placeholder="请选择类型"
                @change="changePaperDictId"
                filterable
              >
                <el-option
                  v-for="e in paperDictId"
                  :key="e.label"
                  :label="e.label"
                  :value="e.val"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="证件号" prop="paperNumber">
              <el-input
                v-model="beneficiaryform.paperNumber"
                name="paperNumber"
                autocomplete="on"
              ></el-input>
            </el-form-item>
            <el-form-item
              label="收款方式"
              label-width="100px"
              prop="collectType"
            >
              <el-select
                v-model="beneficiaryform.collectType"
                placeholder="请选择收款方式"
                clearable
                filterable
              >
                <el-option label="银行卡" value="5"></el-option>
                <el-option label="存折" value="6"></el-option>
              </el-select>
            </el-form-item>
            <el-form-item
              label="银行名称"
              label-width="100px"
              prop="bankDictId"
            >
              <el-select
                v-model="beneficiaryform.bankDictId"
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
            <el-form-item label="卡号或存折号" prop="bankNumber">
              <el-input
                v-model="beneficiaryform.bankNumber"
                name="bankNumber"
                autocomplete="on"
              ></el-input>
            </el-form-item>
            <el-form-item label="受益人" prop="name">
              <el-input v-model="beneficiaryform.name"></el-input>
            </el-form-item>
            <el-form-item
              label="受益人关系"
              label-width="100px"
              prop="bfRelation"
            >
              <el-select
                v-model="beneficiaryform.bfRelation"
                value-key=""
                placeholder=""
                filterable
              >
                <el-option
                  v-for="e in bfRelationArr"
                  :key="e.value"
                  :label="e.label"
                  :value="e.value"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="受益比例" prop="bfProp">
              <el-input
                v-model="beneficiaryform.bfProp"
                style="width: 80px"
              ></el-input
              >%
            </el-form-item>
            <el-form-item>
              <el-button
                style="background-color: rgb(52, 136, 255); color: #fff"
                nativeType=""
                size="default"
                @click="addBeneficiaryData"
                >添加</el-button
              >
            </el-form-item>
          </el-form>
          <el-table :data="beneficiaryData" border stripe v-loading="isLoading">
            <el-table-column
              label="序号"
              type="index"
              width="50"
            ></el-table-column>
            <el-table-column label="证件类型" width="150px">
              <template #default="{ row }">
                {{ objBen[row.paperDictId] }}
              </template>
            </el-table-column>
            <el-table-column label="银行名称" width="150px">
              <template #default="{ row }">
                {{ objBen1[row.bankDictId] }}
              </template>
            </el-table-column>
            <el-table-column
              v-for="col in beneficiaryArr"
              :prop="col.prop"
              :key="col.label"
              :label="col.label"
            >
            </el-table-column>
            <el-table-column label="操作">
              <template slot-scope="scope">
                <el-button size="mini" type="danger" @click="delBen(scope.row)"
                  >删除</el-button
                >
              </template>
            </el-table-column>
          </el-table>
        </el-card>

        <el-card
          shadow="always"
          class="cardBox"
          :body-style="{ padding: '20px' }"
        >
          <div slot="header">
            <span>申请人信息</span>
          </div>
          <el-form
            :model="applicantform"
            ref="form"
            label-width="80px"
            :inline="true"
            size="normal"
          >
            <el-form-item>
              <el-checkbox v-model="applicantform.isSelf" @change="checkIsseif"
                >本人</el-checkbox
              >
            </el-form-item>
            <el-form-item label="姓名">
              <el-input v-model="applicantform.applyName"></el-input>
            </el-form-item>
            <el-form-item label="与被保人关系" label-width="100px">
              <el-input v-model="applicantform.relation"></el-input>
            </el-form-item>
            <el-form-item label="被保险人与受益人关系" label-width="180px">
              <el-input v-model="applicantform.bfRelation"></el-input>
            </el-form-item>
          </el-form>
        </el-card>

        <el-card
          shadow="always"
          class="cardBox"
          :body-style="{ padding: '20px' }"
        >
          <div slot="header">
            <span>证明材料照片</span>
          </div>
          <viewer :images="proveImage">
            <img
              v-for="(src, index) in proveImage"
              :src="src"
              :key="index"
              style="width: 100px; height: 50px"
            />
          </viewer>
        </el-card>
      </div>
      <span slot="footer">
        <el-button @click="isDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="claimInsert">保存</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
var _ = require("lodash")
import { claimVerifyList, claimDetail, claimVerifyTo } from "@/api/confirm.js"
import { selected } from "@/api/staffadd.js"
import {
  claimInsert,
  authupload,
  insertSelected,
  findInfoByUserId,
  findInvoiceNumber,
  findInfoByUserIds,
} from "@/api/add.js"
export default {
  name: "Confirm",
  inject: ["reload"],
  data() {
    return {
      isSeventy: false,
      isLoading: false,
      twoDictIdArr: [],
      hospitaltypeArr: [],
      inforClim: [],
      objDict: {},
      objBen: {},
      objBen1: {},
      keywords: "",
      pageSize: 10,
      pageIndex: 1,
      currentPage: 1,
      count: 0,
      proveImage: [],
      dictIdArr: [],
      CompensationData: [],
      CompensationArr: [
        { label: "发票日期", prop: "invoiceDate" },
        { label: "发票名称", prop: "invoiceName" },
        { label: "发票编号", prop: "invoiceNumber" },
        { label: "金额", prop: "money" },
        { label: "预计理赔金额", prop: "claimMoney" },
        { label: "个人自理", prop: "userMoney" },
        { label: "医保统筹支付", prop: "medicalMoney" },
        { label: "备注", prop: "remark" },
      ],
      isTwoDictId: false,
      isHospitalType: false,
      hosDictId: false,
      isChildName: false,
      isDateNums: false,
      isMonthNums: false,
      isUserMoney: false,
      rules: {
        dictId: [
          {
            required: true,
            message: "请选择类型!",
            trigger: "change",
          },
        ],
        days: [
          {
            required: true,
            message: "请填写天数!",
            trigger: "blur",
          },
        ],
        monthNums: [
          {
            required: true,
            message: "请填写月数!",
            trigger: "blur",
          },
        ],
        money: [
          {
            required: true,
            message: "请填写金额!",
            trigger: "blur",
          },
        ],
        userMoney: [
          {
            required: true,
            message: "请填写金额!",
            trigger: "blur",
          },
        ],
        medicalMoney: [
          {
            required: true,
            message: "请填写金额!",
            trigger: "blur",
          },
        ],
        invoiceNumber: [
          {
            required: true,
            message: "请输入发票号码",
            trigger: "blur",
          },
        ],
        invoiceName: [
          {
            required: true,
            message: "请输入发票名称",
            trigger: "blur",
          },
        ],
      },
      leiJiMoney: [],
      form: {
        monthNums: "",
        twoDictId: "",
        hosDictId: "",
        hospitaltype: "",
        hosDictId: "",
        days: "",
        orderId: "",
        dictId: "",
        invoiceNumber: "",
        invoiceName: "",
        invoiceDate: "",
        money: "",
        userMoney: "",
        medicalMoney: "",
        hospitalStay: "",
        hospitalLeave: "",
        childUserId: "",
        childname: "",
        cmoney: "",
        claimMoney: "",
        remark: "",
      },
      searchform: {
        orderId: "",
        userId: "",
        telephone: "",
      },
      paperDictId: [],
      bankDictIdArr: [],
      bfRelationArr: [
        { label: "本人", value: "本人" },
        { label: "父母", value: "父母" },
        { label: "夫妻", value: "夫妻" },
        { label: "子女", value: "子女" },
        { label: "指定受益人", value: "指定受益人" },
        { label: "监护人", value: "监护人" },
        { label: "雇佣", value: "雇佣" },
        { label: "代理人", value: "代理人" },
        { label: "其他", value: "其他" },
      ],
      beneficiaryRules: {
        paperDictId: [
          {
            required: true,
            message: "请选择证件类型",
            trigger: "change",
          },
        ],
        collectType: [
          {
            required: true,
            message: "请选择收款方式",
            trigger: "change",
          },
        ],
        paperNumber: [
          {
            required: true,
            message: "请输入证件号码",
            trigger: "blur",
          },
        ],
        bankDictId: [
          {
            required: true,
            message: "请选择银行",
            trigger: "change",
          },
        ],
        bankNumber: [
          {
            required: true,
            message: "请输入银行卡号",
            trigger: "blur",
          },
        ],
        name: [
          {
            required: true,
            message: "请输入姓名",
            trigger: "blur",
          },
        ],
        bfRelation: [
          {
            required: true,
            message: "请选择与报销人关系",
            trigger: "change",
          },
        ],
        bfProp: [
          {
            required: true,
            message: "请输入报销比例",
            trigger: "blur",
          },
        ],
      },
      beneficiaryform: {
        orderId: "",
        collectType: "",
        paperDictId: "",
        paperNumber: "",
        bankDictId: "",
        bankNumber: "",
        name: "",
        bfRelation: "",
        bfProp: "100",
        bfMoney: "",
      },
      beneficiaryData: [],
      beneficiaryArr: [
        { label: "受益人", prop: "name" },
        { label: "证件号", prop: "paperNumber" },
        { label: "银行卡号", prop: "bankNumber" },
        { label: "受益人关系", prop: "bfRelation" },
        { label: "受益比例(%)", prop: "bfProp" },
        { label: "预计理赔金额", prop: "bfMoney" },
      ],
      applicantform: {
        isSelf: false,
        applyName: "",
        relation: "",
        bfRelation: "",
      },
      isDialogVisible: false,
      hospitalArr: [],
      tableData: [
        {
          orderId: "20220424140800019289",
          name: "张三",
          userId: "20220424140800019289",
          telephone: "13888888888",
          claimMoney: "100",
          status: "1",
        },
        {
          orderId: "20220424140800019281",
          name: "李四",
          userId: "20220424140800019281",
          telephone: "13888888888",
          claimMoney: "100",
          status: "2",
        },
      ],
      multipleSelection: [],
      tableArr: [
        { label: "单号", prop: "orderId" },
        { label: "姓名", prop: "name" },
        { label: "身份证号", prop: "userId" },
        { label: "手机号", prop: "telephone" },
        { label: "预计理赔金额", prop: "money" },
        { label: "录入人", prop: "operator" },
      ],
      infor: {
        employeeType: "",
        gender: "",
        employee: "",
        dayNums: "",
        name: "",
      },
      operator: "",
    }
  },
  created() {
    this.claimVerifyList()
  },
  methods: {
    findInvoiceNumber() {
      findInvoiceNumber(this.form.invoiceNumber).then((res) => {
        this.invflag = res.data.data
      })
    },
    claimVerifyTo(data) {
      claimVerifyTo(data).then((res) => {
        console.log(res)
        if (res.data.code == 200) {
          this.$message({
            message: "操作成功",
            type: "success",
          })
          this.claimVerifyList()
        }
      })
    },
    delBen(data) {
      const indexPos = this.beneficiaryData.findIndex((e) => {
        return data.paperNumber == e.paperNumber
      })
      this.beneficiaryData.splice(indexPos, 1)
    },
    findInfoByUserIds() {
      findInfoByUserIds(this.searchform.userId).then((res) => {
        // console.log(res)
        this.leiJiMoney = res.data.data
      })
    },
    del(data) {
      const indexPos = this.CompensationData.findIndex((e) => {
        return data.invoiceNumber == e.invoiceNumber
      })
      this.CompensationData.splice(indexPos, 1)
    },
    findInfoByUserId() {
      findInfoByUserId(this.searchform.userId).then((res) => {
        // console.log(res)
        this.selected(res.data.data.dictId)
        if (res.data.data.remark == "老人70岁以上") {
          this.isSeventy = true
        } else {
          this.isSeventy = false
        }
        this.infor.employeeType = res.data.data.dictId
        this.inforClim = res.data.data.claimList
      })
    },
    claimDetail(data) {
      claimDetail(data).then((res) => {
        console.log(res)
        this.searchform.orderId = res.data.data.orderId
        this.searchform.userId = res.data.data.userId
        this.searchform.telephone = res.data.data.telephone
        this.CompensationData = res.data.data.claimDataList
        this.beneficiaryData = res.data.data.claimToDataList
        if (this.proveImage.length > 0) {
          this.proveImage = res.data.data.proveImage.split(",")
        }

        this.applicantform.applyName = res.data.data.name
        this.applicantform.relation = res.data.data.relation

        // console.log(this.beneficiaryform.collectType,this.beneficiaryform.bankNumber,this.beneficiaryform.bankDictId)
        if (this.applicantform.relation == "本人") {
          this.applicantform.isSelf = true
        }
        console.log(this.applicantform.bfRelation)
        if (res.data.data.claimToDataList.length == 0) {
          this.applicantform.bfRelation = ""
        } else {
          this.applicantform.bfRelation =
            res.data.data.claimToDataList[0].bfRelation
        }

        this.findInfoByUserId()
      })
    },
    claimVerifyList() {
      this.isLoading = true
      claimVerifyList(this.pageIndex, this.pageSize, "", this.keywords).then(
        (res) => {
          this.tableData = res.data.data.data
          this.count = res.data.data.count
          this.isLoading = false
        }
      )
    },
    handleSizeChange(val) {
      this.pageSize = val
      this.pageIndex = 1
      this.currentPage = 1
      this.claimVerifyList()
    },
    handleCurrentChange(val) {
      this.pageIndex = val
      this.claimVerifyList()
    },
    submit() {
      let result = []
      if (this.multipleSelection.length == 0) {
        this.$message({
          type: "error",
          message: "请选择需要审核的数据",
        })
      } else {
        this.multipleSelection.forEach((e) => {
          result.push(e.orderId)
        })
        this.claimVerifyTo(result)

        console.log(result)
      }
    },
    search() {
      this.pageIndex = 1
      this.currentPage = 1
      this.claimVerifyList()
    },
    edit(data) {
      this.claimDetail(data.orderId)
      this.operator = data.operator
      this.isDialogVisible = true
      this.selected("10")
      this.selected("14")
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
      console.log(this.multipleSelection)
    },
    changeDictID(val) {
      // this.$refs.formCom.resetFields();
      this.form.invoiceNumber = ""
      this.form.monthNums = ""
      this.form.hosDictId = ""
      this.form.hospitaltype = ""
      this.form.days = ""
      this.form.invoiceName = ""
      this.form.invoiceDate = ""
      this.form.money = ""
      this.form.userMoney = ""
      this.form.medicalMoney = ""
      this.form.hospitalStay = ""
      this.form.hospitalLeave = ""
      this.form.childUserId = ""
      this.form.childName = ""
      this.form.cmoney = ""
      this.form.claimMoney = ""
      this.form.remark = ""
      this.selected(val)
      if (val == "35" || val == "18") {
        this.isHospitalType = true
      } else {
        this.isHospitalType = false
      }
      if (val == "39" || val == "81" || val == "78") {
        this.form.money = ""
        this.isDateNums = true
        this.isUserMoney = false
      } else {
        this.form.money = ""
        this.isDateNums = false
        this.isUserMoney = true
      }
      if (val == "38" || val == "82" || val == "77") {
        this.form.money = "10000"
      }
      if (val == "40") {
        this.isChildName = true
        this.cmoney = true
        // this.isHospital = true;
        this.isUserMoney = false
      } else {
        this.isChildName = false
        this.cmoney = false
        // this.isHospital = false;
      }
      if (val == "87") {
        this.isMonthNums = true
      } else {
        this.isMonthNums = false
      }
      if (val == "84" || val == "86") {
        this.isTwoDictId = true
      } else {
        this.isTwoDictId = false
        this.twoDictIdArr = []
        this.hosDictId = false
        this.form.hosDictId = ""
        this.form.twoDictId = ""
      }
    },
    changeTwoDictID(val) {
      // console.log(val);
      this.selected(val)
      if (val == "89" || val == "90") {
        this.hosDictId = true
      } else {
        this.hosDictId = false
        this.form.hosDictId = ""
        this.hospitalArr = []
      }

      if (val == "91") {
        this.findInfoByUserIds()
      }
    },
    selected(data) {
      //职工类型传1，公司传6
      selected(data).then((res) => {
        if (
          data == "34" ||
          data == "74" ||
          data == "2" ||
          data == "9" ||
          data == "97" ||
          data == "100"
        ) {
          this.dictIdArr = []
          this.objDict = res.data.data
          for (let i in res.data.data) {
            let obj = {
              label: res.data.data[i],
              val: i,
            }
            this.dictIdArr.push(obj)
          }
        } else if (data == "10") {
          this.bankDictIdArr = []
          this.objBen1 = res.data.data
          console.log(this.objBen1, "000")
          for (let i in res.data.data) {
            let obj = {
              label: res.data.data[i],
              val: i,
            }
            this.bankDictIdArr.push(obj)
          }
        } else if (data == "18") {
          this.hospitaltypeArr = []
          for (let i in res.data.data) {
            let obj = {
              label: res.data.data[i],
              val: i,
            }
            this.hospitaltypeArr.push(obj)
          }
        } else if (data == "89" || data == "90") {
          this.hospitalArr = []
          console.log(res.data.data, 123123)
          for (let i in res.data.data) {
            let obj = {
              label: res.data.data[i],
              val: i,
            }
            this.hospitalArr.push(obj)
          }
        } else if (data == "14") {
          this.paperDictId = []
          this.objBen = res.data.data
          console.log(this.objBen, "123")
          for (let i in res.data.data) {
            let obj = {
              label: res.data.data[i],
              val: i,
            }
            this.paperDictId.push(obj)
          }
        } else if (data == "84" || data == "86") {
          this.twoDictIdArr = []
          // this.objBen = res.data.data;
          // console.log(this.objBen, "1223");
          for (let i in res.data.data) {
            let obj = {
              label: res.data.data[i],
              val: i,
            }
            this.twoDictIdArr.push(obj)
          }
        }
      })
    },
    changeMoney: _.debounce(function () {
      this.form.medicalMoney =
        +this.form.money - +(this.form.userMoney ? this.form.userMoney : 0)
    }, 500),
    changeUserMoney: _.debounce(function () {
      this.form.medicalMoney =
        +(this.form.money ? this.form.money : 0) - +this.form.userMoney
    }, 500),
    async addCompensationData() {
      const r = await this.$refs.formCom.validate().catch(() => {})
      let flag = true
      this.CompensationData.forEach((e) => {
        if (e.invoiceNumber == this.form.invoiceNumber) {
          flag = false
        }
      })

      let flag2 = true
      this.findInvoiceNumber()
      if (!this.invflag) {
        flag = false
      }
      this.form.claimMoney = 0
      if (r) {
        if (flag) {
          //中年人
          if (this.infor.employeeType == "34") {
            if (this.form.dictId == "18") {
              this.form.claimMoney =
                +this.form.money * 0.95 - +this.form.userMoney
              this.form.claimMoney = this.form.claimMoney.toFixed(2)
            } else if (this.form.dictId == "37") {
              const usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "37"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "37"
              })
              let sum = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].claimMoney
              }
              if (+this.form.medicalMoney <= 20000) {
                this.form.claimMoney = +this.form.medicalMoney * 0.5
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              } else if (
                +this.form.medicalMoney > 20000 &&
                +this.form.medicalMoney <= 50000
              ) {
                this.form.claimMoney =
                  10000 + (+this.form.medicalMoney - 20000) * 0.6
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              } else if (+this.form.medicalMoney > 50000) {
                this.form.claimMoney =
                  10000 + 30000 * 0.6 + (+this.form.medicalMoney - 50000) * 0.7
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
              let usedMoney2 = 0.0
              if (usedMoney.length == 0) {
                usedMoney2 = sum
                if (usedMoney2 >= 50000) {
                  flag2 = false
                }
              } else {
                if (+usedMoney[0].money + +sum >= 50000.0) {
                  flag2 = false
                } else {
                  usedMoney2 = +usedMoney[0].money + +sum
                }
              }

              let usedMoney1 = usedMoney2 + +this.form.claimMoney
              console.log(usedMoney1, usedMoney1 < 50000)
              if (usedMoney1 < 50000.0) {
                this.form.claimMoney = this.form.claimMoney
                // this.form.claimMoney =
              } else {
                console.log(usedMoney, "jisuan")
                this.$message({
                  type: "warn",
                  message: "赔付金额已达上限！",
                })
                this.form.claimMoney = 50000.0 - usedMoney2
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
            } else if (this.form.dictId == "38") {
              const usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "38"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "38"
              })
              if (usedInputMoney.length > 0) {
                flag2 = false
              }
              this.form.claimMoney = 0
              if (usedMoney.length == 0) {
                this.form.claimMoney = 10000
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              } else {
                flag2 = false
                // this.form.claimMoney = 0;
                // this.$message({
                //   type: "warn",
                //   message: "赔付金额达上线！",
                // });
              }
            } else if (this.form.dictId == "39") {
              const usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "39"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "39"
              })
              let sum = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].claimMoney
              }
              if (this.infor.dayNums <= "3") {
                if (+this.form.days - 3 <= 0) {
                  this.form.claimMoney = 0
                } else {
                  this.form.claimMoney = (+this.form.days - 3) * 50
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                }
              } else {
                this.form.claimMoney = +this.form.days * 50
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
              let usedMoney2 = 0.0
              if (usedMoney.length == 0) {
                usedMoney2 = sum
              } else {
                if (usedInputMoney.length == 0) {
                  if (usedMoney[0].money + +sum >= 9000.0) {
                    flag2 = false
                  } else {
                    usedMoney2 = +usedMoney[0].money + +sum
                  }
                }
              }
              let usedMoney1 = +usedMoney2 + +this.form.claimMoney
              if (usedMoney1 <= 9000) {
                this.form.claimMoney = this.form.claimMoney
              } else {
                this.form.claimMoney = 9000 - usedMoney2
              }
            }
          } //新人
          else if (this.infor.employeeType == "2") {
            if (this.form.dictId == "75") {
              const usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "75"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "75"
              })
              let sum = 0.0
              let sum2 = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].medicalMoney
                sum2 += +usedInputMoney[i].claimMoney
              }
              sum = sum <= 2000 ? sum : 2000
              if (usedMoney.length == 0) {
                if (usedInputMoney.length == 0) {
                  this.form.claimMoney = (+this.form.medicalMoney - 2000) * 0.5
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                } else {
                  if (sum >= 2000) {
                    this.form.claimMoney = +this.form.medicalMoney * 0.5
                    this.form.claimMoney = this.form.claimMoney.toFixed(2)
                  } else {
                    this.form.claimMoney =
                      (+this.form.medicalMoney - (2000 - sum)) * 0.5
                    this.form.claimMoney = this.form.claimMoney.toFixed(2)
                  }
                }
              } else {
                if (+usedMoney[0].medicalMoney + sum <= 2000) {
                  this.form.claimMoney =
                    (+this.form.medicalMoney -
                      (2000 - +usedMoney[0].medicalMoney - sum)) *
                    0.5
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                } else {
                  this.form.claimMoney = +this.form.medicalMoney * 0.5
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                }
                //  this.form.claimMoney = (+this.form.medicalMoney-2000) * 0.95 - usedMoney[0].claimMoney;
              }
              let usedMoney2 = 0.0
              if (usedMoney.length == 0) {
                usedMoney2 = sum2
              } else {
                if (usedMoney[0].money + +sum2 >= 30000.0) {
                  flag2 = false
                }
                usedMoney2 = usedMoney[0].money + +sum2
              }
              let usedMoney1 = usedMoney2 + +this.form.claimMoney
              console.log(usedMoney1, usedMoney1 < 30000.0)
              if (usedMoney1 < 30000.0) {
                this.form.claimMoney = this.form.claimMoney
                // this.form.claimMoney =
              } else {
                console.log(usedMoney, "jisuan")
                this.$message({
                  type: "warn",
                  message: "赔付金额已达上限！",
                })
                this.form.claimMoney = 30000.0 - usedMoney2
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
            } else if (this.form.dictId == "76") {
              const usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "76"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "76"
              })
              let sum = 0.0
              let sum2 = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].medicalMoney
                sum2 += +usedInputMoney[i].claimMoney
              }
              sum = sum <= 2000 ? sum : 2000
              if (usedMoney.length == 0) {
                if (+sum < 2000) {
                  this.form.claimMoney =
                    (+this.form.medicalMoney - (2000 - +sum)) * 0.4
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                } else {
                  this.form.claimMoney = +this.form.medicalMoney * 0.4
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                }
              } else {
                if (usedMoney[0].medicalMoney + +sum <= 2000) {
                  this.form.claimMoney =
                    (+this.form.medicalMoney -
                      (2000 - +usedMoney[0].money - +sum)) *
                    0.4
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                } else {
                  this.form.claimMoney = +this.form.medicalMoney * 0.4
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                }
              }
              let usedMoney2 = 0.0
              if (usedMoney.length == 0) {
                usedMoney2 = sum2
              } else {
                if (usedMoney[0].money + +sum2 >= 10000.0) {
                  flag2 = false
                }
                usedMoney2 = usedMoney[0].money + sum2
              }
              let usedMoney1 = usedMoney2 + +this.form.claimMoney
              console.log(usedMoney1, usedMoney1 < 10000.0)
              if (usedMoney1 < 10000.0) {
                this.form.claimMoney = this.form.claimMoney
                // this.form.claimMoney =
              } else {
                console.log(usedMoney, "jisuan")
                this.$message({
                  type: "error",
                  message: "赔付金额已达上限！",
                })
                this.form.claimMoney = 10000.0 - usedMoney2
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
            } else if (this.form.dictId == "77") {
              const usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "77"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "77"
              })
              if (usedInputMoney.length > 0) {
                flag2 = false
              }
              if (usedMoney.length == 0) {
                this.form.claimMoney = 10000
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              } else {
                flag2 = false
                // this.form.claimMoney = 0;
                // this.$message({
                //   type: "warn",
                //   message: "赔付金额达上线！",
                // });
              }
            } else if (this.form.dictId == "78") {
              const usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "78"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "78"
              })
              let sum = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].claimMoney
              }
              if (this.infor.dayNums <= "3") {
                if (+this.form.days - 3 <= 0) {
                  this.form.claimMoney = 0
                } else {
                  this.form.claimMoney = (+this.form.days - 3) * 50
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                }
              } else {
                this.form.claimMoney = +this.form.days * 50
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
              let usedMoney2 = 0.0
              if (usedMoney.length == 0) {
                usedMoney2 = sum
              } else {
                if (usedInputMoney.length == 0) {
                  if (usedMoney[0].money + +sum >= 9000.0) {
                    flag2 = false
                  } else {
                    usedMoney2 = +usedMoney[0].money + +sum
                  }
                }
              }
              let usedMoney1 = +usedMoney2 + +this.form.claimMoney
              if (usedMoney1 <= 9000) {
                this.form.claimMoney = this.form.claimMoney
              } else {
                this.form.claimMoney = 9000 - usedMoney2
              }
            }
          } //职工子女
          else if (this.infor.employeeType == "74") {
            //门诊大病医疗保险
            if (this.form.dictId == "79") {
              this.form.claimMoney = +this.form.medicalMoney * 0.95
              this.form.claimMoney = this.form.claimMoney.toFixed(2)
            } //住院医疗保险
            else if (this.form.dictId == "80") {
              const usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "80"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "80"
              })
              let sum = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].claimMoney
              }
              if (+this.form.medicalMoney <= 20000) {
                this.form.claimMoney = +this.form.medicalMoney * 0.5
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              } else if (
                +this.form.medicalMoney > 20000 &&
                +this.form.medicalMoney <= 50000
              ) {
                this.form.claimMoney =
                  10000 + (+this.form.medicalMoney - 20000) * 0.6
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              } else if (+this.form.medicalMoney > 50000) {
                this.form.claimMoney =
                  10000 + 30000 * 0.6 + (+this.form.medicalMoney - 50000) * 0.7
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
              let usedMoney2 = 0.0
              if (usedMoney.length == 0) {
                usedMoney2 = sum
                if (usedMoney2 >= 5000) {
                  flag2 = false
                }
              } else {
                if (+usedMoney[0].money + +sum >= 50000.0) {
                  flag2 = false
                } else {
                  usedMoney2 = +usedMoney[0].money + +sum
                }
              }
              let usedMoney1 = usedMoney2 + +this.form.claimMoney
              console.log(usedMoney1, usedMoney1 < 50000)
              if (usedMoney1 < 50000.0) {
                this.form.claimMoney = this.form.claimMoney
                // this.form.claimMoney =
              } else {
                console.log(usedMoney, "jisuan")
                this.$message({
                  type: "error",
                  message: "赔付金额已达上限！",
                })
                this.form.claimMoney = 50000.0 - usedMoney2
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
            } //住院津贴
            else if (this.form.dictId == "81") {
              const usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "81"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "81"
              })
              let sum = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].claimMoney
              }
              if (this.infor.dayNums <= "3") {
                if (+this.form.days - 3 <= 0) {
                  this.form.claimMoney = 0
                } else {
                  this.form.claimMoney = (+this.form.days - 3) * 50
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                }
              } else {
                this.form.claimMoney = +this.form.days * 50
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
              let usedMoney2 = 0.0
              if (usedMoney.length == 0) {
                usedMoney2 = sum
              } else {
                if (usedInputMoney.length == 0) {
                  if (usedMoney[0].money + +sum >= 9000.0) {
                    flag2 = false
                  } else {
                    usedMoney2 = +usedMoney[0].money + +sum
                  }
                }
              }
              let usedMoney1 = +usedMoney2 + +this.form.claimMoney
              if (usedMoney1 <= 9000) {
                this.form.claimMoney = this.form.claimMoney
              } else {
                this.$message({
                  type: "error",
                  message: "赔付金额已达上限！",
                })
                this.form.claimMoney = 9000 - usedMoney2
              }
            } //特定疾病补助
            else if (this.form.dictId == "82") {
              const usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "82"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "82"
              })
              if (usedInputMoney.length > 0) {
                flag2 = false
              }
              if (usedMoney.length == 0) {
                this.form.claimMoney = 10000
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              } else {
                flag2 = false
                // this.form.claimMoney = 0;
                // this.$message({
                //   type: "warn",
                //   message: "赔付金额达上线！",
                // });
              }
            } //意外伤害保险
            else if (this.form.dictId == "83") {
              const usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "83"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "83"
              })
              if (usedInputMoney.length > 0) {
                flag2 = false
              }
              if (usedMoney.length == 0) {
                if (+this.form.medicalMoney <= 50000) {
                  this.form.claimMoney = +this.form.medicalMoney
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                } else {
                  flag2 = false
                }
              } else {
                flag2 = false
              }
            }
          } //老年人
          else if (this.infor.employeeType == "9") {
            //普通门诊和门诊慢性疾病医疗保险
            if (this.form.dictId == "84") {
              const usedMoneyfirst = this.inforClim.filter((e) => {
                return e.dictId == "84"
              })

              if (this.form.twoDictId == "89") {
                const usedInputMoneyfirst = this.CompensationData.filter(
                  (e) => {
                    return e.twoDictId == "89"
                  }
                )
                let sum = 0.0
                let usedMoney = []
                for (let i = 0; i < usedInputMoneyfirst.length; i++) {
                  sum += +usedInputMoneyfirst[i].medicalMoney
                }
                sum = sum <= 1000 ? sum : 1000
                console.log(sum, "leiji")
                if (usedMoneyfirst.length != 0) {
                  usedMoney = usedMoneyfirst[0].twoList.filter((e) => {
                    return e.TWO_DICT_ID == "89"
                  })
                } else {
                  usedMoney = []
                }

                //  console.log(usedMoney,'erji');
                if (!this.isSeventy) {
                  if (usedMoney.length == 0) {
                    if (
                      this.form.hosDictId == "93" ||
                      this.form.hosDictId == "94" ||
                      this.form.hosDictId == "101" ||
                      this.form.hosDictId == "102"
                    ) {
                      if (sum <= 1000) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - (1000 - +sum)) * 0.65
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.65
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                      // if (+this.form.medicalMoney - (1000 - +sum) < 0) {
                      //   this.form.claimMoney = 0;
                      // } else {
                      //   this.form.claimMoney =
                      //     (+this.form.medicalMoney - (1000 - +sum)) * 0.65;
                      //   this.form.claimMoney = this.form.claimMoney.toFixed(2);
                      // }

                      console.log(this.form.claimMoney, "sdadas")
                    } else {
                      if (sum <= 1000) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - (1000 - +sum)) * 0.5
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.5
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                      // if (+this.form.medicalMoney - (1000 - +sum) < 0) {
                      //   this.form.claimMoney = 0;
                      // } else {
                      //   this.form.claimMoney =
                      //     (+this.form.medicalMoney - (1000 - +sum)) * 0.5;
                      //   this.form.claimMoney = this.form.claimMoney.toFixed(2);
                      // }
                    }
                  } else {
                    if (
                      this.form.hosDictId == "93" ||
                      this.form.hosDictId == "94" ||
                      this.form.hosDictId == "101" ||
                      this.form.hosDictId == "102"
                    ) {
                      if (usedMoney?.[0].MEDICAL_MONEY || 0 + +sum <= 1000) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney -
                            (1000 - +usedMoney?.[0].MEDICAL_MONEY ||
                              0 - +sum)) *
                          0.65
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.65
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    } else {
                      if (usedMoney?.[0].MEDICAL_MONEY || 0 + +sum <= 1000) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney -
                            (1000 -
                              +(usedMoney?.[0].MEDICAL_MONEY || 0) -
                              +sum)) *
                          0.5
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.5
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    }
                  }
                } else {
                  if (usedMoney.length == 0) {
                    if (
                      this.form.hosDictId == "93" ||
                      this.form.hosDictId == "94" ||
                      this.form.hosDictId == "101" ||
                      this.form.hosDictId == "102"
                    ) {
                      if (sum <= 1000) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - (1000 - +sum)) * 0.7
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.7
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                      // if (+this.form.medicalMoney - (1000 - +sum) < 0) {
                      //   this.form.claimMoney = 0;
                      // } else {
                      //   this.form.claimMoney =
                      //     (+this.form.medicalMoney - 1000 + +sum) * 0.7;
                      //   this.form.claimMoney = this.form.claimMoney.toFixed(2);
                      // }
                      console.log(this.form.claimMoney, "sdadas")
                    } else {
                      if (sum <= 1000) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - (1000 - +sum)) * 0.6
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.6
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                      // if (+this.form.medicalMoney - 1000 + +sum < 0) {
                      //   this.form.claimMoney = 0;
                      // } else {
                      //   this.form.claimMoney =
                      //     (+this.form.medicalMoney - 1000 + +sum) * 0.6;
                      //   this.form.claimMoney = this.form.claimMoney.toFixed(2);
                      // }
                    }
                  } else {
                    if (
                      this.form.hosDictId == "93" ||
                      this.form.hosDictId == "94" ||
                      this.form.hosDictId == "101" ||
                      this.form.hosDictId == "102"
                    ) {
                      if (usedMoney?.[0].MEDICAL_MONEY || 0 + +sum <= 1000) {
                        this.form.claimMoney =
                          (+this.form.MEDICAL_MONEY -
                            (1000 -
                              +(usedMoney?.[0].MEDICAL_MONEY || 0) -
                              +sum)) *
                          0.7
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.7
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    } else {
                      if (usedMoney?.[0].MEDICAL_MONEY || 0 + +sum <= 1000) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney -
                            (1000 -
                              +(usedMoney?.[0].MEDICAL_MONEY || 0) -
                              +sum)) *
                          0.6
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.6
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    }
                  }
                }
              } else if (this.form.twoDictId == "90") {
                let usedMoney = []
                const usedInputMoneyfirst = this.CompensationData.filter(
                  (e) => {
                    return e.twoDictId == "90"
                  }
                )

                let sum = 0.0
                for (let i = 0; i < usedInputMoneyfirst.length; i++) {
                  sum += +usedInputMoneyfirst[i].money
                }

                if (usedMoneyfirst.length == 0) {
                  usedMoney = []
                } else {
                  usedMoney = usedMoneyfirst[0].twoList.filter((e) => {
                    return e.TWO_DICT_ID == "90"
                  })
                }

                //  console.log(usedMoney,'erji');
                if (!this.isSeventy) {
                  sum = sum <= 800 ? sum : 800
                  if (usedMoney.length == 0) {
                    if (
                      this.form.hosDictId == "95" ||
                      this.form.hosDictId == "96" ||
                      this.form.hosDictId == "104" ||
                      this.form.hosDictId == "105"
                    ) {
                      if (sum <= 600) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - 800 + +sum) * 0.65
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.65
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }

                      console.log(this.form.claimMoney, "sdadas")
                    } else {
                      if (sum <= 600) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - 800 + +sum) * 0.5
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.5
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    }
                  } else {
                    if (
                      this.form.hosDictId == "95" ||
                      this.form.hosDictId == "96" ||
                      this.form.hosDictId == "104" ||
                      this.form.hosDictId == "105"
                    ) {
                      if (usedMoney?.[0].MEDICAL_MONEY || 0 + +sum <= 800) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney -
                            (800 -
                              +(usedMoney?.[0].MEDICAL_MONEY || 0) -
                              +sum)) *
                          0.65
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.65
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    } else {
                      if (usedMoney?.[0].MEDICAL_MONEY || 0 + +sum <= 800) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney -
                            (800 -
                              +(usedMoney?.[0].MEDICAL_MONEY || 0) -
                              +sum)) *
                          0.5
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.5
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    }
                  }
                } else {
                  sum = sum <= 600 ? sum : 600
                  if (usedMoney.length == 0) {
                    if (
                      this.form.hosDictId == "95" ||
                      this.form.hosDictId == "96" ||
                      this.form.hosDictId == "104" ||
                      this.form.hosDictId == "105"
                    ) {
                      if (sum <= 600) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - 600 + +sum) * 0.7
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.7
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }

                      console.log(this.form.claimMoney, "sdadas")
                    } else {
                      if (sum <= 600) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - 600 + +sum) * 0.6
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.6
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    }
                  } else {
                    if (
                      this.form.hosDictId == "95" ||
                      this.form.hosDictId == "96" ||
                      this.form.hosDictId == "104" ||
                      this.form.hosDictId == "105"
                    ) {
                      if (usedMoney?.[0].MEDICAL_MONEY || 0 + +sum <= 600) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney -
                            (600 -
                              +(usedMoney?.[0].MEDICAL_MONEY || 0) -
                              +sum)) *
                          0.7
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.7
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    } else {
                      if (usedMoney?.[0].MEDICAL_MONEY || 0 + +sum <= 600) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney -
                            (600 -
                              +(usedMoney?.[0].MEDICAL_MONEY || 0) -
                              +sum)) *
                          0.6
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.6
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    }
                  }
                }
              }
            } else if (this.form.dictId == "85") {
              const usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "85"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "85"
              })
              let sum = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].claimMoney
              }
              console.log(sum, "leiji")
              // sum = sum <=4000 ? sum : 4000;
              console.log(usedMoney.length)
              if (usedMoney.length == 0) {
                if (sum <= 4000) {
                  if (
                    +this.form.money * 0.95 - +this.form.userMoney + +sum <=
                    4000
                  ) {
                    this.form.claimMoney =
                      +this.form.money * 0.95 - +this.form.userMoney
                    this.form.claimMoney = this.form.claimMoney.toFixed(2)
                  } else {
                    this.form.claimMoney =
                      4000 -
                      sum +
                      (+this.form.money -
                        (4000 + +this.form.userMoney - sum) / 0.95) *
                        0.9
                    this.form.claimMoney = this.form.claimMoney.toFixed(2)
                  }
                } else {
                  this.form.claimMoney = +this.form.money * 0.9
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                }
                // if (
                //   +this.form.money * 0.95 - +this.form.userMoney + +sum <=
                //   4000
                // ) {
                //   this.form.claimMoney =
                //     +this.form.money * 0.95 - +this.form.userMoney;
                //   this.form.claimMoney = this.form.claimMoney.toFixed(2);
                // } else {
                //   this.form.claimMoney =
                //     4000 +
                //     (+this.form.money -
                //       (4000 + +this.form.userMoney - sum) / 0.95) *
                //       0.9;
                //   this.form.claimMoney = this.form.claimMoney.toFixed(2);
                // }
              } else {
                if (+usedMoney[0].money + +sum >= 4000) {
                  this.form.claimMoney =
                    +this.form.money * 0.9 - +this.form.userMoney
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                } else {
                  if (
                    +this.form.money * 0.95 -
                      +this.form.userMoney +
                      +usedMoney[0].money +
                      +sum <
                    4000
                  ) {
                    this.form.claimMoney =
                      +this.form.money * 0.95 - +this.form.userMoney
                    this.form.claimMoney = +this.form.claimMoney.toFixed(2)
                  } else {
                    this.form.claimMoney =
                      (this.form.money -
                        (4000 -
                          +usedMoney[0].money +
                          +this.form.userMoney -
                          +sum) /
                          0.95) *
                      0.9
                    this.form.claimMoney = this.form.claimMoney.toFixed(2)
                  }
                }
              }
            } else if (this.form.dictId == "86") {
              if (this.form.twoDictId == "91") {
                const usedMoney = this.leiJiMoney.filter((e) => {
                  e.twoDictId == "91"
                })
                const usedInputMoney = this.CompensationData.filter((e) => {
                  return e.twoDictId == "91"
                })
                let sum = 0.0
                for (let i = 0; i < usedInputMoney.length; i++) {
                  sum += +usedInputMoney[i].claimMoney
                }
                this.form.claimMoney = +this.form.medicalMoney * 0.5
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
                let usedMoney2 = 0
                let usedMoney1 = 0
                if (usedMoney.length == 0) {
                  if (this.form.claimMoney + +sum <= 3000.0) {
                    this.form.claimMoney = +this.form.claimMoney
                  } else {
                    this.form.claimMoney = 3000.0
                  }
                } else {
                  if (usedMoney[0].money + +sum > 3000) {
                    flag2 = false
                  }
                  usedMoney2 = +usedMoney[0].money + +sum
                  usedMoney1 = usedMoney2 + +this.form.claimMoney
                  if (usedMoney1 <= 3000) {
                    this.form.claimMoney = +this.form.claimMoney
                  } else {
                    this.$message({
                      type: "warn",
                      message: "赔付金额已达上限！",
                    })
                    this.form.claimMoney = 3000 - +usedMoney2
                    this.form.claimMoney = this.form.claimMoney.toFixed(2)
                  }
                }
              } else if (this.form.twoDictId == "92") {
                this.form.claimMoney = this.form.medicalMoney * 0.9
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
            } else if (this.form.dictId == "87") {
              this.form.claimMoney = +this.form.monthNums * 935
              this.form.claimMoney = this.form.claimMoney.toFixed(2)
            } else if (this.form.dictId == "88") {
              const usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "88"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "88"
              })
              if (usedInputMoney.length != 0) {
                flag2 = false
              }
              if (usedMoney.length !== 0) {
                flag2 = false
              } else {
                this.form.claimMoney = 2000
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
            }
          } else if (this.infor.employeeType == "99") {
            this.form.claimMoney = +this.form.medicalMoney * 0.9
            this.form.claimMoney = +this.form.claimMoney.toFixed(2)
          } else if (this.infor.employeeType == "98") {
            this.form.claimMoney = +this.form.medicalMoney
            this.form.claimMoney = +this.form.claimMoney.toFixed(2)
          } else if (this.infor.employeeType == "100") {
            if (this.form.dictId == "108") {
              let usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "108"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "108"
              })
              let sum = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].claimMoney
              }
              this.form.claimMoney = +this.form.medicalMoney * 0.5
              let usedMoney2 = 0.0
              if (usedMoney.length == 0) {
                usedMoney2 = sum
              } else {
                if (usedMoney[0].money + +sum >= 150.0) {
                  flag2 = false
                }
                usedMoney2 = usedMoney[0].money + +sum
              }
              let usedMoney1 = usedMoney2 + +this.form.claimMoney
              console.log(usedMoney1, usedMoney1 < 150)
              if (usedMoney1 < 150.0) {
                this.form.claimMoney = this.form.claimMoney
                // this.form.claimMoney =
              } else {
                console.log(usedMoney, "jisuan")
                this.$message({
                  type: "warn",
                  message: "赔付金额已达上限！",
                })
                this.form.claimMoney = 150.0 - usedMoney2
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
            } else {
              let usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "109"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "109"
              })
              let sum = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].claimMoney
              }
              this.form.claimMoney = +this.form.medicalMoney * 0.5
              let usedMoney2 = 0.0
              if (usedMoney.length == 0) {
                usedMoney2 = sum
              } else {
                if (usedMoney[0].money + sum >= 450.0) {
                  flag2 = false
                }
                usedMoney2 = usedMoney[0].money + +sum
              }
              let usedMoney1 = usedMoney2 + +this.form.claimMoney
              console.log(usedMoney1, usedMoney1 < 450)
              if (usedMoney1 < 450.0) {
                this.form.claimMoney = this.form.claimMoney
                // this.form.claimMoney =
              } else {
                console.log(usedMoney, "jisuan")
                this.$message({
                  type: "warn",
                  message: "赔付金额已达上限！",
                })
                this.form.claimMoney = 450.0 - usedMoney2
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
            }
          } else if (this.infor.employeeType == "97") {
            if (this.form.dictId == "110") {
              let usedMoney = this.inforClim.filter((e) => {
                return e.dictId == "110"
              })
              const usedInputMoney = this.CompensationData.filter((e) => {
                return e.dictId == "37"
              })
              let sum = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].claimMoney
              }
              this.form.claimMoney = +this.form.medicalMoney * 0.5
              this.form.claimMoney = this.form.claimMoney.toFixed(2)
              let usedMoney2 = 0.0
              if (usedMoney.length == 0) {
                usedMoney2 = sum
              } else {
                if (usedMoney[0].money + +sum >= 180000.0) {
                  flag2 = false
                }
                usedMoney2 = usedMoney[0].money + +sum
              }
              let usedMoney1 = usedMoney2 + +this.form.claimMoney
              console.log(usedMoney1, usedMoney1 < 180000)
              if (usedMoney1 <= 180000.0) {
                this.form.claimMoney = this.form.claimMoney
                // this.form.claimMoney =
              } else {
                console.log(usedMoney, "jisuan")
                this.$message({
                  type: "warn",
                  message: "赔付金额已达上限！",
                })
                this.form.claimMoney = 180000.0 - usedMoney2
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
            }
          } else if (this.infor.employeeType == "107") {
            this.form.claimMoney = +this.form.medicalMoney * 0.5
            this.form.claimMoney = +this.form.claimMoney.toFixed(2)
          }
          if (flag2) {
            let obj = JSON.parse(JSON.stringify(this.form))
            this.CompensationData.push(obj)
            console.log(this.CompensationData)
            let a = 0
            for (let i = 0; i < this.CompensationData.length; i++) {
              a += +this.CompensationData[i].claimMoney
            }
            this.totalClaimMoney = a.toFixed(2)

            console.log(this.totalClaimMoney, "zongjine")

            // this.$refs.formCom.resetFields();
          } else {
            this.open()
          }
        } else {
          this.$message({
            type: "error",
            message: "发票编号重复添加!",
          })
        }
      } else {
        this.$message({
          type: "error",
          message: "请填写完整信息!",
        })
      }
    },
    changePaperDictId(val) {
      // console.log(this.objBen);
      if (val == "17") {
        this.beneficiaryform.paperNumber = this.searchform.userId
        this.beneficiaryform.name = this.infor.name
        this.beneficiaryform.bfRelation = "本人"
      }
    },
    async addBeneficiaryData() {
      const r = await this.$refs.formBen.validate().catch(() => {})
      let flag = true
      this.beneficiaryData.forEach((e) => {
        if (e.paperNumber == this.beneficiaryform.paperNumber) {
          flag = false
        }
      })

      this.beneficiaryform.bfMoney =
        this.totalClaimMoney * (+this.beneficiaryform.bfProp / 100)
      // console.log(this.totalClaimMoney);
      if (r) {
        if (flag) {
          let obj = JSON.parse(JSON.stringify(this.beneficiaryform))
          this.beneficiaryData.push(obj)
          // console.log(obj, 123123);
          // setTimeout(() => {
          //   this.$refs.formBen.resetFields();
          // }, 0);
        } else {
          this.$message({
            type: "error",
            message: "信息已添加!",
          })
        }
      } else {
        this.$message({
          type: "error",
          message: "请填写完整信息!",
        })
      }
    },
    checkIsseif() {
      if (this.applicantform.isSelf) {
        this.applicantform.relation = "本人"
        this.applicantform.bfRelation = "本人"
        this.applicantform.applyName = this.infor.name
      } else {
        this.applicantform.relation = ""
        this.applicantform.bfRelation = ""
      }
    },

    async claimInsert() {
      const r = await this.$refs.searchform1.validate().catch(() => {})
      if (r) {
        let proveImages = this.proveImage.join(",")

        let params = {
          type: "old",
          applyName: this.applicantform.applyName,
          claimDataList: this.CompensationData,
          claimToDataList: this.beneficiaryData,
          claimImage: "",
          invoiceImage: "",
          orderId: this.searchform.orderId,
          proveImage: proveImages,
          relation: this.applicantform.relation,
          bfRelation: this.applicantform.bfRelation,
          remark: "",
          telephone: this.searchform.telephone,
          userId: this.searchform.userId,
          userImage: "",
          operator: this.operator,
        }
        claimInsert(params).then((res) => {
          if (res.data.code == 200) {
            this.$message({
              type: "success",
              message: "保存成功",
            })
            this.reload()
            this.totalClaimMoney = 0
            // this.$router.push({ name: "ListIndex" });
            // this.$store.commit("tab/SET_ACTIVEINDEX", "理赔列表");
            // const pos = this.$store.state.tab.openTab.find((e) => {
            //   return e == "理赔列表";
            // });
            // if (!pos) {
            //   this.$store.commit("tab/SET_OPENTAB", "理赔列表");
            // }
          } else {
            this.$message({
              type: "error",
              message: "上传失败",
            })
          }
        })
      } else {
        this.$message({
          type: "error",
          message: "请填写手机号!",
        })
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.ConfirmBox {
  .cardBox {
    width: 95%;
    margin: 10px auto;
    .head {
      > div {
        display: flex;
        align-items: center;
      }
      .el-form {
        .el-form-item {
          margin-bottom: 0px;
        }
      }
    }
  }
  .el-dialog {
    margin: 0 !important;
    .cardBox {
      .views {
        .viewer-container {
          z-index: 100000 !important
          ;
        }
      }
    }
  }
  .isDialog {
    position: fixed;
    top: 95px;
    bottom: 0;
    right: 0;
    left: 200px;
  }
}
</style>
