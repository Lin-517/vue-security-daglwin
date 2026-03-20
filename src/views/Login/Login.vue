<template>
  <div class="login-container">
    <!-- 背景图 -->
    <div class="login-bg"></div>
    
    <!-- 系统标题 -->
    <div class="login-title">
      <h1>新中天工程数字档案管理系统</h1>
    </div>

    <!-- 登录表单 -->
    <el-card class="login-card">
      <div class="login-card-header">
        <span>用户登录</span>
      </div>
      <el-form
        ref="loginForm"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
      >
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            prefix-icon="el-icon-user"
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            prefix-icon="el-icon-lock"
            show-password
            clearable
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-checkbox v-model="loginForm.remember">记住密码</el-checkbox>
        </el-form-item>
        <el-form-item>
          <el-button
            type="primary"
            :loading="loading"
            @click="handleLogin"
            class="login-btn"
          >登 录</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import { login } from '@/api/auth'
import { setToken, getRememberUser, saveRememberUser, removeRememberUser } from '@/utils/auth'

export default {
  name: 'Login',
  data() {
    return {
      loading: false,
      loginForm: {
        username: '',
        password: '',
        remember: false
      },
      loginRules: {
        username: [
          { required: true, message: '请输入用户名', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
        ]
      }
    }
  },
  mounted() {
    // 回显记住的密码
    const rememberUser = getRememberUser()
    if (rememberUser) {
      this.loginForm.username = rememberUser.username
      this.loginForm.password = rememberUser.password
      this.loginForm.remember = true
    }
  },
  methods: {
    // 登录处理
    async handleLogin() {
      try {
        await this.$refs.loginForm.validate()
        this.loading = true
        
        // 调用登录接口
        const res = await login(this.loginForm)
        
        // 保存Token
        setToken(res.data.token)
        
        // 处理记住密码
        if (this.loginForm.remember) {
          saveRememberUser({
            username: this.loginForm.username,
            password: this.loginForm.password
          })
        } else {
          removeRememberUser()
        }
        
        this.$message.success('登录成功')
        this.$router.push('/home')
      } catch (err) {
        console.error('登录失败：', err)
        this.$message.error('登录失败，请检查用户名或密码')
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.login-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}

/* 背景图 */
.login-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('/public/background/bg-001.jpeg') no-repeat center center;
  background-size: cover;
  z-index: -1;
}

/* 系统标题 */
.login-title {
  position: absolute;
  top: 10%;
  left: 50%;
  transform: translateX(-50%);
  text-align: center;
}
.login-title h1 {
  font-size: 48px;
  color: #1a5cad;
  font-weight: 500;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
  letter-spacing: 2px;
}

/* 登录卡片 */
.login-card {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 420px;
  padding: 30px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 4px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}
.login-card-header {
  text-align: center;
  margin-bottom: 25px;
  font-size: 16px;
  color: #1a5cad;
  font-weight: 500;
}

/* 表单样式 */
.login-form {
  margin-top: 10px;
}
.login-form .el-input {
  width: 100%;
}
.login-form .el-checkbox {
  font-size: 14px;
  color: #666;
}
.login-btn {
  width: 100%;
  height: 40px;
  background-color: #1a5cad;
  border-color: #1a5cad;
  font-size: 16px;
  letter-spacing: 2px;
}
.login-btn:hover {
  background-color: #154a8c;
  border-color: #154a8c;
}
</style>