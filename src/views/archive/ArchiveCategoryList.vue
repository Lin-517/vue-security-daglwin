<template>
  <div class="category-container">
    <el-card shadow="hover">
      <div class="card-header">
        <el-button type="primary" icon="el-icon-plus" @click="handleAdd">添加分类</el-button>
        <el-button type="warning" icon="el-icon-setting" @click="showFieldManager = true" style="margin-left: 10px;">字段关联管理</el-button>
      </div>
      
      <!-- 分类列表 -->
      <el-table
        :data="categoryList"
        border
        stripe
        v-loading="loading"
      >
        <el-table-column prop="categoryName" label="分类名称" min-width="150"></el-table-column>
        <el-table-column label="档案类型" min-width="100">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.archiveType === 1" type="primary">案卷</el-tag>
            <el-tag v-else type="success">案件</el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="tablePrefix" label="表前缀" min-width="150"></el-table-column>
        <el-table-column label="配置字段数" min-width="100">
          <template slot-scope="scope">
            {{ scope.row.fieldCount || 0 }}
          </template>
        </el-table-column>
        <el-table-column label="状态" min-width="80">
          <template slot-scope="scope">
            <el-switch
              v-model="scope.row.status"
              active-value="1"
              inactive-value="0"
              @change="handleStatusChange(scope.row)"
            ></el-switch>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180"></el-table-column>
        <el-table-column label="操作" width="200">
          <template slot-scope="scope">
            <el-button type="text" icon="el-icon-edit" @click="handleEdit(scope.row)">编辑</el-button>
            <el-button type="text" icon="el-icon-setting" @click="handleFieldConfig(scope.row)">字段配置</el-button>
            <el-button type="text" icon="el-icon-delete" @click="handleDelete(scope.row)" style="color: #f56c6c;"></el-button>
          </template>
        </el-table-column>
      </el-table>
      
      <!-- 分页 -->
      <el-pagination
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :current-page="pageNum"
        :page-sizes="[10, 20, 50, 100]"
        :page-size="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        style="margin-top: 20px; text-align: right;"
      ></el-pagination>
    </el-card>
    
    <!-- 添加/编辑分类弹窗 -->
    <el-dialog
      :title="dialogTitle"
      :visible.sync="dialogVisible"
      width="700px"
      @close="resetForm"
    >
      <el-form
        ref="categoryForm"
        :model="categoryForm"
        :rules="categoryRules"
        label-width="100px"
      >
        <el-form-item label="分类名称" prop="categoryName">
          <el-input v-model="categoryForm.categoryName" placeholder="请输入分类名称"></el-input>
        </el-form-item>
        <el-form-item label="档案类型" prop="archiveType">
          <el-radio-group v-model="categoryForm.archiveType" @change="handleArchiveTypeChange">
            <el-radio label="1">案卷（主表+子表）</el-radio>
            <el-radio label="2">案件（单表）</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="表前缀" prop="tablePrefix">
          <el-input v-model="categoryForm.tablePrefix" placeholder="请输入表前缀（英文/数字）"></el-input>
          <div class="el-form-item__tip">
            案卷类型会生成：前缀_main / 前缀_sub；案件类型生成：前缀
          </div>
        </el-form-item>
        
        <!-- 字段选择区域 -->
        <el-form-item label="配置字段" prop="selectedFields">
          <!-- 字段选择下拉框 -->
          <el-select
            v-model="newFieldId"
            placeholder="请选择字段"
            style="width: 300px; margin-right: 10px;"
            filterable
          >
            <el-option
              v-for="field in fieldDictList"
              :key="field.id"
              :label="`${field.fieldName} (${field.fieldType})`"
              :value="field.id"
              :disabled="checkFieldExist(field.id)"
            >
              <span>{{ field.fieldName }}</span>
              <span style="float: right; color: #888;">{{ field.fieldDesc }}</span>
            </el-option>
          </el-select>
          <el-button type="primary" icon="el-icon-plus" @click="addField">添加</el-button>
          
          <!-- 已选字段列表 -->
          <el-table
            :data="selectedFields"
            border
            style="margin-top: 20px;"
            max-height="200"
          >
            <el-table-column type="index" label="序号" width="60"></el-table-column>
            <el-table-column prop="fieldName" label="字段名称" min-width="120"></el-table-column>
            <el-table-column prop="fieldCode" label="字段编码" min-width="120"></el-table-column>
            <el-table-column prop="fieldType" label="字段类型" min-width="100"></el-table-column>
            <el-table-column label="是否必填" min-width="100">
              <template slot-scope="scope">
                <el-switch v-model="scope.row.isRequired" active-value="1" inactive-value="0" size="mini"></el-switch>
              </template>
            </el-table-column>
            <el-table-column label="操作" width="80">
              <template slot-scope="scope">
                <el-button type="text" icon="el-icon-delete" size="mini" @click="deleteField(scope.row)" style="color: #f56c6c;"></el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitCategory">提交</el-button>
      </div>
    </el-dialog>
    
    <!-- 字段关联管理弹窗 -->
    <el-dialog
      title="分类字段关联管理"
      :visible.sync="showFieldManager"
      width="1000px"
    >
      <CategoryFieldManager @refresh="getCategoryList" />
    </el-dialog>
  </div>
</template>

<script>
import CategoryFieldManager from './CategoryFieldManager.vue'
import {
  getCategoryList,
  addCategory,
  updateCategory,
  deleteCategory,
  updateCategoryStatus,
  getFieldDictList,
  getCategoryFieldList,
  saveCategoryFieldConfig,
  createArchiveTable
} from '@/api/archiveCategory'

export default {
  name: 'ArchiveCategoryList',
  components: { CategoryFieldManager },
  data() {
    return {
      // 列表相关
      categoryList: [],
      loading: false,
      pageNum: 1,
      pageSize: 10,
      total: 0,
      
      // 分类弹窗
      dialogVisible: false,
      dialogTitle: '添加分类',
      categoryForm: {
        id: '',
        categoryName: '',
        archiveType: '1',
        tablePrefix: ''
      },
      categoryRules: {
        categoryName: [{ required: true, message: '请输入分类名称', trigger: 'blur' }],
        archiveType: [{ required: true, message: '请选择档案类型', trigger: 'change' }],
        tablePrefix: [{ required: true, message: '请输入表前缀', trigger: 'blur' }],
        selectedFields: [{ required: true, min: 1, message: '至少选择一个字段', trigger: 'change' }]
      },
      
      // 字段字典
      fieldDictList: [],
      newFieldId: '',
      selectedFields: [],
      
      // 字段关联管理弹窗
      showFieldManager: false
    }
  },
  created() {
    this.getCategoryList()
    this.getFieldDictList()
  },
  methods: {
    // 获取分类列表
    async getCategoryList() {
      this.loading = true
      try {
        const res = await getCategoryList({
          pageNum: this.pageNum,
          pageSize: this.pageSize
        })
        this.categoryList = res.data.records
        this.total = res.data.total
      } catch (err) {
        this.$message.error('获取分类列表失败')
      } finally {
        this.loading = false
      }
    },
    
    // 获取字段字典列表
    async getFieldDictList() {
      try {
        const res = await getFieldDictList()
        this.fieldDictList = res.data
      } catch (err) {
        this.$message.error('获取字段字典失败')
      }
    },
    
    // 添加分类
    handleAdd() {
      this.dialogTitle = '添加分类'
      this.resetForm()
      this.dialogVisible = true
    },
    
    // 编辑分类
    async handleEdit(row) {
      this.dialogTitle = '编辑分类'
      this.categoryForm = { ...row }
      
      // 获取已配置字段
      try {
        const res = await getCategoryFieldList(row.id)
        this.selectedFields = res.data.map(item => ({
          id: item.id,
          fieldCode: item.fieldCode,
          fieldName: item.fieldName,
          fieldType: item.fieldType,
          isRequired: item.isRequired + ''
        }))
      } catch (err) {
        this.selectedFields = []
      }
      
      this.dialogVisible = true
    },
    
    // 切换档案类型
    handleArchiveTypeChange() {
      // 根据档案类型过滤字段字典
      const type = this.categoryForm.archiveType
      this.getFieldDictList().then(() => {
        if (type === '1') {
          this.fieldDictList = this.fieldDictList.filter(item => item.archiveType === 0 || item.archiveType === 1)
        } else {
          this.fieldDictList = this.fieldDictList.filter(item => item.archiveType === 0 || item.archiveType === 2)
        }
      })
    },
    
    // 检查字段是否已存在
    checkFieldExist(fieldId) {
      return this.selectedFields.some(item => item.id === fieldId)
    },
    
    // 添加字段
    addField() {
      if (!this.newFieldId) {
        this.$message.warning('请选择字段')
        return
      }
      
      // 从字典中获取字段信息
      const field = this.fieldDictList.find(item => item.id === this.newFieldId)
      if (field) {
        this.selectedFields.push({
          id: field.id,
          fieldCode: field.fieldCode,
          fieldName: field.fieldName,
          fieldType: field.fieldType,
          isRequired: '0'
        })
        this.newFieldId = ''
      }
    },
    
    // 删除字段
    deleteField(row) {
      const index = this.selectedFields.findIndex(item => item.id === row.id)
      if (index > -1) {
        this.selectedFields.splice(index, 1)
      }
    },
    
    // 重置表单
    resetForm() {
      this.$refs.categoryForm && this.$refs.categoryForm.resetFields()
      this.categoryForm = {
        id: '',
        categoryName: '',
        archiveType: '1',
        tablePrefix: ''
      }
      this.selectedFields = []
      this.newFieldId = ''
    },
    
    // 提交分类
    async submitCategory() {
      try {
        await this.$refs.categoryForm.validate()
        
        // 1. 保存分类信息
        let res
        let categoryId = this.categoryForm.id
        if (!categoryId) {
          res = await addCategory(this.categoryForm)
          categoryId = res.data
        } else {
          res = await updateCategory(this.categoryForm)
        }
        
        // 2. 保存字段配置
        const fieldConfig = this.selectedFields.map(item => ({
          categoryId: categoryId,
          fieldDictId: item.id,
          isRequired: Number(item.isRequired),
          isMain: 1,
          sort: 0
        }))
        await saveCategoryFieldConfig({
          categoryId: categoryId,
          fields: fieldConfig
        })
        
        // 3. 创建数据库表
        const fieldIds = this.selectedFields.map(item => item.id).join(',')
        await createArchiveTable({
          tablePrefix: this.categoryForm.tablePrefix,
          archiveType: Number(this.categoryForm.archiveType),
          fieldIds: fieldIds
        })
        
        this.$message.success('提交成功，数据库表已创建')
        this.dialogVisible = false
        this.getCategoryList()
      } catch (err) {
        console.error('提交失败：', err)
        this.$message.error('提交失败：' + (err.msg || err.message))
      }
    },
    
    // 删除分类
    handleDelete(row) {
      this.$confirm('确定要删除该分类吗？删除后对应的数据库表也会被删除！', '警告', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          const res = await deleteCategory(row.id)
          this.$message.success(res.msg)
          this.getCategoryList()
        } catch (err) {
          this.$message.error('删除失败')
        }
      })
    },
    
    // 修改状态
    async handleStatusChange(row) {
      try {
        await updateCategoryStatus({
          id: row.id,
          status: row.status
        })
        this.$message.success('状态修改成功')
      } catch (err) {
        row.status = row.status === '1' ? '0' : '1'
        this.$message.error('状态修改失败')
      }
    },
    
    // 字段配置（跳转到关联管理）
    handleFieldConfig(row) {
      this.showFieldManager = true
    },
    
    // 分页相关
    handleSizeChange(val) {
      this.pageSize = val
      this.getCategoryList()
    },
    handleCurrentChange(val) {
      this.pageNum = val
      this.getCategoryList()
    }
  }
}
</script>

<style scoped>
.category-container {
  padding: 20px;
}
.card-header {
  margin-bottom: 20px;
}
.dialog-footer {
  text-align: right;
}
</style>