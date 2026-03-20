<template>
  <div class="header-container">
    <!-- 菜单折叠按钮 -->
    <el-button
      icon="el-icon-menu"
      size="mini"
      type="text"
      @click="toggleCollapse"
    ></el-button>
    
    <!-- 系统标题 -->
    <div class="title">数字档案管理系统</div>
    
    <!-- 右侧用户信息 -->
    <div class="user-info">
      <span>{{ userInfo.nickname }}</span>
      <el-dropdown @command="handleCommand">
        <i class="el-icon-setting" style="margin-left: 10px"></i>
        <el-dropdown-menu slot="dropdown">
          <el-dropdown-item command="logout">退出登录</el-dropdown-item>
        </el-dropdown-menu>
      </el-dropdown>
    </div>
  </div>
</template>

<script>
import { getUserInfo } from '@/api/home'
import { logout } from '@/api/auth'
import { removeToken } from '@/utils/auth'

export default {
  name: 'Header',
  props: {
    collapse: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      userInfo: {
        username: '',
        nickname: '管理员'
      }
    }
  },
  mounted() {
    this.loadUserInfo()
  },
  methods: {
    // 加载用户信息
    async loadUserInfo() {
      try {
        const res = await getUserInfo()
        this.userInfo = res.data
      } catch (err) {
        console.error('加载用户信息失败：', err)
      }
    },
    // 切换菜单折叠状态
    toggleCollapse() {
      this.$emit('toggle-collapse')
    },
    // 下拉菜单命令
    async handleCommand(command) {
      if (command === 'logout') {
        try {
          await logout()
          removeToken()
          this.$router.push('/login')
          this.$message.success('退出成功')
        } catch (err) {
          console.error('退出失败：', err)
          this.$message.error('退出失败')
        }
      }
    }
  }
}
</script>

<style scoped>
.header-container {
  height: 60px;
  background-color: #fff;
  border-bottom: 1px solid #e6e6e6;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}

.title {
  font-size: 18px;
  font-weight: 500;
  color: #1a5cad;
  margin-left: 15px;
}

.user-info {
  display: flex;
  align-items: center;
  color: #666;
  cursor: pointer;
}
</style>