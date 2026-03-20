<!-- src/components/Home.vue -->
<template>
  <div class="home-container">
    <!-- 顶部导航 -->
    <el-header class="header">
      <div class="header-left">
        <el-button
          icon="el-icon-menu"
          @click="toggleCollapse"
          type="text"
        ></el-button>
        <span class="title">数字档案管理系统</span>
      </div>
      <div class="header-right">
        <el-dropdown>
          <i class="el-icon-setting" style="margin-right: 15px"></i>
          <span>{{ userInfo.nickname }}</span>
          <i class="el-icon-arrow-down" style="margin-left: 5px"></i>
          <el-dropdown-menu slot="dropdown">
            <el-dropdown-item @click.native="logout">退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </el-dropdown>
      </div>
    </el-header>

    <el-container style="height: calc(100vh - 60px);">
      <!-- 左侧菜单 -->
      <el-aside width="200px" style="background-color: #2e3b4e;">
        <aside-menu :is-collapse="isCollapse"></aside-menu>
      </el-aside>

      <!-- 主内容区 -->
      <el-main class="main-content">
        <el-card>
          <div class="welcome">
            <h2>欢迎回来，{{ userInfo.username }}！</h2>
            <p>当前时间：{{ nowTime }}</p>
          </div>
        </el-card>
      </el-main>
    </el-container>
  </div>
</template>

<script>
import AsideMenu from './AsideMenu'
import { getUserInfo } from '@/api/system'

export default {
  name: 'Home',
  components: {
    AsideMenu
  },
  data() {
    return {
      isCollapse: false,
      userInfo: {},
      nowTime: ''
    }
  },
  mounted() {
    this.loadUserInfo()
    // 实时更新时间
    this.updateTime()
    setInterval(() => {
      this.updateTime()
    }, 1000)
  },
  methods: {
    // 加载用户信息
    async loadUserInfo() {
      try {
        const res = await getUserInfo()
        if (res.data.code === 200) {
          this.userInfo = res.data.data
        }
      } catch (err) {
        this.$message.error('加载用户信息失败')
        console.error(err)
      }
    },
    // 切换菜单折叠状态
    toggleCollapse() {
      this.isCollapse = !this.isCollapse
    },
    // 更新当前时间
    updateTime() {
      const now = new Date()
      this.nowTime = now.toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
    },
    // 退出登录
    logout() {
      localStorage.removeItem('token')
      this.$router.push('/login')
      this.$message.success('退出成功')
    }
  }
}
</script>

<style scoped>
.home-container {
  height: 100vh;
}

/* 顶部导航 */
.header {
  background-color: #fff;
  color: #333;
  line-height: 60px;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  justify-content: space-between;
  padding: 0 20px;
}
.header-left {
  display: flex;
  align-items: center;
}
.header-left .title {
  font-size: 18px;
  margin-left: 15px;
  font-weight: 500;
  color: #1a5cad;
}
.header-right {
  display: flex;
  align-items: center;
  cursor: pointer;
}

/* 主内容区 */
.main-content {
  padding: 20px;
  background-color: #f5f5f5;
}
.welcome {
  padding: 20px 0;
}
.welcome h2 {
  color: #333;
  margin-bottom: 10px;
}
.welcome p {
  color: #666;
}
</style>