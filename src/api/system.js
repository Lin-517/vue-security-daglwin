import axios from 'axios'

// 字典相关
export const getDictDataByType = (dictType) => {
    return axios.get(`/dict/data/type/${dictType}`)
}

// 菜单相关
export const getMenuTree = () => {
    return axios.get('/menu/tree')
}

// 用户信息
export const getUserInfo = () => {
    return axios.get('/home/user/info')
}