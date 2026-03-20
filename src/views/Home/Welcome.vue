<template>
  <el-card class="welcome-card">
    <div class="welcome-content">
      <h2>欢迎使用数字档案管理系统</h2>
      <p>当前时间：{{ nowTime }}</p>
      <p>登录用户：{{ userInfo.username }}</p>
    </div>
  </el-card>
</template>

<script>
import { getUserInfo } from '@/api/home'

export default {
  name: 'Welcome',
  data() {
    return {
      nowTime: '',
      userInfo: {
        username: ''
      }
    }
  },
  mounted() {
    this.loadUserInfo()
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
        this.userInfo = res.data
      } catch (err) {
        console.error('加载用户信息失败：', err)
      }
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
    }
  }
}
</script>

<style scoped>
.welcome-card {
  height: 100%;
}

.welcome-content {
  padding: 20px;
}

.welcome-content h2 {
  color: #1a5cad;
  margin-bottom: 20px;
}

.welcome-content p {
  color: #666;
  line-height: 1.8;
  font-size: 16px;
}
</style>