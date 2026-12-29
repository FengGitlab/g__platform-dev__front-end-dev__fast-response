<template>
  <div v-if="totalPages" class="pageable">
    <button :title="0" @click="onPageClick(0)">
      <i class="fa fa-angle-double-left"></i>
    </button>
    <button
      class="page-button"
      v-for="page of pages"
      :key="page"
      @click="onPageClick(page)"
      :class="{'active': pageNumber == page}"
    >{{ page + 1 }}</button>
    <button :title="totalPages" @click="onPageClick(totalPages - 1)">
      <i class="fa fa-angle-double-right"></i>
    </button>
  </div>
</template>

<script>
import "font-awesome/css/font-awesome.min.css";

export default {
  name: "Pageable",
  props: ["pageNumber", "totalPages"],
  methods: {
    onPageClick(pageNumber) {
      this.$emit("change", pageNumber);
    }
  },
  computed: {
    pages() {
      // 计算总长度为9个的分页按钮
      let pageNumber = this.pageNumber;
      let totalPages = this.totalPages;
      if (isNaN(pageNumber) || pageNumber < 0) {
        pageNumber = 0;
      }
      if (isNaN(totalPages) || totalPages < 0) {
        totalPages = 0;
      }
      let maxPrevLen = pageNumber;
      let maxNextLen = totalPages - pageNumber - 1;
      let start;
      let end;
      if (maxPrevLen + maxNextLen <= 9) {
        start = 0;
        end = totalPages - 1;
      } else if (maxPrevLen <= 4 && maxNextLen > 4) {
        start = pageNumber - maxPrevLen;
        end = pageNumber + 8 - maxPrevLen;
        if (end >= totalPages) {
          end = totalPages - 1;
        }
      } else if (maxPrevLen > 4 && maxNextLen <= 4) {
        start = pageNumber - 8 + maxNextLen;
        end = pageNumber + maxNextLen;
        if (start <= 0) {
          start = 0;
        }
      } else {
        start = pageNumber - 4;
        end = pageNumber + 4;
      }
      let pageArray = [];
      for (let i = start; i <= end; i++) {
        pageArray.push(i);
      }
      return pageArray;
    }
  }
};
</script>

<style scoped>
.pageable {
  display: inline-block;
  overflow: hidden;
}

.pageable button {
  display: inline-block;
  text-align: center;
  min-width: 30px;
  height: 30px;
  line-height: 30px;
  outline: none;
  cursor: pointer;
  border: none;
  border-radius: 2px;
  background: none;
}

.pageable button.active {
  background-color: #ddd;
}

.pageable button .fa {
  line-height: 30px;
}
</style>