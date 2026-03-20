<template>
  <div class="login-container">
    <!-- 背景图 -->
    <div class="login-bg"></div>
    
    <!-- 标题 -->
    <div class="login-title">
      <h1>数字档案管理系统</h1>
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
    // 记住密码回显
    const rememberUser = localStorage.getItem('rememberUser')
    if (rememberUser) {
      const user = JSON.parse(rememberUser)
      this.loginForm.username = user.username
      this.loginForm.password = user.password
      this.loginForm.remember = true
    }
  },
  methods: {
    handleLogin() {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          this.loading = true
          
          // 记住密码逻辑
          if (this.loginForm.remember) {
            localStorage.setItem('rememberUser', JSON.stringify({
              username: this.loginForm.username,
              password: this.loginForm.password
            }))
          } else {
            localStorage.removeItem('rememberUser')
          }

          // 调用登录接口
          this.$axios.post('/auth/login', {
            username: this.loginForm.username,
            password: this.loginForm.password
          }).then(res => {
            this.loading = false
            if (res.data.code === 200) {
              localStorage.setItem('token', res.data.token)
              this.$message.success('登录成功')
              this.$router.push('/home')
            } else {
              this.$message.error(res.data.msg)
            }
          }).catch(err => {
            this.loading = false
            this.$message.error('登录失败，请检查网络或联系管理员')
            console.error(err)
          })
        }
      })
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
  background: url('/background/bg-001.jpeg') no-repeat center center;
  background-size: cover;
  z-index: -1;
}

/* 标题样式 */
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