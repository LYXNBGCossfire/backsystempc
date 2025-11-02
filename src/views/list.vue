<template>
  <div class="addBox">
    <el-card class="cardBox" shadow="always" :body-style="{ padding: '20px' }">
      <div slot="header" class="head">
        <div class="head-left">
          <el-form
            :model="searchform"
            ref="searchform123"
            label-width="80px"
            :inline="false"
            size="normal"
          >
            <el-form-item label="关键字:">
              <el-input v-model="searchform.keyWords"></el-input>
            </el-form-item>
            <el-form-item label="办理渠道:">
              <el-select v-model="searchform.type" clearable>
                <el-option label="柜面端" value="1"> </el-option>

                <el-option label="微信端" value="2"> </el-option>
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button
                type="success"
                size="small"
                class="el-icon-search"
                @click="searchList"
                >搜索</el-button
              >
              <el-button type="success" size="small" @click="submit"
                >批量审批</el-button
              >
            </el-form-item>
          </el-form>
        </div>

        <div>
          <el-button
            type="warning"
            size="small"
            @click="reviewed"
            v-if="ifShow"
            :disabled="roleId == 2 ? true : false"
            >二次审核</el-button
          >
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
              :loading="excelLoading"
              style="margin-left: 10px"
              type="text"
              size="default"
              @click="listExcel"
              class="el-icon-folder-opened userButton"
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
        v-loading="listLoading"
        id="printId"
        :data="userTable"
        border
        ref="multipleTable"
        @selection-change="handleSelectionChange"
        :default-sort="{ prop: 'id ', order: 'descending' }"
        :header-cell-style="{ 'text-align': 'center' }"
        :cell-style="{ 'text-align': 'center' }"
      >
        <el-table-column type="selection" width="55"> </el-table-column>
        <el-table-column
          prop="orderId"
          label="理赔单号"
          sortable
          show-overflow-tooltip
          v-if="checkArr[0].ischeack"
        ></el-table-column>
        <el-table-column
          prop="name"
          label="员工姓名"
          v-if="checkArr[1].ischeack"
        ></el-table-column>
        <el-table-column
          show-overflow-tooltip
          prop="telephone"
          label="手机号"
          v-if="checkArr[2].ischeack"
        ></el-table-column>
        <el-table-column
          prop="userId"
          label="身份证号"
          show-overflow-tooltip
        ></el-table-column>
        <el-table-column prop="money" label="理赔金额"></el-table-column>
        <el-table-column prop="operator" label="录入人"></el-table-column>
        <el-table-column prop="status" label="状态"></el-table-column>
        <el-table-column label="操作" width="250px" fixed="right">
          <template slot-scope="scope">
            <el-button size="mini" type="primary" @click="editUser(scope.row)"
              >查看</el-button
            >
            <el-button
              size="mini"
              type="primary"
              @click="edit(scope.row)"
              v-if="ifShow"
              :disabled="scope.row.status == '已审核'"
              >编辑</el-button
            >

            <el-button
              size="mini"
              type="danger"
              @click="del(scope.row)"
              v-if="ifShow"
              :disabled="
                scope.row.status == '已审核' &&
                reName !== 'admin' &&
                reName !== '梁希'
              "
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page.sync="form1.currentPage"
        :page-sizes="[1, 10, 20, 50, 100]"
        :page-size="form1.pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="count"
      >
      </el-pagination>
    </el-card>
    <el-dialog
      @close="dialogClose"
      :modal="false"
      class="listDialog"
      title="查看"
      :visible.sync="isShow"
      width="100%"
      :modal-append-to-body="false"
    >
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
          ref="searchform"
          label-width="80px"
          :inline="true"
          size="normal"
        >
          <el-form-item label="单号">
            <el-input v-model="dialogform.orderId" disabled></el-input>
          </el-form-item>
          <el-form-item label="身份证号">
            <el-input v-model="dialogform.userId" disabled></el-input>
          </el-form-item>
          <el-form-item label="手机号">
            <el-input v-model="dialogform.telephone" disabled></el-input>
          </el-form-item>
        </el-form>
      </el-card>
      <el-card
        shadow="always"
        class="cardBox"
        :body-style="{ padding: '20px' }"
      >
        <div slot="header">
          <span>员工信息</span>
        </div>
        <el-form
          :model="searchform"
          ref="searchforms"
          label-width="80px"
          :inline="true"
          size="normal"
        >
          <el-form-item label="姓名:">
            <span>{{ name }}</span>
          </el-form-item>
          <el-form-item label="性别">
            <span>{{ gender }}</span>
          </el-form-item>
          <el-form-item label="职工类型">
            <span>{{ employeeType }}</span>
          </el-form-item>
        </el-form>
        <table border="1">
          <tr>
            <td></td>
            <td v-for="e in inforClimeing" :key="e.dictName">
              {{ e.dictName }}
            </td>
          </tr>
          <tr>
            <td>当年理赔金额</td>
            <td v-for="e in inforClimeing" :key="e.dictName">{{ e.money }}</td>
          </tr>
        </table>
      </el-card>
      <el-card
        shadow="always"
        class="cardBox"
        :body-style="{ padding: '20px' }"
      >
        <div slot="header">
          <span>报销信息</span>
        </div>
        <el-table :data="Reimbursement" border stripe>
          <el-table-column label="类型" width="150px">
            <template #default="{ row }">
              {{ row.twoDictIds ? row.twoDictIds : row.dictIds }}
            </template>
          </el-table-column>
          <el-table-column label="发票日期" width="200px">
            <template #default="{ row }">
              <el-date-picker
                v-model="row.invoiceDate"
                type="date"
                value-format="yyyy-MM-dd"
                placeholder="选择日期:"
                style="width: 150px"
                :picker-options="pickerOptions"
                @change="changeDate(row)"
                :disabled="reName == 'admin' ? false : true"
              >
              </el-date-picker>
              <!--  -->
            </template>
          </el-table-column>
          <el-table-column
            v-for="col in columns"
            :prop="col.prop"
            :key="col.label"
            :label="col.label"
          >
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
        <el-table :data="benefit" border stripe>
          <el-table-column label="受益人" prop="name"></el-table-column>
          <el-table-column label="证件类型" width="150px">
            <template #default="{ row }">
              {{ objBen1[row.paperDictId] }}
            </template>
          </el-table-column>
          <el-table-column label="银行名称" width="150px">
            <template #default="{ row }">
              {{ objBen[row.bankDictId] }}
            </template>
          </el-table-column>
          <el-table-column
            v-for="col in benefitColumns"
            :prop="col.prop"
            :key="col.label"
            :label="col.label"
          >
          </el-table-column>
        </el-table>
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
    </el-dialog>

    <el-dialog
      @closed="dialogClose1"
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
                disabled
                :picker-options="pickerOptions"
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
            <el-table-column label="二级类型" width="150px">
              <template #default="{ row }">
                {{ row.twoDictIds ? row.twoDictIds : "-" }}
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
                <el-button size="mini" type="danger" @click="del1(scope.row)"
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
      </div>
      <span slot="footer">
        <el-button @click="isDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="claimInsert">保存</el-button>
      </span>
    </el-dialog>

    <el-dialog
      title="提示"
      :visible.sync="Reviewed"
      width="30%"
      @close="reviewedClose"
    >
      <span>最近审核时间:</span>
      <el-date-picker
        v-model="reviewedTime"
        type="datetime"
        placeholder="选择日期时间"
        format="yyyy-MM-dd HH:mm:ss"
        value-format="yyyy-MM-dd HH:mm:ss"
        :picker-options="pickerOptions"
      >
      </el-date-picker>
      <span slot="footer">
        <el-button @click="reviewedClose">取消</el-button>
        <el-button type="primary" @click="submitDown">确认</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { BASE_API } from "@/api/api.js"

import print from "print-js"
var _ = require("lodash")

import {
  claimInsert,
  authupload,
  insertSelected,
  findInfoByUserId,
  findInvoiceNumber,
  findInfoByUserIds,
} from "@/api/add.js"
import { claimVerifyList, claimDetail, claimVerifyTo } from "@/api/confirm.js"
import {
  claimList,
  listExcel,
  detail,
  claimdelete,
  claimFindReceipt,
  claimSubmitUpdate,
  updateClaimData,
} from "@/api/list.js"
import { selected } from "@/api/staffadd.js"
export default {
  name: "list",
  inject: ["reload"],
  data() {
    return {
      uname: "",
      ifShow: false,
      roleId: localStorage.roleId,
      uploadLoading: false,
      fileListInfor: [],
      hospitalArr: [],
      twoDictIdArr: [],
      reviewedTime: "",
      reviewedOrder: "",
      Reviewed: false,
      pickerOptions: {
        disabledDate(date) {
          // 如果没有后面的-8.64e7就是不可以选择今天的
          return date.getTime() > Date.now()
        },
      },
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
      totalClaimMoney: 0,
      beneficiaryArr: [
        { label: "受益人", prop: "name" },
        { label: "证件号", prop: "paperNumber" },
        { label: "银行卡号", prop: "bankNumber" },
        { label: "受益人关系", prop: "bfRelation" },
        { label: "受益比例(%)", prop: "bfProp" },
        { label: "预计理赔金额", prop: "bfMoney" },
      ],
      isLoading: false,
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
      hospitaltypeArr: [],
      paperDictId: [],
      bankDictIdArr: [],
      dictIdArr: [],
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
      applicantform: {
        isSelf: false,
        applyName: "",
        relation: "",
        bfRelation: "",
      },
      isDialogVisible: false,
      isTwoDictId: false,
      isHospitalType: false,
      hosDictId: false,
      isChildName: false,
      isDateNums: false,
      isMonthNums: false,
      isUserMoney: false,
      objDict: {},
      objBen: {},
      objBen1: {},
      twoDictIdArrShow: {},
      tableHeight: "",
      inforClim: [],
      inforClimeing: [],
      listLoading: false,
      excelLoading: false,
      isShow: false,
      userTable: [],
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
      form1: {
        pageSize: 10,
        pageBegin: 1,
        currentPage: 1,
      },
      searchform: {
        keyWords: "",
        orderId: "",
        userId: "",
        telephone: "",
        type: "",
      },
      invflag: true,
      toName: "",
      gender: "",
      name: "",
      employeeType: "",
      count: 400,
      dialogform: {
        orderId: "",
        userId: "",
        telephone: "",
      },
      infor: {
        employeeType: "",
        gender: "",
        employee: "",
        dayNums: "",
        name: "",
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
        userMoney: "",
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
      beneficiaryData: [],
      workerInfor: [],
      Reimbursement: [],
      columns: [
        // { label: "发票日期", prop: "invoiceDate" },
        { label: "发票名称", prop: "invoiceName" },
        { label: "发票编号", prop: "invoiceNumber" },
        // { label: "类型", prop: "dictId" },
        { label: "金额", prop: "money" },
        { label: "预计理赔金额", prop: "claimMoney" },
        { label: "个人自理", prop: "userMoney" },
        { label: "统筹支付", prop: "medicalMoney" },
        // { label: "自付比例(%)", prop: "bfProp" },
        { label: "备注", prop: "remark" },
      ],
      leiJiMoney: [],
      multipleSelection: [],
      userImage: [],
      proveImage: [],
      oldproveImage: "",
      proveImage2: "",
      claimImage: [],
      invoiceImage: [],
      benefit: [],
      benefitColumns: [
        // { label: "受益人", prop: "name" },
        // { label: "证件类型", prop: "paperDictId" },
        // { label: "银行名称", prop: "bankDictId" },
        { label: "银行卡号", prop: "bankNumber" },

        { label: "受益人关系", prop: "bfRelation" },
        { label: "预计理赔金额", prop: "bfMoney" },
        { label: "受益比例(%)", prop: "bfProp" },
      ],
      checkArr: [
        { label: "理赔单号", ischeack: true },
        { label: "员工姓名", ischeack: true },
        { label: "手机号", ischeack: true },
      ],
    }
  },
  created() {
    this.claimList()
    this.show()
    // console.log(this.roleId)
  },
  computed: {
    reName() {
      return localStorage.name
    },
  },
  methods: {
    changeDate(data) {
      // console.log(data);
      // let newDate = data;
      this.updateClaimData(data)
    },
    updateClaimData(data) {
      let params = {
        orderId: this.dialogform.orderId,
        invoiceNumber: data.invoiceNumber,
        invoiceDate: data.invoiceDate,
      }
      updateClaimData(params).then(({ data }) => {
        // console.log(data, "xiugai");
        if (data.code == 200) {
          this.$message({
            type: "success",
            message: data.msg,
          })
        } else {
          this.$message({
            type: "error",
            message: data.msg,
          })
        }
      })
    },
    show() {
      if (localStorage.roleId == 4) {
        this.ifShow = false
      } else {
        this.ifShow = true
      }
    },
    changeTwoDictID(val) {
      console.log(val, 32131, val == "89" || val == "90")
      this.selected2(val)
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
    findInfoByUserIds() {
      findInfoByUserIds(this.searchform.userId).then((res) => {
        // console.log(res)
        this.leiJiMoney = res.data.data
      })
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
    claimVerifyTo(data) {
      let params = {
        orderIds: data,
        updateUser: localStorage.name,
      }
      console.log(params)
      claimVerifyTo(params).then((res) => {
        console.log(res)
        if (res.data.code == 200) {
          this.$message({
            message: "操作成功",
            type: "success",
          })
          this.claimList()
        }
      })
    },
    handleSelectionChange(val) {
      this.multipleSelection = val
      console.log(this.multipleSelection)
    },
    submitUpload() {
      if (this.fileListInfor.length == 0) {
        this.$message({
          type: "warn",
          message: "请选择需要上传的文件!",
        })
      } else {
        this.authupload()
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
            this.proveImage2 = ""
          } else {
            this.proveImage2 = res.data.data.join(",")
            let picture = res.data.data
            let p = []
            picture.forEach((e) => {
              if (e.length < 50) {
                e = BASE_API + "/file/" + e
                p.push(e)
              } else {
                p.push(e)
              }
            })
            this.proveImage = p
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
    claimDetail(data) {
      claimDetail(data).then((res) => {
        console.log(res)
        this.searchform.orderId = res.data.data.orderId
        this.searchform.userId = res.data.data.userId
        this.searchform.telephone = res.data.data.telephone
        this.CompensationData = res.data.data.claimDataList
        this.beneficiaryData = res.data.data.claimToDataList
        this.form.receipt = res.data.data.claimDataList[0].receipt
        // console.log(res.data.data.proveImage,"t")
        if (res.data.data.proveImage.length > 0) {
          let p = []
          this.proveImage = res.data.data.proveImage.split(",")
          this.oldproveImage = res.data.data.proveImage
          this.proveImage.forEach((e) => {
            if (e.length < 50) {
              e = BASE_API + "/file/" + e
              p.push(e)
            } else {
              p.push(e)
            }
          })
          this.proveImage = p
          console.log(this.proveImage, "s")
        }
        console.log(this.CompensationData, "shuzu")
        this.applicantform.applyName = res.data.data.name
        this.applicantform.relation = res.data.data.relation

        // console.log(this.beneficiaryform.collectType,this.beneficiaryform.bankNumber,this.beneficiaryform.bankDictId)
        if (this.applicantform.relation == "本人") {
          this.applicantform.isSelf = true
        }
        // console.log(this.applicantform.bfRelation);
        if (res.data.data.claimToDataList.length == 0) {
          this.applicantform.bfRelation = ""
        } else {
          this.applicantform.bfRelation =
            res.data.data.claimToDataList[0].bfRelation
        }

        this.findInfoByUserId()
      })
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
    findInfoByUserId() {
      findInfoByUserId(this.searchform.userId).then((res) => {
        // console.log(res)
        this.selected2(res.data.data.dictId)
        if (res.data.data.remark == "老人70以上") {
          this.isSeventy = true
        } else {
          this.isSeventy = false
        }
        this.infor.employeeType = res.data.data.dictId
        this.inforClim = res.data.data.claimList
        this.infor.name = res.data.data.name
        this.uname = this.infor.name
        this.infor.gender = res.data.data.gender
        this.infor.employee = res.data.data.dictType
        this.infor.employeeType = res.data.data.dictId
      })
    },
    dialogClose() {
      this.$refs.searchforms.resetFields()
      this.$refs.searchform.resetFields()
      this.proveImage = []
      this.Reimbursement = []
      this.benefit = []
    },
    dialogClose1() {
      this.$refs.searchform1.resetFields()
      this.$refs.formCom.resetFields()
      this.$refs.formBen.resetFields()
    },
    selected(data) {
      selected(data).then((res) => {
        if (
          data == "34" ||
          data == "74" ||
          data == "2" ||
          data == "9" ||
          data == "97" ||
          data == "100"
        ) {
          this.objDict = res.data.data
        } else if (data == "10") {
          this.objBen = res.data.data
        } else if (data == "14") {
          this.objBen1 = res.data.data
        }
      })
    },
    selected2(data) {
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
    searchList() {
      this.form1.pageBegin = 1
      this.form1.currentPage = 1
      this.claimList()
    },
    billPrintClick() {
      // const style = '@page {margin:0 10mm};'//打印时去掉眉页眉尾
      //打印为什么要去掉眉页眉尾？因为眉页title时打印当前页面的title，相当于是获取html中title标签里面的内容，但是比如我打印的内容只是一个弹框里面的内容，是没有title的，这时候就会出现undefined，为了避免出现这种情况，就可以隐藏眉页眉尾
      printJS({
        printable: "printId", // 标签元素id
        type: "html",
        header: "",
        targetStyles: ["*"],
        // style
      })
    },
    claimList() {
      this.listLoading = true
      claimList(
        this.form1.pageBegin,
        this.form1.pageSize,
        "",
        this.searchform.keyWords,
        this.searchform.type || ""
      ).then((res) => {
        this.listLoading = false
        if (res.data.code == 200) {
          this.userTable = res.data.data.data
          this.count = res.data.data.count
        }
      })
    },
    del(data) {
      console.log(data)
      this.$confirm("此操作将永久删除该文件, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          let params = {
            orderId: data.orderId,
          }
          claimdelete(params).then((res) => {
            if (res.data.code == 200) {
              this.$message({
                type: "success",
                message: "删除成功!",
              })
              this.claimList()
            } else {
              this.$message({
                type: "error",
                message: "删除失败!",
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
    del1(data) {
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
    listExcel() {
      this.excelLoading = true
      listExcel(
        this.form1.pageBegin,
        this.form1.pageSize,
        "",
        this.searchform.keyWords
      ).then((res) => {
        this.excelLoading = false
        const link = document.createElement("a")
        let blob = new Blob([res.data], {
          type: "application/vnd.ms-excel",
        })
        link.style.display = "none"
        link.href = URL.createObjectURL(blob)
        link.download = "理赔列表.xls"
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      })
    },
    handleSizeChange(val) {
      this.form1.pageSize = val
      this.form1.pageBegin = 1
      this.form1.currentPage = 1
      this.claimList()
    },
    handleCurrentChange(val) {
      this.form1.pageBegin = val
      this.claimList()
    },
    editUser(data) {
      this.isShow = true
      this.selected("14")
      this.selected("10")
      detail(data.orderId).then((res) => {
        this.selected(res.data.data.employeeId ? res.data.data.employeeId : "")
        let obj = {
          invoiceDate: res.data.data.invoiceDate,
          invoiceName: res.data.data.invoiceName,
          invoiceNumber: res.data.data.invoiceNumber,
          dictId: res.data.data.dictId,
          money: res.data.data.money,
          userMoney: res.data.data.userMoney,
          medicalMoney: res.data.data.medicalMoney,
          zfProp: +res.data.data.userMoney / +res.data.data.money,
          remark: res.data.data.remark,
        }

        // let flag = this.Reimbursement.find((e) => {
        //   return e.invoiceNumber == obj.invoiceNumber;
        // });
        // if (!flag) {
        //   this.Reimbursement.push(obj);
        // }
        this.Reimbursement = res.data.data.claimDataList
        let obj2 = {
          toName: res.data.data.toName,
          paperType: res.data.data.paperType,
          bankType: res.data.data.bankType,
          bankNumber: res.data.data.bankNumber,
          bfRelation: res.data.data.bfRelation,
          bfProp: res.data.data.bfProp,
        }
        // let pos = this.benefit.find((e) => {
        //   return e.toName == obj2.toName;
        // });
        // if (!pos) {
        //   this.benefit.push(obj2);
        // }
        this.benefit = res.data.data.claimToDataList
        this.inforClimeing = []
        res.data.data.mapList.forEach((e) => {
          if (e.two.length == 0) {
            this.inforClimeing.push(e)
          } else {
            if (e.two[0].dictId == "") {
              this.inforClimeing.push(e)
            } else {
              e.two.forEach((i) => {
                this.inforClimeing.push(i)
              })
            }
          }
        })
        console.log(this.inforClimeing, "sss")
        this.inforClim = res.data.data.mapList
        if (res.data.data.proveImage) {
          let p = []
          this.proveImage = res.data.data.proveImage.split(",")
          this.proveImage.forEach((e) => {
            if (e.length < 50) {
              e = BASE_API + "/file/" + e
              p.push(e)
            } else {
              p.push(e)
            }
          })
          this.proveImage = p
          console.log(this.proveImage, "修改后")
        }

        // console.log(this.proveImage, "zhaopian");
        this.dialogform.orderId = res.data.data.orderId
        this.dialogform.userId = res.data.data.userId
        this.dialogform.telephone = res.data.data.telephone
        this.name = res.data.data.name
        this.toName = res.data.data.toName
        this.employeeType = res.data.data.employeeType
      })
    },
    edit(data) {
      this.claimDetail(data.orderId)
      this.operator = data.operator

      this.isDialogVisible = true
      this.selected2("10")
      this.selected2("14")
    },
    reviewed() {
      if (this.multipleSelection.length == 0) {
        this.$message({
          type: "error",
          message: "请选择需要审核的数据",
        })
        return
      } else {
        this.reviewedOrder = this.multipleSelection[0].orderId
        this.Reviewed = true
        console.log(this.reviewedOrder)
      }
      this.claimFindReceipt(this.reviewedOrder)
    },
    reviewedClose() {
      this.Reviewed = false
      this.reviewedOrder = ""
      this.reviewedTime = ""
    },
    claimSubmitUpdate() {
      claimSubmitUpdate({
        orderId: this.reviewedOrder,
        updateDate: this.reviewedTime,
      }).then((res) => {
        if (res.data.code == 200) {
          this.$message({
            type: "success",
            message: res.data.msg,
          })
          this.Reviewed = false
        } else {
          this.$message({
            type: "error",
            message: res.data.msg,
          })
        }
      })
    },
    tijiao() {
      this.$confirm("确认提交, 是否继续?", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.claimSubmitUpdate()
        })
        .catch(() => {
          this.$message({
            type: "info",
            message: "已取消提交",
          })
        })
    },
    claimFindReceipt(data) {
      claimFindReceipt(data).then((res) => {
        this.reviewedTime = res.data.data.updateDate
      })
    },
    submitDown() {
      this.tijiao()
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
      this.selected2(val)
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
    findInvoiceNumber() {
      findInvoiceNumber(this.form.invoiceNumber).then((res) => {
        this.invflag = res.data.data
      })
    },
    changeMoney: _.debounce(function () {
      this.form.medicalMoney =
        +this.form.money - +(this.form.userMoney ? this.form.userMoney : 0)
      this.form.medicalMoney = this.form.medicalMoney.toFixed(2)
    }, 500),
    changeUserMoney: _.debounce(function () {
      this.form.medicalMoney =
        +(this.form.money ? this.form.money : 0) - +this.form.userMoney
      this.form.medicalMoney = this.form.medicalMoney.toFixed(2)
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
                if (!this.isSeventy) {
                  if (usedMoneyfirst.length == 0) {
                    if (usedInputMoneyfirst.length == 0) {
                      if (
                        this.form.hosDictId == "93" ||
                        this.form.hosDictId == "94" ||
                        this.form.hosDictId == "101" ||
                        this.form.hosDictId == "102"
                      ) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - 1000) * 0.65
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - 1000) * 0.5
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
                        this.form.claimMoney =
                          (+this.form.medicalMoney - 1000) * 0.7
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - 1000) * 0.6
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
                let usedMoney = []
                const usedInputMoneyfirst = this.CompensationData.filter(
                  (e) => {
                    return e.dictId == "84"
                  }
                )

                //  console.log(usedMoney,'erji');
                if (!this.isSeventy) {
                  if (usedMoneyfirst.length == 0) {
                    if (usedInputMoneyfirst.length == 0) {
                      if (
                        this.form.hosDictId == "95" ||
                        this.form.hosDictId == "96" ||
                        this.form.hosDictId == "104" ||
                        this.form.hosDictId == "105"
                      ) {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - 800) * 0.65
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - 800) * 0.5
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
                        this.form.claimMoney =
                          (+this.form.medicalMoney - 600) * 0.7
                        this.form.claimMoney = this.form.claimMoney.toFixed(2)
                      } else {
                        this.form.claimMoney =
                          (+this.form.medicalMoney - 600) * 0.6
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
              console.log(sum, "leiji")
              // sum = sum <=4000 ? sum : 4000;
              console.log(usedMoney.length)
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
                        0.9 +
                      (4000 - +usedMoney[0].money - +sum)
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
                  if (+this.form.claimMoney + +sum <= 3000.0) {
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
              this.form.claimMoney = this.form.claimMoney.toFixed(2)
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
                if (+usedMoney[0].money + sum >= 450.0) {
                  flag2 = false
                }
                usedMoney2 = +usedMoney[0].money + +sum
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
    changePaperDictId(val) {
      // console.log(this.objBen);
      if (val == "17") {
        this.beneficiaryform.paperNumber = this.searchform.userId
        this.beneficiaryform.name = this.infor.name
        this.beneficiaryform.bfRelation = "本人"
      }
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
    async addBeneficiaryData() {
      const r = await this.$refs.formBen.validate().catch(() => {})
      let flag = true
      this.beneficiaryData.forEach((e) => {
        if (e.paperNumber == this.beneficiaryform.paperNumber) {
          flag = false
        }
      })
      let a = 0
      for (let i = 0; i < this.CompensationData.length; i++) {
        a += +this.CompensationData[i].claimMoney
      }
      this.totalClaimMoney = a.toFixed(2)
      console.log(this.totalClaimMoney, "zongji")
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
    async claimInsert() {
      const r = await this.$refs.searchform1.validate().catch(() => {})
      if (r) {
        let proveImages = this.proveImage.join(",")
        if (this.proveImage2 == "") {
          this.proveImage2 = this.oldproveImage
        }
        let params = {
          type: "old",
          applyName: this.applicantform.applyName,
          claimDataList: this.CompensationData,
          claimToDataList: this.beneficiaryData,
          claimImage: "",
          invoiceImage: "",
          orderId: this.searchform.orderId,
          proveImage: this.proveImage2,
          relation: this.applicantform.relation,
          bfRelation: this.applicantform.bfRelation,
          remark: "",
          telephone: this.searchform.telephone,
          userId: this.searchform.userId,
          userImage: "",
          operator: this.operator,
          uname: this.uname,
        }
        claimInsert(params).then((res) => {
          if (res.data.code == 200) {
            this.$message({
              type: "success",
              message: "保存成功",
            })
            this.reload()
            this.totalClaimMoney = 0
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
.addBox {
  // position: relative;
  // transform: translate(0);
  // height: 100%;
  // transform: translate(0, 0);
  .cardBox {
    width: 95%;
    margin: 10px auto;
    .head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .head-left {
        .el-form {
          display: flex;
          align-items: center;
        }
      }
    }
  }
  .el-dialog {
    .cardBox {
      .views {
        .viewer-container {
          z-index: 100000 !important
          ;
        }
      }
    }
  }
  .listDialog {
    // position: absolute;
    position: fixed;
    top: 95px;
    bottom: 0;
    right: 0;
    left: 200px;
  }
}
table {
  width: 700px;
  // 下面设置表格整体的边框，左上
  border-top: 1px solid #e8eaec;
  border-left: 1px solid #e8eaec;
  tr {
    width: 100%;
    height: 40px; //每一行高度
    td {
      width: 20%; // 因为我的一行分了五个，所以是20%
      // 下面设置每个格子边框，右下
      border-right: 1px solid #e8eaec;
      border-bottom: 1px solid #e8eaec;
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
