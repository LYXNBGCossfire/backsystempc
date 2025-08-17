<template>
  <el-card
    shadow="always"
    :body-style="{ padding: '20px' }"
    class="cardStyle"
    v-loading="isloading"
    element-loading-text="正在上传"
    element-loading-spinner="el-icon-loading"
    element-loading-background="rgba(0, 0, 0, 0.8)"
  >
    <div slot="header">
      <span>自动录入</span>
    </div>
    <el-upload
      class="upload-demo"
      action="#"
      :on-remove="handleRemove"
      :before-remove="beforeRemove"
      :before-upload="beforeUpload"
      :on-exceed="handleExceed"
      :file-list="fileListExcel"
      accept=".xls,.xlsx"
    >
      <el-button size="small" type="primary">Excel文件上传</el-button>
      <!-- <div slot="tip" class="el-upload__tip">
        只能上传jpg/png文件，且不超过500kb
      </div> -->
    </el-upload>
    <el-upload
      class="upload-demo"
      action="#"
      :on-remove="handleRemove"
      :before-remove="beforeRemove"
      :before-upload="beforeUploadZip"
      :file-list="fileListPicture"
    >
      <el-button size="small" type="success">图片上传</el-button>
      <!-- <div slot="tip" class="el-upload__tip">
        只能上传jpg/png文件，且不超过500kb
      </div> -->
    </el-upload>
  </el-card>
</template>

<script>
import { uploadExcel, uploadZip } from "@/api/autoUpload.js"
export default {
  name: "autoUpload",
  data() {
    return {
      fileListExcel: [],
      fileListPicture: [],
      upJson: [],
      isloading: false,
    }
  },
  methods: {
    handleRemove(file, fileList) {
      console.log(file, fileList, 1)
    },
    handlePreview(file) {
      console.log(file, 2)
    },
    handleExceed(files, fileList) {
      this.$message.warning(
        `当前限制选择 3 个文件，本次选择了 ${files.length} 个文件，共选择了 ${
          files.length + fileListExcel.length
        } 个文件`
      )
    },
    beforeRemove(file, fileList) {
      return this.$confirm(`确定移除 ${file.name}？`)
    },
    // file2Xce(file) {
    //   return new Promise(function (resolve, reject) {
    //     const reader = new FileReader();
    //     // console.log(reader)
    //     reader.onload = function (e) {
    //       const data = e.target.result;
    //       // console.log(data)
    //       // console.log(XLSX)
    //       this.wb = XLSX.read(data, {
    //         type: "binary",
    //       });
    //       console.log(this.wb)
    //       const result = [];
    //       this.wb.SheetNames.forEach((sheetName) => {
    //         // console.log(sheetName,'2323')
    //         result.push({
    //           sheetName: sheetName,
    //           sheet: XLSX.utils.sheet_to_json(this.wb.Sheets[sheetName],{
    //             defval:'',
    //           }),
    //         });
    //       });
    //       // console.log("解析")
    //       // console.log(result[0],123);
    //       let a = result[0].sheet;
    //       // console.log(a)
    //       // this.tableData = a;
    //       this.upJson = a;
    //       // console.log(this.tableData, "表格数据");
    //       resolve(result);
    //     };

    //     reader.readAsBinaryString(file);
    //     this.changeKey(this.upJson,[
    //       'applyName',
    //       ''
    //     ])
    //   });
    // },
    beforeUpload(file) {
      // this.file2Xce(file)
      let formData = new FormData()
      // console.log(file);
      formData.append("file", file) //文件
      // console.log(formData);
      this.uploadExcel(formData, localStorage.name)
    },
    uploadExcel(data, username) {
      this.isloading = true
      uploadExcel(data, username).then(({ data }) => {
        console.log(data, "excel")
        this.isloading = false
        if (data.code == 200) {
          this.$message({
            type: "success",
            message: data.msg,
          })
        } else {
          this.$message({
            type: "error",
            message: "上传失败",
          })
        }
      })
    },
    uploadZip(data, username) {
      this.isloading = true
      uploadZip(data, username).then(({ data }) => {
        console.log(data, "zip")
        this.isloading = false
        if (data.code == 200) {
          this.$message({
            type: "success",
            message: data.msg,
          })
        } else {
          this.$message({
            type: "error",
            message: "上传失败",
          })
        }
      })
    },
    beforeUploadZip(file) {
      console.log(file)
      let formData = new FormData()
      console.log(file)
      formData.append("file", file) //文件
      console.log(formData)
      this.uploadZip(formData, localStorage.name)
    },
    changeKey(arr, key) {
      //更改数组属性
      let newArr = []
      arr.forEach((item, index) => {
        let newObj = {}
        for (let i = 0; i < key.length; i++) {
          newObj[key[i]] = item[Object.keys(item)[i]]
        }
        newArr.push(newObj)
      })
      // console.log(newArr);
      return newArr
    },
  },
}
</script>

<style lang="scss" scoped>
.el-card {
  width: 95%;
  margin: 10px auto;
  overflow: auto;
  ::v-deep .el-card__body {
    display: flex;
    .el-upload {
      .el-button--success {
        margin-left: 20px;
      }
    }
  }
}
</style>
