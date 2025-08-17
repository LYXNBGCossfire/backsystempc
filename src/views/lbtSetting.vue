<template>
  <el-card shadow="always" :body-style="{ padding: '20px' }">
    <div class="top">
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
</template>

<script>
import { appImgs, delAppImg } from "@/api/setting"
import { BASE_API } from "@/api/api.js"

export default {
  name: "lbtSetting",
  data() {
    return {
      uploadUrl: process.env.VUE_APP_BASE_API + "/vx/uploadApp",

      dialogVisible: false,
      dialogImageUrl: "",
      fileList: [],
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
    handlePictureCardPreview(file) {
      this.dialogImageUrl = file.url
      this.dialogVisible = true
    },
  },
}
</script>

<style scoped>
.el-card {
  margin: 10px;
}
</style>
