import request from '@/utils/request'

// 分类管理接口
export function getCategoryList(params) {
    return request({
        url: '/archive/category/list',
        method: 'get',
        params
    })
}

export function addCategory(data) {
    return request({
        url: '/archive/category/add',
        method: 'post',
        data
    })
}

export function updateCategory(data) {
    return request({
        url: '/archive/category/update',
        method: 'post',
        data
    })
}

export function deleteCategory(id) {
    return request({
        url: `/archive/category/delete/${id}`,
        method: 'post'
    })
}

export function updateCategoryStatus(data) {
    return request({
        url: '/archive/category/updateStatus',
        method: 'post',
        data
    })
}

export function createArchiveTable(data) {
    return request({
        url: '/archive/category/createTable',
        method: 'post',
        data
    })
}

// 字段字典接口
export function getFieldDictList(params) {
    return request({
        url: '/archive/field/dict/list',
        method: 'get',
        params
    })
}

// 分类字段关联接口
export function getCategoryFieldPage(data) {
    return request({
        url: '/archive/category/field/page',
        method: 'post',
        data
    })
}

export function getCategoryFieldList(categoryId) {
    return request({
        url: `/archive/category/field/list/${categoryId}`,
        method: 'get'
    })
}

export function addCategoryField(data) {
    return request({
        url: '/archive/category/field/add',
        method: 'post',
        data
    })
}

export function updateCategoryField(data) {
    return request({
        url: '/archive/category/field/update',
        method: 'post',
        data
    })
}

export function deleteCategoryField(id) {
    return request({
        url: `/archive/category/field/delete/${id}`,
        method: 'post'
    })
}

export function batchDeleteCategoryField(data) {
    return request({
        url: '/archive/category/field/batch/delete',
        method: 'post',
        data
    })
}

// 保存分类字段配置（批量）
export function saveCategoryFieldConfig(data) {
    return request({
        url: '/archive/category/field/config/save',
        method: 'post',
        data
    })
}