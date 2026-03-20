import request from '@/utils/request'

/**
 * 用户登录
 * @param {Object} loginForm 登录表单
 */
export function login(loginForm) {
    return request({
        url: '/auth/login',
        method: 'post',
        data: loginForm
    })
}

/**
 * 用户退出
 */
export function logout() {
    return request({
        url: '/auth/logout',
        method: 'post'
    })
}