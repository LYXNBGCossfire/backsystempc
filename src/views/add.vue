<template>
  <div class="addBox">
    <div class="infor">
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
          :rules="searchformRules"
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
              @blur="getUserInfo"
              placeholder="请输入"
              size="normal"
              clearable
            ></el-input>
          </el-form-item>
          <el-form-item label="手机号" prop="telephone">
            <el-input v-model="searchform.telephone"></el-input>
          </el-form-item>
        </el-form>
      </el-card>

      <el-card
        shadow="always"
        :body-style="{ padding: '20px' }"
        class="cardBox"
      >
        <div slot="header">
          <span>员工信息</span>
        </div>
        <el-form
          :model="searchform"
          ref="searchform"
          label-width="80px"
          :inline="true"
          size="normal"
        >
          <el-form-item label="姓名:">
            <span>{{ infor.name }}</span>
          </el-form-item>
          <el-form-item label="性别:">
            <span>{{ infor.gender }}</span>
          </el-form-item>
          <el-form-item label="职工类型:">
            <span>{{ infor.employee }}</span>
          </el-form-item>
        </el-form>
        <table cellpadding="0" cellspacing="0" v-if="isTableShow">
          <tr>
            <td></td>
            <td v-for="e in inforClimARR" :key="e.dictName">
              {{ e.dictName }}
            </td>
          </tr>
          <tr>
            <td>当年理赔金额</td>
            <td v-for="e in inforClimARR" :key="e.dictName">{{ e.money }}</td>
          </tr>
        </table>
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
          @submit.native.prevent
          :rules="rules"
          label-width="108px"
          :inline="true"
          size="normal"
          label-position="right"
        >
          <el-form-item label="类型" prop="dictId" v-if="isShowDictId">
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
          <el-form-item label="身份证号" prop="childUserId" v-if="isChildName">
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
            <el-input
              v-model="form.invoiceName"
              name="invoiceName"
              autocomplete="on"
            ></el-input>
          </el-form-item>
          <el-form-item label="发票日期" prop="invoiceDate">
            <el-date-picker
              v-model="form.invoiceDate"
              type="date"
              value-format="yyyy-MM-dd"
              placeholder="选择日期:"
              style="width: 193px"
              :picker-options="pickerOptions"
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
          <!-- <el-form-item label="月数" prop="monthNums" v-if="isMonthNums">
            <el-input
              v-model="form.monthNums"
              placeholder=""
              size="normal"
              clearable
            ></el-input>
          </el-form-item> -->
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
              :picker-options="pickerOptions"
            >
            </el-date-picker>
          </el-form-item>
          <el-form-item label="出院时间" prop="hospitalLeave">
            <el-date-picker
              v-model="form.hospitalLeave"
              value-format="yyyy-MM-dd"
              type="date"
              placeholder="选择日期:"
              :picker-options="pickerOptions"
            >
            </el-date-picker>
          </el-form-item>
          <el-form-item label="收单时间" prop="receipt">
            <el-date-picker
              v-model="form.receipt"
              value-format="yyyy-MM-dd"
              type="date"
              placeholder="选择日期:"
              :picker-options="pickerOptions"
            >
            </el-date-picker>
          </el-form-item>
          <el-form-item>
            <el-button nativeType="" size="default" @click="addCompensationData"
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
              {{ objDict[row.dictId] ? objDict[row.dictId] : "住院医疗保险" }}
            </template>
          </el-table-column>
          <el-table-column label="二级类型" width="150px">
            <template #default="{ row }">
              {{
                twoDictIdArrShow[row.twoDictId]
                  ? twoDictIdArrShow[row.twoDictId]
                  : "-"
              }}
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
          <el-form-item label="收款方式" label-width="100px" prop="collectType">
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
          <el-form-item label="银行名称" label-width="100px" prop="bankDictId">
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
            <el-button nativeType="" size="default" @click="addBeneficiaryData"
              >添加</el-button
            >
          </el-form-item>
        </el-form>
        <el-table :data="beneficiaryData" border stripe>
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
          ref="applicantform"
          label-width="80px"
          :inline="true"
          size="normal"
          :rules="applicantformRules"
        >
          <el-form-item prop="isSelf" label="本人">
            <el-checkbox
              v-model="applicantform.isSelf"
              @change="checkIsseif"
            ></el-checkbox>
          </el-form-item>
          <el-form-item label="姓名" prop="applyName">
            <el-input v-model="applicantform.applyName"></el-input>
          </el-form-item>
          <el-form-item
            label="与被保人关系"
            label-width="110px"
            prop="relation"
          >
            <el-input v-model="applicantform.relation"></el-input>
          </el-form-item>
          <el-form-item
            label="被保险人与受益人关系"
            label-width="180px"
            prop="bfRelation"
          >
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
          <span>上传证明材料</span>
          <el-button
            style="margin-left: 20px"
            type="primary"
            size="default"
            :loading="uploadLoading"
            @click="submitUpload"
            >确定上传</el-button
          >
        </div>

        <el-upload
          ref="upload4"
          :auto-upload="false"
          class="upload-demo uploadUser"
          action="/serve/auth/upload"
          :file-list="fileListInfor"
          :on-remove="handleRemove"
          list-type="picture"
          :on-change="beforeUploadInfor"
          multiple
        >
          <el-button size="small" type="primary">点击上传</el-button>
          <div slot="tip" class="el-upload__tip">
            只能上传jpg/png文件,且不超过500kb
          </div>
        </el-upload>
      </el-card>

      <el-card
        v-if="viewImpageList.length > 0"
        shadow="always"
        class="cardBox"
        :body-style="{ padding: '20px' }"
      >
        <div slot="header">微信端上传图片预览</div>

        <viewer :images="viewImpageList">
          <img
            v-for="(src, index) in viewImpageList"
            :src="src"
            :key="index"
            style="width: 100px; height: 50px"
          />
        </viewer>
      </el-card>
    </div>

    <el-card shadow="always" class="cardBox" :body-style="{ padding: '20px' }">
      <el-button type="primary" size="default" @click="claimInsert"
        >提交</el-button
      >
    </el-card>
  </div>
</template>

<script>
var _ = require("lodash")
import { BASE_API } from "@/api/api.js"

import {
  claimInsert,
  authupload,
  insertSelected,
  findInfoByUserId,
  findInvoiceNumber,
  findInfoByUserIds,
} from "@/api/add.js"
import { selected } from "@/api/staffadd.js"
export default {
  name: "addOrder",
  inject: ["reload"],
  data() {
    return {
      viewImpageList: [],
      ImpageList: [],
      uname: "",
      uploadLoading: false,
      isShowDictId: true,
      operator: localStorage.name,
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
      leiJiMoney: [],
      isMonthNums: false,
      isTwoDictId: false,
      isTableShow: false,
      columns: [],
      inforClimARR: [],
      invflag: true,
      isHospitalType: false,
      hosDictId: false,
      isDateNums: false,
      isUserMoney: true,
      isChildName: false,
      nums: true,
      twoDictIdArr: [],
      twoDictIdArrShow: {},
      infor: {
        name: "",
        employeeType: "35",
        // employeeType: "34",
        gender: "",
        employee: "",
        dayNums: "",
      },
      inforClim: [],
      searchformRules: {
        telephone: [
          {
            required: true,
            message: "请填写手机号码!",
            trigger: "blur",
          },
        ],
      },
      searchform: {
        orderId: "",
        userId: "",
        telephone: "",
      },
      pickerOptions: {
        disabledDate(date) {
          // 如果没有后面的-8.64e7就是不可以选择今天的
          return date.getTime() > Date.now()
        },
      },
      hospitaltypeArr: [],
      hospitalArr: [],
      rules: {
        dictId: [
          {
            required: true,
            message: "请选择类型!",
            trigger: "change",
          },
        ],
        invoiceDate: [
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
        receipt: [
          {
            required: true,
            message: "请选择时间",
            trigger: "blur",
          },
        ],
      },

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
        userMoney: "0",
        medicalMoney: "",
        hospitalStay: "",
        hospitalLeave: "",
        childUserId: "",
        childname: "",
        cmoney: "",
        claimMoney: "",
        remark: "",
        receipt: "",
      },
      // options: [],
      userImage: "",
      invoiceImage: "",
      proveImage: "",
      claimImage: "",
      dictIdArr: [],
      objDict: {},
      objBen: {},
      objBen1: {},
      bankDictIdArr: [],
      paperDictId: [],
      totalClaimMoney: 0,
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
      isSeventy: true,
      applicantform: {
        isSelf: "",
        applyName: "",
        relation: "",
        bfRelation: "",
      },
      applicantformRules: {
        isSelf: [{ required: true, message: "请输入", trigger: "blur" }],
        applyName: [{ required: true, message: "请输入", trigger: "blur" }],
        relation: [{ required: true, message: "请输入", trigger: "blur" }],
        bfRelation: [{ required: true, message: "请输入", trigger: "blur" }],
      },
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
      beneficiaryData: [],
      beneficiaryArr: [
        { label: "受益人", prop: "name" },
        { label: "证件号", prop: "paperNumber" },
        { label: "银行卡号", prop: "bankNumber" },
        { label: "受益人关系", prop: "bfRelation" },
        { label: "受益比例(%)", prop: "bfProp" },
        { label: "预计理赔金额", prop: "bfMoney" },
      ],
      // fileListid: [],
      // fileListInvoice: [],
      // fileListLipei: [],
      fileListInfor: [],
    }
  },
  created() {
    this.mathRadom()
    // this.selected("5");
    this.selected("10")
    this.selected("14")
    // this.insertSelected();
  },
  mounted() {
    // console.log(this.$route.query, "query")
    const query = this.$route.query
    console.log(query)
    if (JSON.stringify(query) != "{}") {
      this.searchform.orderId = query.orderId ? query.orderId : ""
      this.searchform.userId = query.userId ? query.userId : ""
      // this.searchform.telephone = query.telephone ? query.telephone : ""
      this.proveImage = query.proveImage ? query.proveImage : ""
      this.ImpageList = query.proveImage ? query.proveImage.split(",") : []

      this.ImpageList.forEach((item) => {
        const e = BASE_API + "/file/" + item
        this.viewImpageList.push(e)
      })
      console.log(this.viewImpageList, "123")
      if (this.proveImage != "") {
        this.nums = true
      }
      this.findInfoByUserId()
    }
  },
  methods: {
    // insertSelected() {
    //   insertSelected().then((res) => {
    //     this.options = res.data.data;
    //   });
    // },
    changeMoney: _.debounce(function () {
      this.form.medicalMoney =
        +this.form.money - +(this.form.userMoney ? this.form.userMoney : 0)
      this.form.userMoney = "0"
      this.form.medicalMoney = this.form.medicalMoney.toFixed(2)
    }, 500),

    changeUserMoney: _.debounce(function () {
      this.form.medicalMoney =
        +(this.form.money ? this.form.money : 0) - +this.form.userMoney
      this.form.medicalMoney = this.form.medicalMoney.toFixed(2)
    }, 500),

    findInvoiceNumber() {
      findInvoiceNumber(this.form.invoiceNumber).then((res) => {
        this.invflag = res.data.data
      })
    },
    changePaperDictId(val) {
      // console.log(this.objBen);
      if (val == "17") {
        this.beneficiaryform.paperNumber = this.searchform.userId
        this.beneficiaryform.name = this.infor.name
        this.beneficiaryform.bfRelation = "本人"
      }
    },
    //输入身份证获取员工信息
    findInfoByUserId() {
      this.columns = []
      findInfoByUserId(this.searchform.userId).then((res) => {
        console.log(res, "xinxi")
        let b = Object.keys(res.data.data)
        if (b.length == 0) {
          this.$message({
            message: "没有查询到员工信息",
            type: "error",
          })
        } else {
          // if(res.data.data.dictId == "9"){
          //   this.isTwoDictId = true;
          // }else{
          //   this.isTwoDictId = false;
          // }
          if (res.data.data.claimList.length == 0) {
            this.isTableShow = false
          } else {
            this.isTableShow = true
          }
          // this.isTableShow = true;
          this.infor.name = res.data.data.name
          this.uname = this.infor.name
          this.infor.gender = res.data.data.gender
          this.infor.employee = res.data.data.dictType
          this.infor.employeeType = res.data.data.dictId
          this.searchform.telephone = res.data.data.telephone
          this.infor.dayNums = res.data.data.days
          this.beneficiaryform.collectType = res.data.data.collectType
          this.beneficiaryform.bankNumber = res.data.data.bankNumber
          this.beneficiaryform.bankDictId = res.data.data.bankId
          if (res.data.data.fre >= 2) {
            this.warnIng()
          }
          this.changeDictID("")
          if (
            this.infor.employeeType == "98" ||
            this.infor.employeeType == "99" ||
            this.infor.employeeType == "107"
          ) {
            this.isShowDictId = false
          } else {
            this.isShowDictId = true
          }
          if (res.data.data.remark == "老人70以上") {
            this.isSeventy = true
          } else {
            this.isSeventy = false
          }
          this.selected(this.infor.employeeType)
          // this.inforClaim = res.data.data.claimList;

          res.data.data.claimList.forEach((e) => {
            let abc = {
              label: e.dictName,
              prop: "money",
            }
            this.columns.push(abc)
          })

          // this.columns = res.data.data.claimList;
          // console.log(this.columns);
          this.inforClim = res.data.data.claimList
          let addbc = {}
          this.inforClimARR = []
          res.data.data.claimList.forEach((e) => {
            if (e.twoList.length == 0) {
              addbc = {
                dictName: e.dictName,
                money: e.money,
              }
              this.inforClimARR.push(addbc)
            } else {
              e.twoList.forEach((i) => {
                addbc = {
                  dictName: i.twoName,
                  money: i.money,
                }
                this.inforClimARR.push(addbc)
              })
            }
          })
          console.log(this.inforClimARR, "dasidjiwd")
        }
      })
    },
    getUserInfo() {
      this.$refs.formCom.resetFields()
      this.$refs.formBen.resetFields()
      if (this.searchform.userId != "") {
        this.findInfoByUserId()
      }
    },
    //类型切换，是否显示医院类型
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
      this.form.hosDictId = ""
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
    submitUpload() {
      if (this.fileListInfor.length == 0) {
        this.$message({
          type: "warn",
          message: "请选择需要上传的文件!",
        })
      } else {
        this.authupload()
        // if (this.nums) {
        //   this.$message({
        //     type: "success",
        //     message: "上传成功!",
        //   });
        // } else {
        //   this.$message({
        //     type: "error",
        //     message: "图片上传失败!",
        //   });
        // }
      }
    },

    async claimInsert() {
      // const r1 = await this.$refs.formCom.validate().catch(() => {});
      const r2 = await this.$refs.searchform1.validate().catch(() => {})
      // const r3 = await this.$refs.formBen.validate().catch(() => {});
      const r1 = this.CompensationData.length > 0 ? true : false
      const r3 = this.beneficiaryData.length > 0 ? true : false
      const r4 = await this.$refs.applicantform.validate().catch(() => {})

      if (r1 && r2 && r3 && r4) {
        this.$confirm("提交前确认填写信息是否准确?", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning",
        })
          .then(() => {
            if (this.nums) {
              const a = this.$route.query

              let params = {
                type: JSON.stringify(a) != "{}" ? "old" : "new",
                applyName: this.applicantform.applyName,
                claimDataList: this.CompensationData,
                claimToDataList: this.beneficiaryData,
                claimImage: this.claimImage,
                invoiceImage: this.invoiceImage,
                orderId: this.searchform.orderId,
                proveImage: this.proveImage,
                relation: this.applicantform.relation,
                bfRelation: this.applicantform.bfRelation,
                remark: "",
                telephone: this.searchform.telephone,
                userId: this.searchform.userId,
                userImage: this.userImage,
                operator: this.operator,
                uname: this.uname,
              }

              claimInsert(params).then((res) => {
                if (res.data.code == 200) {
                  this.$message({
                    type: "success",
                    message: "添加成功",
                  })
                  // this.reload()
                  this.totalClaimMoney = 0
                  this.$router.replace({ name: "ListIndex" })
                  this.$store.commit("tab/SET_ACTIVEINDEX", "理赔列表")

                  const pos = this.$store.state.tab.openTab.find((e) => {
                    return e == "理赔列表"
                  })
                  if (!pos) {
                    this.$store.dispatch("tab/addOpentab", "理赔列表")
                  }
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
                message: "图片上传失败,请重新上传!",
              })
            }
          })
          .catch(() => {
            this.$message({
              type: "info",
              message: "已取消提交",
            })
          })
      } else {
        this.$message({
          type: "error",
          message: "请完善信息!",
        })
      }
    },
    authupload() {
      let formData = new FormData()
      console.log(this.fileListInfor)
      this.fileListInfor.forEach((file) => {
        formData.append("file", file.raw) //文件
      })
      console.log(formData)
      this.uploadLoading = true
      // {file:formData,orderId:this.searchform.orderId}
      authupload(formData, this.searchform.orderId).then((res) => {
        this.uploadLoading = false
        if (res.data.code == 200) {
          this.$message({
            type: "success",
            message: "上传成功!",
          })
          if (res.data.data == "") {
            this.proveImage = ""
          } else {
            this.proveImage = res.data.data.join(",")
          }
          this.$refs.upload4.clearFiles()
        } else {
          this.nums = false
        }
      })
    },
    beforeUploadInfor(file, fileList) {
      this.fileListInfor = fileList
    },
    handleRemove(file, fileList) {
      this.fileListInfor = fileList
    },
    mathRadom() {
      let now = new Date()
      let year = now.getFullYear()
      let month = now.getMonth() + 1
      let day = now.getDate()
      let hour = now.getHours()
      let minute = now.getMinutes()
      let second = now.getSeconds()
      month = month > 9 ? month : "0" + month
      day = day > 9 ? day : "0" + day
      hour = hour > 9 ? hour : "0" + hour
      minute = minute > 9 ? minute : "0" + minute
      second = second > 9 ? second : "0" + second
      let str = Math.floor(Math.random() * 90 + 10)
      this.searchform.orderId =
        String(year) +
        String(month) +
        String(day) +
        String(hour) +
        String(minute) +
        String(second) +
        String(str)
      this.form.orderId = this.searchform.orderId
      this.beneficiaryform.orderId = this.searchform.orderId
    },

    //添加报赔付金额理算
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
              if (usedMoney1 < 50000.0) {
                this.form.claimMoney = this.form.claimMoney
                // this.form.claimMoney =
              } else {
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
              console.log(usedMoney, "测试1")
              let sum = 0.0
              let dayInput = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].claimMoney
                dayInput += +usedInputMoney[i].days
              }
              let sumDay = 0.0
              sumDay = +this.infor.dayNums + dayInput
              if (sumDay < 3) {
                this.form.claimMoney = (+this.form.days - (3 - sumDay)) * 50
                this.form.claimMoney =
                  this.form.claimMoney < 0 ? 0 : this.form.claimMoney
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              } else {
                this.form.claimMoney = +this.form.days * 50
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
              let usedMoney2 = 0.0
              if (usedMoney.length == 0) {
                usedMoney2 = sum
                if (sum >= 9000) {
                  flag2 = false
                }
              } else {
                if (+usedMoney[0].money + +sum >= 9000.0) {
                  flag2 = false
                } else {
                  usedMoney2 = +usedMoney[0].money + +sum
                }
                // }
              }
              let usedMoney1 = +usedMoney2 + +this.form.claimMoney
              if (usedMoney1 <= 9000) {
                this.form.claimMoney = this.form.claimMoney
              } else {
                this.form.claimMoney = 9000 - usedMoney2
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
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
                if (usedMoney2 >= 30000.0) {
                  flag2 = false
                }
              } else {
                if (+usedMoney[0].money + +sum2 >= 30000.0) {
                  flag2 = false
                }
                usedMoney2 = +usedMoney[0].money + +sum2
              }
              let usedMoney1 = usedMoney2 + +this.form.claimMoney
              console.log(usedMoney1, usedMoney1 < 30000.0)
              if (usedMoney1 <= 30000.0) {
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
                if (usedMoney2 >= 10000.0) {
                  flag2 = false
                }
              } else {
                if (+usedMoney[0].money + +sum2 >= 10000.0) {
                  flag2 = false
                }
                usedMoney2 = +usedMoney[0].money + sum2
              }
              let usedMoney1 = usedMoney2 + +this.form.claimMoney
              console.log(usedMoney1, usedMoney1 < 10000.0)
              if (usedMoney1 <= 10000.0) {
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
              let dayInput = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].claimMoney
                dayInput += +usedInputMoney[i].days
              }
              let sumDay = 0.0
              sumDay = +this.infor.dayNums + +dayInput
              if (sumDay < 3) {
                this.form.claimMoney = (+this.form.days - (3 - sumDay)) * 50
                this.form.claimMoney =
                  this.form.claimMoney < 0 ? 0 : this.form.claimMoney
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              } else {
                this.form.claimMoney = +this.form.days * 50
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
              // this.form.claimMoney = +this.form.medicalMoney;
              let usedMoney2 = 0.0
              if (usedMoney.length == 0) {
                usedMoney2 = sum
                if (sum >= 9000) {
                  flag2 = false
                }
              } else {
                // if (usedInputMoney.length == 0) {
                if (+usedMoney[0].money + +sum >= 9000.0) {
                  flag2 = false
                } else {
                  usedMoney2 = +usedMoney[0].money + +sum
                }
                // }
              }
              let usedMoney1 = +usedMoney2 + +this.form.claimMoney
              if (usedMoney1 <= 9000) {
                this.form.claimMoney = this.form.claimMoney
              } else {
                this.form.claimMoney = 9000 - usedMoney2
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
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
              if (usedMoney1 <= 50000.0) {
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
              console.log(usedMoney, "测试1")
              let sum = 0.0
              let dayInput = 0.0
              for (let i = 0; i < usedInputMoney.length; i++) {
                sum += +usedInputMoney[i].claimMoney
                dayInput += +usedInputMoney[i].days
              }
              let sumDay = 0.0
              sumDay = +this.infor.dayNums + +dayInput
              if (sumDay < 3) {
                this.form.claimMoney = (+this.form.days - (3 - sumDay)) * 50
                this.form.claimMoney =
                  this.form.claimMoney < 0 ? 0 : this.form.claimMoney
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              } else {
                this.form.claimMoney = +this.form.days * 50
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
              }
              // this.form.claimMoney = +this.form.medicalMoney;
              let usedMoney2 = 0.0
              if (usedMoney.length == 0) {
                usedMoney2 = sum
                if (sum >= 9000) {
                  flag2 = false
                }
              } else {
                // if (usedInputMoney.length == 0) {
                if (+usedMoney[0].money + +sum >= 9000.0) {
                  flag2 = false
                } else {
                  usedMoney2 = +usedMoney[0].money + +sum
                }
                // }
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
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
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
            } //参保费
            else if (this.form.dictId == "185") {
              this.form.claimMoney = +this.form.medicalMoney
              this.form.claimMoney = this.form.claimMoney.toFixed(2)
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
                    return e.dictId == "84"
                  }
                )
                console.log(usedInputMoneyfirst)
                if (!this.isSeventy) {
                  if (usedMoneyfirst.length == 0) {
                    if (usedInputMoneyfirst.length == 0) {
                      if (
                        this.form.hosDictId == "93" ||
                        this.form.hosDictId == "94" ||
                        this.form.hosDictId == "101" ||
                        this.form.hosDictId == "102"
                      ) {
                        this.form.claimMoney = +this.form.medicalMoney * 0.65
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.5
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    } else {
                      if (
                        this.form.hosDictId == "93" ||
                        this.form.hosDictId == "94" ||
                        this.form.hosDictId == "101" ||
                        this.form.hosDictId == "102"
                      ) {
                        this.form.claimMoney = +this.form.medicalMoney * 0.65
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.5
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    }
                  } else {
                    if (
                      this.form.hosDictId == "93" ||
                      this.form.hosDictId == "94" ||
                      this.form.hosDictId == "101" ||
                      this.form.hosDictId == "102"
                    ) {
                      this.form.claimMoney = +this.form.medicalMoney * 0.65
                      this.form.claimMoney = this.form.claimMoney.toFixed(2)
                    } else {
                      this.form.claimMoney = +this.form.medicalMoney * 0.5
                      this.form.claimMoney = this.form.claimMoney.toFixed(2)
                    }
                  }
                } else {
                  if (usedMoneyfirst.length == 0) {
                    if (usedInputMoneyfirst.length == 0) {
                      if (
                        this.form.hosDictId == "93" ||
                        this.form.hosDictId == "94" ||
                        this.form.hosDictId == "101" ||
                        this.form.hosDictId == "102"
                      ) {
                        this.form.claimMoney = +this.form.medicalMoney * 0.7
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.6
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    } else {
                      if (
                        this.form.hosDictId == "93" ||
                        this.form.hosDictId == "94" ||
                        this.form.hosDictId == "101" ||
                        this.form.hosDictId == "102"
                      ) {
                        this.form.claimMoney = +this.form.medicalMoney * 0.7
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.6
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    }
                  } else {
                    if (
                      this.form.hosDictId == "93" ||
                      this.form.hosDictId == "94" ||
                      this.form.hosDictId == "101" ||
                      this.form.hosDictId == "102"
                    ) {
                      this.form.claimMoney = +this.form.medicalMoney * 0.7
                      this.form.claimMoney = this.form.claimMoney.toFixed(2)
                    } else {
                      this.form.claimMoney = +this.form.medicalMoney * 0.6
                      this.form.claimMoney = this.form.claimMoney.toFixed(2)
                    }
                  }
                }
                let sum1 = 0.0
                let sum2 = 0.0
                let sum3 = 0.0
                usedMoneyfirst.forEach((e) => {
                  sum1 += +e.money
                })
                usedInputMoneyfirst.forEach((e) => {
                  sum2 += +e.claimMoney
                })
                sum3 = +this.form.claimMoney + sum1 + sum2
                console.log(sum1, sum2)
                if (sum1 + sum2 >= 3000) {
                  flag2 = false
                } else {
                  if (sum3 > 3000) {
                    this.form.claimMoney = 3000 - sum1 - sum2
                    this.form.claimMoney = this.form.claimMoney.toFixed(2)
                  }
                }
              } else if (this.form.twoDictId == "90") {
                const usedInputMoneyfirst = this.CompensationData.filter(
                  (e) => {
                    return e.dictId == "84"
                    // return e.twoDictId == "90";
                  }
                )
                if (!this.isSeventy) {
                  if (usedMoneyfirst.length == 0) {
                    if (usedInputMoneyfirst.length == 0) {
                      if (
                        this.form.hosDictId == "95" ||
                        this.form.hosDictId == "96" ||
                        this.form.hosDictId == "104" ||
                        this.form.hosDictId == "105"
                      ) {
                        this.form.claimMoney = +this.form.medicalMoney * 0.65
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.5
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    } else {
                      if (
                        this.form.hosDictId == "95" ||
                        this.form.hosDictId == "96" ||
                        this.form.hosDictId == "104" ||
                        this.form.hosDictId == "105"
                      ) {
                        this.form.claimMoney = +this.form.medicalMoney * 0.65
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
                      this.form.claimMoney = +this.form.medicalMoney * 0.65
                      this.form.claimMoney = this.form.claimMoney.toFixed(2)
                    } else {
                      this.form.claimMoney = +this.form.medicalMoney * 0.5
                      this.form.claimMoney = this.form.claimMoney.toFixed(2)
                    }
                  }
                } else {
                  if (usedMoneyfirst.length == 0) {
                    if (usedInputMoneyfirst.length == 0) {
                      if (
                        this.form.hosDictId == "95" ||
                        this.form.hosDictId == "96" ||
                        this.form.hosDictId == "104" ||
                        this.form.hosDictId == "105"
                      ) {
                        this.form.claimMoney = +this.form.medicalMoney * 0.7
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney = +this.form.medicalMoney * 0.6
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      }
                    } else {
                      if (
                        this.form.hosDictId == "95" ||
                        this.form.hosDictId == "96" ||
                        this.form.hosDictId == "104" ||
                        this.form.hosDictId == "105"
                      ) {
                        this.form.claimMoney = +this.form.medicalMoney * 0.7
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
                      this.form.claimMoney = +this.form.medicalMoney * 0.7
                      this.form.claimMoney = this.form.claimMoney.toFixed(2)
                    } else {
                      this.form.claimMoney = +this.form.medicalMoney * 0.6
                      this.form.claimMoney = this.form.claimMoney.toFixed(2)
                    }
                  }
                }
                let sum1 = 0.0
                let sum2 = 0.0
                let sum3 = 0.0
                usedMoneyfirst.forEach((e) => {
                  sum1 += +e.money
                })
                usedInputMoneyfirst.forEach((e) => {
                  sum2 += +e.claimMoney
                })
                sum3 = +this.form.claimMoney + sum1 + sum2
                console.log(sum1, sum2)
                if (sum1 + sum2 >= 3000) {
                  flag2 = false
                } else {
                  if (sum3 > 3000) {
                    this.form.claimMoney = 3000 - sum1 - sum2
                    this.form.claimMoney = this.form.claimMoney.toFixed(2)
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
              // sum = sum <=4000 ? sum : 4000;
              if (usedMoney.length == 0) {
                if (sum < 4000) {
                  if (
                    +this.form.money * 0.95 - +this.form.userMoney + +sum <=
                    4000
                  ) {
                    this.form.claimMoney =
                      +this.form.money * 0.95 - +this.form.userMoney
                    this.form.claimMoney = this.form.claimMoney.toFixed(2)
                  } else {
                    console.log(sum, "sum")
                    this.form.claimMoney =
                      (this.form.money -
                        (4000 + +this.form.userMoney - +sum) / 0.95) *
                        0.9 +
                      (4000 - +sum)
                    this.form.claimMoney = this.form.claimMoney.toFixed(2)
                  }
                } else {
                  this.form.claimMoney =
                    +this.form.money * 0.9 - +this.form.userMoney
                  this.form.claimMoney = this.form.claimMoney.toFixed(2)
                }
                console.log(this.form.claimMoney, "ceshi")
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
                      +sum <=
                    4000
                  ) {
                    // console.log(+this.form.money * 0.95 - +this.form.userMoney,'ceshi1')
                    this.form.claimMoney =
                      +this.form.money * 0.95 - +this.form.userMoney
                    this.form.claimMoney = +this.form.claimMoney.toFixed(2)
                    console.log(this.form.claimMoney, "ceshi")
                  } else {
                    // console.log(sum)
                    this.form.claimMoney =
                      (this.form.money -
                        (4000 -
                          +usedMoney[0].money +
                          +this.form.userMoney -
                          +sum) /
                          0.95) *
                        0.9 +
                      (4000 - +usedMoney[0].money - +sum)
                    console.log(this.form.claimMoney, "0000")
                    this.form.claimMoney = this.form.claimMoney.toFixed(2)
                  }
                }
              }
            } else if (this.form.dictId == "86") {
              if (this.form.twoDictId == "91") {
                const usedMoney = this.leiJiMoney.filter((e) => {
                  return e.twoDictId == "91"
                })
                const usedInputMoney = this.CompensationData.filter((e) => {
                  return e.twoDictId == "91"
                })
                let sum = 0.0
                for (let i = 0; i < usedInputMoney.length; i++) {
                  sum += +usedInputMoney[i].claimMoney
                  sum = +sum.toFixed(2)
                }
                this.form.claimMoney = +this.form.medicalMoney * 0.5
                this.form.claimMoney = this.form.claimMoney.toFixed(2)
                let usedMoney2 = 0
                let usedMoney1 = 0
                if (usedMoney.length == 0) {
                  if (this.form.claimMoney + +sum <= 3000.0) {
                    this.form.claimMoney = +this.form.claimMoney
                  } else {
                    this.form.claimMoney = 3000.0 - +sum
                    if (+this.form.claimMoney == 0) {
                      flag2 = false
                    }
                  }
                } else {
                  if (+usedMoney[0].money + +sum >= 3000) {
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
              this.form.claimMoney = +this.form.money
              // this.form.claimMoney = +this.form.monthNums * 935;
              // this.form.claimMoney = this.form.claimMoney.toFixed(2);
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
                if (usedMoney2 >= 150) {
                  flag2 = false
                }
              } else {
                if (+usedMoney[0].money + +sum >= 150.0) {
                  flag2 = false
                }
                usedMoney2 = +usedMoney[0].money + +sum
              }
              let usedMoney1 = usedMoney2 + +this.form.claimMoney
              console.log(usedMoney1, usedMoney1 < 150)
              if (usedMoney1 < 150.0) {
                this.form.claimMoney = this.form.claimMoney
                this.form.claimMoney =
                  Math.round(this.form.claimMoney * 100) / 100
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
                if (+usedMoney[0].money + sum >= 450.0) {
                  flag2 = false
                }
                usedMoney2 = +usedMoney[0].money + +sum
              }
              let usedMoney1 = usedMoney2 + +this.form.claimMoney
              console.log(usedMoney1, usedMoney1 < 450)
              if (usedMoney1 < 450.0) {
                this.form.claimMoney = this.form.claimMoney
                this.form.claimMoney =
                  Math.round(this.form.claimMoney * 100) / 100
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
                if (usedMoney2 >= 180000) {
                  flag2 = false
                }
              } else {
                if (+usedMoney[0].money + +sum >= 180000.0) {
                  flag2 = false
                }
                usedMoney2 = +usedMoney[0].money + +sum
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
            if (this.form.dictId == "") {
              this.form.dictId = "37"
            }
            console.log(
              +this.form.claimMoney < 0,
              +this.form.claimMoney,
              "真假"
            )
            if (+this.form.claimMoney < 0) {
              this.open2()
            } else {
              this.form.claimMoney = parseFloat(this.form.claimMoney)
              let obj = JSON.parse(JSON.stringify(this.form))
              this.CompensationData.push(obj)
              console.log(this.CompensationData)
              let a = 0
              for (let i = 0; i < this.CompensationData.length; i++) {
                a += +this.CompensationData[i].claimMoney
              }
              this.totalClaimMoney = a.toFixed(2)

              console.log(this.totalClaimMoney, "zongjine")
            }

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
    warnIng() {
      this.$alert("该客户已经报销了多次!!!", "提示", {
        confirmButtonText: "确定",
      })
    },
    open() {
      this.$alert("赔付金额已达上限", "提示", {
        confirmButtonText: "关闭",
        callback: (action) => {
          // this.$message({
          //   type: "info",
          //   // message: `action: ${action}`,
          // });
        },
      })
    },
    open2() {
      this.$alert("预计理赔金额为负数,请确认后在添加", "提示", {
        confirmButtonText: "关闭",
        callback: (action) => {
          // this.$message({
          //   type: "info",
          //   // message: `action: ${action}`,
          // });
        },
      })
    },
    //添加受益人信息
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
          console.log(this.beneficiaryData)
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
          this.twoDictIdArrShow = res.data.data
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
    delBen(data) {
      const indexPos = this.beneficiaryData.findIndex((e) => {
        return data.paperNumber == e.paperNumber
      })
      this.beneficiaryData.splice(indexPos, 1)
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
  },
}
</script>

<style lang="scss" scoped>
.addBox {
  .infor {
    padding-bottom: 75px;
    .cardBox {
      overflow: auto;
      width: 95%;
      margin: 10px auto;
      /deep/ .upload-demo {
        .el-upload-list {
          display: flex;
          flex-wrap: wrap;
          .el-upload-list__item {
            width: 300px;
            margin-right: 10px;
          }
        }
      }
    }
  }
  .cardbottom {
    position: fixed;
    bottom: 0;
    // margin-bottom: 0;
    left: 200px;
    right: 0;
    z-index: 1000;
  }
}
// 我用的是less，其他样式请写自己的语法
table {
  width: 700px;
  padding: 0;
  margin: 0;
  // border:1px solid #EBEEF5;
  // 下面设置表格整体的边框，左上
  // border-top: 1px solid #e8eaec;
  // border-left: 1px solid #e8eaec;
  tr {
    width: 100%;
    height: 40px; //每一行高度
    // border: 1px solid black;
    padding: 0;
    td {
      width: 20%; // 因为我的一行分了五个，所以是20%
      // 下面设置每个格子边框，右下
      // border-right: 1px solid #e8eaec;
      // border-bottom: 1px solid #e8eaec;
      border: 1px solid #ebeef5;
      padding: 0;
      margin: 0;
      text-align: center;
      & * {
        /* 解释下这个是干啥
      	& 代表的就是当前选择器选中的项,也就是td
      	* 匹配所有的元素(因为我不确定表格里是放的文本还是别的元素什么,就加分通配符,其实写成 &>* 会更好
      	里面的属性是垂直居中，具体说明自己百度吧
      */
        vertical-align: middle;
      }
    }
  }
}
</style>
