<template>
  <div>
    <el-card shadow="always" :body-style="{ padding: '20px' }">
      <div class="top">
        <div style="">轮播图上传</div>
        <el-divider></el-divider>
        <div>正在使用的轮播图</div>
        <el-upload
          :action="uploadUrl"
          list-type="picture-card"
          :on-preview="handlePictureCardPreview"
          :on-remove="handleRemove"
          :file-list="fileList"
          :on-success="handleUploadSuccess"
          :on-error="handleUploadError"
        >
          <i class="el-icon-plus"></i>
        </el-upload>
        <el-dialog :visible.sync="dialogVisible">
          <img width="100%" :src="dialogImageUrl" alt="" />
        </el-dialog>
      </div>
    </el-card>

    <el-card shadow="always" :body-style="{ padding: '20px' }">
      <div class="top">
        <div style="">理赔政策上传</div>
        <el-divider></el-divider>
        <div></div>
        <el-upload
          class="upload-demo"
          action="#"
          :on-change="handleChangeLpzc"
          :file-list="fileListLpzc"
          accept=".pdf"
          :on-remove="handleRemoveLpzc"
          :on-success="handleUploadSuccessLpzc"
          :http-request="httpRequestLpzc"
        >
          <el-button size="small" type="primary">点击上传</el-button>
          <div slot="tip" class="el-upload__tip">只能上传pdf文件</div>
        </el-upload>
      </div>
    </el-card>

    <el-card shadow="always" :body-style="{ padding: '20px' }">
      <div class="top">
        <div style="">公告文件上传</div>
        <el-divider></el-divider>
        <div></div>
        <el-upload
          class="upload-demo"
          action="#"
          :before-upload="beforeUploadGg"
          :on-change="handleChange"
          :file-list="fileListGg"
          accept=".pdf"
          :on-remove="handleRemoveGg"
          :on-success="handleUploadSuccessGg"
          :http-request="httpRequestGg"
        >
          <el-button size="small" type="primary">点击上传</el-button>
          <div slot="tip" class="el-upload__tip">只能上传pdf文件</div>
        </el-upload>
      </div>
    </el-card>
  </div>
</template>

<script>
import { appImgs, delAppImg, uploadPdf, pdfImgs } from "@/api/setting"
import { BASE_API } from "@/api/api.js"

export default {
  name: "lbtSetting",
  data() {
    return {
      uploadUrl: process.env.VUE_APP_BASE_API + "/vx/uploadApp",
      uploadPdfUrl: process.env.VUE_APP_BASE_API + "/auth/uploadPdf",
      dialogVisible: false,
      dialogImageUrl: "",
      fileList: [],
      fileListGg: [],
      fileListLpzc: [],
    }
  },
  created() {
    this.getLbt()
  },

  methods: {
    handleUploadSuccess(response, file, fileList) {
      if (response && response.code === 200) {
        this.$message.success("上传成功")
        this.fileList = fileList
      } else {
        this.$message.error(response?.message || "上传失败")
        // 移除失败的文件
        this.fileList = fileList.filter((item) => item.uid !== file.uid)
      }
    },
    // handleUploadSuccessLpzc(response, file, fileList) {
    //   if (response && response.code === 200) {
    //     this.$message.success("上传成功")
    //     this.fileListLpzc = fileList
    //   } else {
    //     this.$message.error(response?.message || "上传失败")
    //     // 移除失败的文件
    //     this.fileListLpzc = fileList.filter((item) => item.uid !== file.uid)
    //   }
    // },
    // handleUploadSuccessGg(response, file, fileList) {
    //   if (response && response.code === 200) {
    //     this.$message.success("上传成功")
    //     this.fileListGg = fileList
    //   } else {
    //     this.$message.error(response?.message || "上传失败")
    //     // 移除失败的文件
    //     this.fileListGg = fileList.filter((item) => item.uid !== file.uid)
    //   }
    // },
    // 上传失败处理
    handleUploadError(error, file, fileList) {
      this.$message.error("上传失败，请重试")
      console.error("Upload error:", error)
    },
    getLbt() {
      appImgs().then(({ data }) => {
        if (data && data.code === 200) {
          this.fileList = data.data.map((e) => {
            if (e.name.length < 50) {
              return { url: BASE_API + "/file/" + e.name, name: e.name }
            } else {
              return { url: e.name, name: e.name }
            }
          })
          console.log(this.fileList)
        } else {
          this.fileList = []
          this.$message.error("获取轮播图失败")
        }
      })
    },
    handleRemove(file, fileList) {
      console.log(file, fileList)
      delAppImg({ name: file.name }).then(({ data }) => {
        if (data && data.code === 200) {
          this.$message.success("删除成功")
          //删除掉fileList中对应name的元素
          this.fileList = this.fileList.filter(
            (item) => item.name !== file.name
          )
        } else {
          this.$message.error("删除失败")
        }
      })
    },
    handleRemoveLpzc(file, fileList) {},
    handleRemoveGg(file, fileList) {},
    handlePictureCardPreview(file) {
      this.dialogImageUrl = file.url
      this.dialogVisible = true
    },

    handleChangeGg(file, fileList) {
      // let formData = new FormData()
      // this.fileListGg.forEach((file) => {
      //   formData.append("file", file.raw) //文件
      // })
    },
    httpRequestGg(options) {
      let formData = new FormData()

      formData.append("file", options.file)
      uploadPdf(formData, "2").then((res) => {
        // console.log(res)
        if (res.data.code === 200) {
          this.$message.success("上传成功")
          this.getpdfImgs("2")
        } else {
          this.$message.error(res.data.msg)
        }
      })
    },
    httpRequestLpzc(options) {
      let formData = new FormData()

      formData.append("file", options.file)
      uploadPdf(formData, "1").then((res) => {
        // console.log(res)
        if (res.data.code === 200) {
          this.$message.success("上传成功")
          this.getpdfImgs("1")
        } else {
          this.$message.error(res.data.msg)
        }
      })
    },
    getpdfImgs(type) {
      pdfImgs(type).then((res) => {
        console.log(res, "123")
      })
    },
  },
}
</script>

<style scoped>
.el-card {
  margin: 10px;
}
</style>
