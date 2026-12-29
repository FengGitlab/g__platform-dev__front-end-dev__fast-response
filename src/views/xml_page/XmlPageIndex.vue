<template>
  <div class="xml-page">
    <ScrollView class="xml-menu">
      <div class="xml-menu-logo">Orbita Fast Response</div>
      <div
        class="xml-menu-item"
        v-for="menuItem of menuItems"
        :key="menuItem.name"
        @click="onMenuClick(menuItem.name)"
        :class="{'active': activeMenu == menuItem.name}"
      >{{ menuItem.label }}</div>
      <div class="xml-menu-tools">
        <button
          class="cron-stat-button"
          :title="cronEnabled ? '暂停' : '开始'"
          @click="onCronStatClick"
        >
          <i class="fa fa-fw" :class="cronEnabled ? 'fa-pause' : 'fa-play'"></i>
        </button>
      </div>
    </ScrollView>
    <div class="xml-table">
      <div class="table-tool">
        <Pageable
          :pageNumber="tableData.pageNumber"
          :totalPages="tableData.totalPages"
          @change="onPageChange"
        />
        <button v-if="activeMenu == 'NetRetireStat'" class="new-retire-button" title="新增" @click="onNewRetireFormClick">
          <i class="fa fa-fw fa-plus-square-o"></i>
        </button>
      </div>
      <div class="table-head">
        <div class="table-cell" style="flex: 1">#</div>
        <div
          class="table-head-cell"
          v-for="tableCol of tableCols"
          :key="tableCol.name"
          :style="{flex: tableCol.width}"
        >{{ tableCol.label }}</div>
        <div class="table-head-cell" style="flex: 2">操作</div>
      </div>
      <ScrollView class="table-body">
        <div
          class="table-row"
          v-for="(model, index) of tableData.content"
          :key="model.id"
          :class="{'gray-row': index % 2 != 0}"
        >
          <div class="table-cell" style="flex: 1">{{ index + 1 }}</div>
          <div
            class="table-cell"
            v-for="tableCol of tableCols"
            :key="tableCol.name"
            :style="{flex: tableCol.width}"
          >{{ tableCol.value(model) }}</div>
          <div class="table-cell" style="flex: 2">
            <button
              class="table-button"
              title="查看文件"
              @click="requestFile(activeMenu, model.id); fileViewName = model.data"
            >
              <i class="fa fa-fw fa-eye"></i>
            </button>
          </div>
        </div>
      </ScrollView>
    </div>
    <div v-if="!util.isBlank(fileView)" class="file-viewer">
      <button class="file-viewer-close-button" @click="fileView = ''; fileViewName = ''">
        <i class="fa fa-fw fa-close"></i>
      </button>
      <div class="file-viewer-title">{{ fileViewName }}</div>
      <ScrollView class="file-viewer-content">{{ fileView }}</ScrollView>
    </div>
    <NetRetireForm ref="netRetireForm" @ok="onMenuClick('NetRetireStat')"/>
  </div>
</template>

<script>
import axios from "axios";
import ScrollView from "vue-custom-scrollbar";
import Pageable from "@/components/common/Pageable.vue";
import NetRetireForm from "@/components/xml_page/NetRetireForm.vue";
import urls from "@/assets/js/urls";
import util from "@/assets/js/util";

export default {
  name: "XmlPageIndex",
  components: {
    ScrollView,
    Pageable,
    NetRetireForm
  },
  mounted() {
    this.requestPage(
      this.activeMenu,
      this.tableData.pageNumber,
      this.tableData.pageSize
    );
    this.requestCronStat();
  },
  data() {
    return {
      util: util,
      activeMenu: "SatUsePlan",
      menuItems: [
        {
          label: "卫星使用计划",
          name: "SatUsePlan"
        },
        {
          label: "卫星空闲窗口",
          name: "SatIdleWindow"
        },
        {
          label: "卫星可用窗口",
          name: "SatAvailWindow"
        },
        {
          label: "站网使用计划",
          name: "NetUsePlan"
        },
        {
          label: "站网空闲窗口",
          name: "NetIdleWindow"
        },
        {
          label: "站网退网状态",
          name: "NetRetireStat"
        }
      ],
      tableCols: [
        {
          label: "时间",
          name: "time",
          width: 4,
          value(model) {
            return model.time;
          }
        },
        {
          label: "文件",
          name: "fileName",
          width: 8,
          value(model) {
            return model.data;
          }
        }
      ],
      tableData: {
        pageNumber: 0,
        pageSize: 100,
        totalPages: 0,
        totalElements: 0,
        content: []
      },
      fileView: "",
      fileViewName: "",
      cronEnabled: false
    };
  },
  methods: {
    onPageChange(pageNumber) {
      this.tableData.pageNumber = pageNumber;
      this.requestPage(
        this.activeMenu,
        this.tableData.pageNumber,
        this.tableData.pageSize
      );
    },
    onMenuClick(name) {
      this.tableData.pageNumber = 0;
      this.activeMenu = name;
      this.requestPage(
        this.activeMenu,
        this.tableData.pageNumber,
        this.tableData.pageSize
      );
    },
    onCronStatClick() {
      let that = this;
      axios
        .get(urls.record.cron, {
          params: {
            enabled: !that.cronEnabled
          }
        })
        .then(function(response) {
          that.cronEnabled = response.data;
        });
    },
    requestPage(parent, pageNumber, pageSize) {
      let that = this;
      axios
        .get(urls.record.page, {
          params: {
            parent: parent,
            pageNumber: pageNumber,
            pageSize: pageSize
          }
        })
        .then(function(response) {
          that.tableData = response.data;
        });
    },
    requestFile(parent, id) {
      let that = this;
      axios
        .get(urls.record.file, {
          params: {
            parent: parent,
            id: id
          }
        })
        .then(function(response) {
          that.fileView = response.data;
        });
    },
    requestCronStat() {
      let that = this;
      axios.get(urls.record.cron).then(function(response) {
        that.cronEnabled = response.data;
      });
    },
    onNewRetireFormClick() {
      this.$refs.netRetireForm.show();
    }
  }
};
</script>

<style scoped>
.xml-menu {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 200px;
  border-right: 1px solid #eee;
}

.xml-menu-logo {
  line-height: 40px;
  overflow: hidden;
  white-space: nowrap;
  text-align: center;
  font-weight: bold;
  border-bottom: 1px solid #ddd;
  background-color: #f8f8f8;
}

.xml-menu-item {
  line-height: 30px;
  overflow: hidden;
  white-space: nowrap;
  text-align: center;
  cursor: pointer;
}

.xml-menu-item.active {
  background-color: #ddd;
}

.xml-menu-tools {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 40px;
  line-height: 40px;
  padding: 0 5px;
  border-top: 1px solid #ddd;
  background-color: #f8f8f8;
}

.xml-menu-tools button {
  text-align: center;
  border: none;
  height: 30px;
  width: 30px;
  outline: none;
  cursor: pointer;
  background: none;
  border-radius: 2px;
}

.xml-menu-tools button .fa {
  line-height: 30px;
}

.xml-menu-tools button:active {
  background-color: #ddd;
}

.xml-table {
  position: absolute;
  left: 200px;
  top: 0;
  right: 0;
  bottom: 0;
  background-color: #fff;
  overflow: hidden;
}

.table-tool {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 40px;
  padding: 5px;
  background-color: #f8f8f8;
}

.new-retire-button {
  display: inline-block;
  text-align: center;
  border: none;
  height: 30px;
  width: 30px;
  outline: none;
  cursor: pointer;
  background: none;
  border-radius: 2px;
  vertical-align: top;
}

.new-retire-button .fa {
  line-height: 30px;
}

.new-retire-button:active {
  background-color: #ddd;
}

.table-head {
  position: absolute;
  left: 0;
  right: 0;
  top: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  background-color: #f8f8f8;
  border-bottom: 1px solid #eee;
}

.table-head-cell {
  text-align: center;
  font-weight: bold;
  overflow: hidden;
  white-space: nowrap;
  padding: 5px 10px;
}

.table-body {
  position: absolute;
  left: 0;
  right: 0;
  top: 80px;
  height: calc(100% - 80px);
  display: block;
}

.table-row {
  display: flex;
  align-items: center;
}

.table-row.gray-row {
  background-color: #f8f8f8;
}

.table-cell {
  text-align: center;
  padding: 5px 10px;
  overflow: hidden;
  word-wrap: break-word;
}

.table-button {
  text-align: center;
  border: none;
  height: 30px;
  width: 30px;
  outline: none;
  cursor: pointer;
  background: none;
  border-radius: 2px;
}

.table-button .fa {
  line-height: 30px;
}

.table-button:active {
  background-color: #ddd;
}

.file-viewer {
  position: absolute;
  left: 20px;
  right: 20px;
  top: 20px;
  bottom: 20px;
  background-color: #fff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  border-radius: 5px;
  animation: fade-in-down 0.2s ease-out;
  overflow: hidden;
}

.file-viewer-close-button {
  text-align: center;
  border: none;
  height: 30px;
  width: 30px;
  outline: none;
  cursor: pointer;
  background: none;
  border-radius: 2px;
  position: absolute;
  right: 10px;
  top: 10px;
}

.file-viewer-close-button:active {
  background-color: #ddd;
}

.file-viewer-close-button .fa {
  line-height: 30px;
}

.file-viewer-title {
  width: 100%;
  text-align: center;
  line-height: 50px;
  padding: 0 50px;
  overflow: hidden;
  text-overflow: ellipsis;
}

.file-viewer-content {
  width: 100%;
  height: calc(100% - 50px);
  word-break: break-all;
  white-space: pre-wrap;
  font-family: "Consolas", "Monaco", "Noto mono";
  padding: 10px;
  background-color: #f8f8f8;
}
</style>