<template>
  <div class="pagination-content">
    <el-pagination
      @current-change="handleCurrentChange"
      @size-change="changeSize"
      :current-page="currentPage"
      :page-sizes="[10,20,50,100]"
      :page-size = "pageSize"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total"
    ></el-pagination>
  </div>
</template>
<script>
export default {
  name:"pagination",
  props: {
    total: {
      type: Number,
      default: 200
    },
    currentPage: {
      type: Number,
      default: 1
    },
    pageSize:{
      type: Number,
      default: 20
    },
    sendCurrentPage:{
      type:Function
    },
    sendCurentSize:{
      type:Function
    },
  },
  methods: {
    handleCurrentChange(val) {
      this.$emit("sendCurrentPage", val);
    },
    changeSize(val){
      this.$emit("sendCurentSize", val);
    }
  }
};
</script>

<style scoped lang="less">
.pagination-content {
  // text-align: right;
  // margin-right: 50px;
  margin-top: 10px;
  margin-left: 10px;
}
</style>