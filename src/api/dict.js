import request from '@/utils/request'

/**
 * 根据字典类型查询字典数据
 * @param {String} dictType 字典类型
 */
export function getDictDataByType(dictType) {
    return request({
        url: `/dict/data/type/${dictType}`,
        method: 'get'
    })
}