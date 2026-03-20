<!-- src/components/AsideMenu.vue -->
<template>
  <el-menu
    default-active="/home"
    class="el-menu-vertical-demo"
    background-color="#2e3b4e"
    text-color="#fff"
    active-text-color="#ffd04b"
    :collapse="isCollapse"
    router
  >
    <template v-for="menu in menuTree" :key="menu.id">
      <!-- 目录/菜单 -->
      <el-submenu v-if="menu.children && menu.children.length > 0" :index="menu.path">
        <template slot="title">
          <i :class="menu.icon || 'el-icon-menu'"></i>
          <span slot="title">{{ menu.menuName }}</span>
        </template>
        <!-- 递归渲染子菜单 -->
        <template v-for="child in menu.children" :key="child.id">
          <el-menu-item :index="child.path">
            <i :class="child.icon || 'el-icon-menu'"></i>
            <span slot="title">{{ child.menuName }}</span>
          </el-menu-item>
        </template>
      </el-submenu>
      <!-- 无子菜单 -->
      <el-menu-item v-else :index="menu.path">
        <i :class="menu.icon || 'el-icon-menu'"></i>
        <span slot="title">{{ menu.menuName }}</span>
      </el-menu-item>
    </template>
  </el-menu>
</template>

<script>
import { getMenuTree } from '@/api/system'

export default {
  name: 'AsideMenu',
  data() {
    return {
      menuTree: [],
      isCollapse: false // 是否折叠菜单
    }
  },
  mounted() {
    this.loadMenuTree()
  },
  methods: {
    // 加载菜单树
    async loadMenuTree() {
      try {
        const res = await getMenuTree()
        if (res.data.code === 200) {
          this.menuTree = res.data.data
        }
      } catch (err) {
        this.$message.error('加载菜单失败')
        console.error(err)
      }
    }
  }
}
</script>

<style scoped>
.el-menu-vertical-demo {
  height: 100%;
  border-right: none;
}
</style>