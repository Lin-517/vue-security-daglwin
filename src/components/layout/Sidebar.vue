<template>
  <div class="sidebar-container" style="height: 100%;">
    <el-menu
      default-active="/home/welcome"
      class="sidebar-menu"
      background-color="#2e3b4e"
      text-color="#fff"
      active-text-color="#ffd04b"
      :collapse="collapse"
      router
      unique-opened
      :default-openeds="['/system']"
    >
      <!-- 加载中状态 -->
      <el-menu-item v-if="loading" index="loading">
        <i class="el-icon-loading"></i>
        <span slot="title">菜单加载中...</span>
      </el-menu-item>

      <!-- 无数据状态 -->
      <el-menu-item v-else-if="menuTree.length === 0" index="empty">
        <i class="el-icon-warning"></i>
        <span slot="title">暂无菜单数据</span>
      </el-menu-item>

      <!-- 正常渲染菜单 -->
      <template v-else>
        <el-submenu
          v-for="menu in menuTree"
          :key="menu.id"
          v-if="menu.children && menu.children.length > 0"
          :index="menu.path || menu.id.toString()"
        >
          <template slot="title">
            <i :class="menu.icon || 'el-icon-menu'"></i>
            <span slot="title">{{ menu.menuName }}</span>
          </template>
          <el-menu-item
            v-for="child in menu.children"
            :key="child.id"
            :index="child.path || child.id.toString()"
          >
            <i :class="child.icon || 'el-icon-menu'"></i>
            <span slot="title">{{ child.menuName }}</span>
          </el-menu-item>
        </el-submenu>

        <el-menu-item
          v-for="menu in menuTree"
          :key="menu.id"
          v-if="!menu.children || menu.children.length === 0"
          :index="menu.path || menu.id.toString()"
        >
          <i :class="menu.icon || 'el-icon-menu'"></i>
          <span slot="title">{{ menu.menuName }}</span>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>

<script>
import { getMenuTree } from '@/api/menu'

export default {
  name: 'Sidebar',
  props: {
    collapse: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      menuTree: [],
      loading: false,
      retryCount: 0
    }
  },
  mounted() {
    this.loadMenuTree()
  },
  methods: {
    async loadMenuTree() {
      if (this.loading) return
      this.loading = true
      try {
        const res = await getMenuTree()
        if (res && res.data && Array.isArray(res.data)) {
          this.menuTree = res.data
        } else {
          throw new Error('菜单数据格式错误')
        }
      } catch (err) {
        this.retryCount++
        console.error('加载菜单失败：', err)
        if (this.retryCount < 3) {
          setTimeout(() => this.loadMenuTree(), 1000)
        } else {
          this.useDefaultMenu()
        }
      } finally {
        this.loading = false
      }
    },
    useDefaultMenu() {
      this.menuTree = [
        {
          id: 1,
          parentId: 0,
          menuName: '首页',
          path: '/home/welcome',
          icon: 'el-icon-s-home'
        },
        {
          id: 2,
          parentId: 0,
          menuName: '系统管理',
          path: '/system',
          icon: 'el-icon-setting',
          children: [
            {
              id: 3,
              parentId: 2,
              menuName: '菜单管理',
              path: '/home/system/menu',
              icon: 'el-icon-menu'
            },
            {
              id: 4,
              parentId: 2,
              menuName: '字典管理',
              path: '/home/system/dict',
              icon: 'el-icon-s-data'
            }
          ]
        }
      ]
      this.$message.warning('使用本地默认菜单，请检查后端接口')
    }
  }
}
</script>

<style scoped>
.sidebar-container {
  height: 100%;
  overflow-y: auto;
}
.sidebar-menu {
  height: 100%;
  border-right: none;
}
.sidebar-menu .el-menu-item.is-active {
  background-color: #1f2d3d !important;
}
</style>npm cache clean