import request from '@/utils/request'

/**
 * 获取菜单树
 */
export function getMenuTree() {
    return request({
        url: '/menu/tree',
        method: 'get'
    })
}