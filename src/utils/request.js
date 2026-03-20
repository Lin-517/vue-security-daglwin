import axios from 'axios'
import { Message } from 'element-ui'
import { getToken, removeToken } from './auth'

// 创建axios实例
const service = axios.create({
    baseURL: process.env.VUE_APP_BASE_API || 'http://localhost:8080/api', // 接口基准地址
    timeout: 5000 // 请求超时时间
})

// 请求拦截器
service.interceptors.request.use(
    config => {
        // 携带Token
        if (getToken()) {
            config.headers['Authorization'] = 'Bearer ' + getToken()
        }
        return config
    },
    error => {
        console.error('请求错误：', error)
        return Promise.reject(error)
    }
)

// 响应拦截器
service.interceptors.response.use(
    response => {
        const res = response.data
        // 业务异常处理
        if (res.code !== 200) {
            Message.error(res.msg || '请求失败')
            // Token过期
            if (res.code === 401) {
                removeToken()
                window.location.href = '/#/login'
            }
            return Promise.reject(new Error(res.msg || '请求失败'))
        } else {
            return res
        }
    },
    error => {
        console.error('响应错误：', error)
        Message.error(error.message || '服务器错误')
        return Promise.reject(error)
    }
)

export default service