<template>
  <el-container style="height: 100vh;">
    <!-- 顶部导航 -->
    <el-header height="60px" style="padding: 0;">
      <Header @toggle-collapse="toggleCollapse" :collapse="collapse" />
    </el-header>
    
    <el-container>
      <!-- 左侧菜单 -->
      <el-aside width="200px" style="background-color: #2e3b4e;" :width="collapse ? '64px' : '200px'">
        <Sidebar :collapse="collapse" />
      </el-aside>
      
      <!-- 主内容区 -->
      <el-main style="padding: 20px; background-color: #f5f5f5;">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script>
import Header from './Header'
import Sidebar from './Sidebar'

export default {
  name: 'MainContainer',
  components: {
    Header,
    Sidebar
  },
  data() {
    return {
      collapse: false // 菜单折叠状态
    }
  },
  methods: {
    toggleCollapse() {
      this.collapse = !this.collapse
    }
  }
}
</script>

<style scoped>
.el-header, .el-footer {
  text-align: center;
  color: #333;
}

.el-aside {
  color: #333;
}
</style>