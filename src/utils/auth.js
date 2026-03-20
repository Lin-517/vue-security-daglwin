// Token相关操作
const TOKEN_KEY = 'token'

// 获取Token
export function getToken() {
    return localStorage.getItem(TOKEN_KEY)
}

// 设置Token
export function setToken(token) {
    return localStorage.setItem(TOKEN_KEY, token)
}

// 移除Token
export function removeToken() {
    return localStorage.removeItem(TOKEN_KEY)
}

// 记住密码相关
const REMEMBER_USER_KEY = 'rememberUser'

// 保存记住的用户信息
export function saveRememberUser(userInfo) {
    localStorage.setItem(REMEMBER_USER_KEY, JSON.stringify(userInfo))
}

// 获取记住的用户信息
export function getRememberUser() {
    const user = localStorage.getItem(REMEMBER_USER_KEY)
    return user ? JSON.parse(user) : null
}

// 移除记住的用户信息
export function removeRememberUser() {
    localStorage.removeItem(REMEMBER_USER_KEY)
}