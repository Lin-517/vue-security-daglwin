<template>
  <div class="dict-container">
    <!-- 操作按钮 -->
    <div class="dict-header">
      <el-button type="primary" icon="el-icon-plus" @click="addDictType">新增字典类型</el-button>
    </div>
    
    <!-- 字典类型表格 -->
    <el-table
      :data="dictTypeList"
      border
      style="width: 100%; margin-top: 10px;"
      @row-click="handleDictTypeClick"
      :highlight-current-row="true"
    >
      <el-table-column label="字典名称" prop="dictName"></el-table-column>
      <el-table-column label="字典类型" prop="dictType"></el-table-column>
      <el-table-column label="状态">
        <template slot-scope="scope">
          <dict-select
            dict-type="sys_normal_disable"
            v-model="scope.row.status"
            disabled
          ></dict-select>
        </template>
      </el-table-column>
      <el-table-column label="备注" prop="remark"></el-table-column>
      <el-table-column label="操作" width="200">
        <template slot-scope="scope">
          <el-button size="mini" type="primary" @click="editDictType(scope.row)">编辑</el-button>
          <el-button size="mini" type="danger" @click="deleteDictType(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <!-- 字典数据表格 -->
    <div class="dict-data-container" v-if="currentDictType">
      <div class="dict-data-header">
        <span>字典数据：{{ currentDictType.dictName }}</span>
        <el-button type="primary" icon="el-icon-plus" size="mini" @click="addDictData">新增数据</el-button>
      </div>
      <el-table
        :data="dictDataList"
        border
        style="width: 100%; margin-top: 10px;"
      >
        <el-table-column label="字典标签" prop="dictLabel"></el-table-column>
        <el-table-column label="字典值" prop="dictValue"></el-table-column>
        <el-table-column label="排序" prop="sort" width="80"></el-table-column>
        <el-table-column label="状态">
          <template slot-scope="scope">
            <dict-select
              dict-type="sys_normal_disable"
              v-model="scope.row.status"
              disabled
            ></dict-select>
          </template>
        </el-table-column>
        <el-table-column label="备注" prop="remark"></el-table-column>
        <el-table-column label="操作" width="200">
          <template slot-scope="scope">
            <el-button size="mini" type="primary" @click="editDictData(scope.row)">编辑</el-button>
            <el-button size="mini" type="danger" @click="deleteDictData(scope.row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </div>
    
    <!-- 字典类型弹窗 -->
    <el-dialog
      title="字典类型编辑"
      :visible.sync="dictTypeDialogVisible"
      width="500px"
    >
      <el-form
        ref="dictTypeForm"
        :model="dictTypeForm"
        :rules="dictTypeRules"
        label-width="100px"
      >
        <el-form-item label="字典名称" prop="dictName">
          <el-input v-model="dictTypeForm.dictName" placeholder="请输入字典名称"></el-input>
        </el-form-item>
        <el-form-item label="字典类型" prop="dictType">
          <el-input v-model="dictTypeForm.dictType" placeholder="请输入字典类型（唯一）"></el-input>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <dict-select
            dict-type="sys_normal_disable"
            v-model="dictTypeForm.status"
            placeholder="请选择状态"
          ></dict-select>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="dictTypeForm.remark" type="textarea" placeholder="请输入备注"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dictTypeDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveDictType">确定</el-button>
      </div>
    </el-dialog>
    
    <!-- 字典数据弹窗 -->
    <el-dialog
      title="字典数据编辑"
      :visible.sync="dictDataDialogVisible"
      width="500px"
    >
      <el-form
        ref="dictDataForm"
        :model="dictDataForm"
        :rules="dictDataRules"
        label-width="100px"
      >
        <el-form-item label="字典标签" prop="dictLabel">
          <el-input v-model="dictDataForm.dictLabel" placeholder="请输入字典标签"></el-input>
        </el-form-item>
        <el-form-item label="字典值" prop="dictValue">
          <el-input v-model="dictDataForm.dictValue" placeholder="请输入字典值"></el-input>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="dictDataForm.sort" :min="0" :max="999"></el-input-number>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <dict-select
            dict-type="sys_normal_disable"
            v-model="dictDataForm.status"
            placeholder="请选择状态"
          ></dict-select>
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="dictDataForm.remark" type="textarea" placeholder="请输入备注"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dictDataDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveDictData">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import DictSelect from '@/components/common/DictSelect'
import { getDictDataByType } from '@/api/dict'

export default {
  name: 'Dict',
  components: {
    DictSelect
  },
  data() {
    return {
      // 字典类型
      dictTypeList: [
        // 模拟数据
        { id: 1, dictName: '菜单类型', dictType: 'sys_menu_type', status: '1', remark: '菜单类型字典' },
        { id: 2, dictName: '状态', dictType: 'sys_normal_disable', status: '1', remark: '系统通用状态' }
      ],
      currentDictType: null, // 当前选中的字典类型
      dictTypeDialogVisible: false, // 字典类型弹窗
      dictTypeForm: { // 字典类型表单
        id: '',
        dictName: '',
        dictType: '',
        status: '1',
        remark: ''
      },
      dictTypeRules: { // 字典类型校验
        dictName: [
          { required: true, message: '请输入字典名称', trigger: 'blur' }
        ],
        dictType: [
          { required: true, message: '请输入字典类型', trigger: 'blur' }
        ],
        status: [
          { required: true, message: '请选择状态', trigger: 'change' }
        ]
      },
      
      // 字典数据
      dictDataList: [], // 字典数据列表
      dictDataDialogVisible: false, // 字典数据弹窗
      dictDataForm: { // 字典数据表单
        id: '',
        dictType: '',
        dictLabel: '',
        dictValue: '',
        sort: 0,
        status: '1',
        remark: ''
      },
      dictDataRules: { // 字典数据校验
        dictLabel: [
          { required: true, message: '请输入字典标签', trigger: 'blur' }
        ],
        dictValue: [
          { required: true, message: '请输入字典值', trigger: 'blur' }
        ],
        status: [
          { required: true, message: '请选择状态', trigger: 'change' }
        ]
      }
    }
  },
  methods: {
    // 点击字典类型
    async handleDictTypeClick(row) {
      this.currentDictType = row
      // 加载字典数据
      try {
        const res = await getDictDataByType(row.dictType)
        this.dictDataList = res.data
      } catch (err) {
        this.$message.error('加载字典数据失败')
        console.error(err)
      }
    },
    
    // 字典类型操作
    addDictType() {
      this.resetDictTypeForm()
      this.dictTypeDialogVisible = true
    },
    editDictType(row) {
      this.dictTypeForm = JSON.parse(JSON.stringify(row))
      this.dictTypeDialogVisible = true
    },
    deleteDictType(row) {
      this.$confirm('确定要删除该字典类型吗？', '提示', {
        type: 'warning'
      }).then(() => {
        // TODO: 调用删除接口
        this.$message.success('删除成功')
        this.dictTypeList = this.dictTypeList.filter(item => item.id !== row.id)
      })
    },
    saveDictType() {
      // TODO: 调用保存接口
      this.$message.success('保存成功')
      this.dictTypeDialogVisible = false
      // 刷新列表
    },
    resetDictTypeForm() {
      this.dictTypeForm = {
        id: '',
        dictName: '',
        dictType: '',
        status: '1',
        remark: ''
      }
      if (this.$refs.dictTypeForm) {
        this.$refs.dictTypeForm.resetFields()
      }
    },
    
    // 字典数据操作
    addDictData() {
      this.resetDictDataForm()
      this.dictDataForm.dictType = this.currentDictType.dictType
      this.dictDataDialogVisible = true
    },
    editDictData(row) {
      this.dictDataForm = JSON.parse(JSON.stringify(row))
      this.dictDataDialogVisible = true
    },
    deleteDictData(row) {
      this.$confirm('确定要删除该字典数据吗？', '提示', {
        type: 'warning'
      }).then(() => {
        // TODO: 调用删除接口
        this.$message.success('删除成功')
        this.dictDataList = this.dictDataList.filter(item => item.id !== row.id)
      })
    },
    saveDictData() {
      // TODO: 调用保存接口
      this.$message.success('保存成功')
      this.dictDataDialogVisible = false
      // 刷新列表
      this.handleDictTypeClick(this.currentDictType)
    },
    resetDictDataForm() {
      this.dictDataForm = {
        id: '',
        dictType: '',
        dictLabel: '',
        dictValue: '',
        sort: 0,
        status: '1',
        remark: ''
      }
      if (this.$refs.dictDataForm) {
        this.$refs.dictDataForm.resetFields()
      }
    }
  }
}
</script>

<style scoped>
.dict-container {
  padding: 10px;
}

.dict-header {
  margin-bottom: 10px;
}

.dict-data-container {
  margin-top: 20px;
  border-top: 1px solid #e6e6e6;
  padding-top: 20px;
}

.dict-data-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.dict-data-header span {
  font-size: 16px;
  font-weight: 500;
}
</style>