<template>
  <div class="menu-container">
    <!-- 操作按钮 -->
    <div class="menu-header">
      <el-button type="primary" icon="el-icon-plus" @click="addMenu">新增菜单</el-button>
      <el-button type="success" icon="el-icon-refresh" @click="loadMenuTree">刷新</el-button>
    </div>
    
    <!-- 菜单树表格 -->
    <el-table
      :data="menuTableData"
      border
      style="width: 100%; margin-top: 10px;"
      row-key="id"
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
    >
      <el-table-column label="菜单名称" prop="menuName"></el-table-column>
      <el-table-column label="菜单类型">
        <template slot-scope="scope">
          <dict-select
            dict-type="sys_menu_type"
            v-model="scope.row.menuType"
            disabled
          ></dict-select>
        </template>
      </el-table-column>
      <el-table-column label="路由地址" prop="path"></el-table-column>
      <el-table-column label="组件路径" prop="component"></el-table-column>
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
      <el-table-column label="操作" width="200">
        <template slot-scope="scope">
          <el-button size="mini" type="primary" @click="editMenu(scope.row)">编辑</el-button>
          <el-button size="mini" type="danger" @click="deleteMenu(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <!-- 新增/编辑弹窗 -->
    <el-dialog
      title="菜单编辑"
      :visible.sync="dialogVisible"
      width="500px"
    >
      <el-form
        ref="menuForm"
        :model="menuForm"
        :rules="menuRules"
        label-width="100px"
      >
<el-form-item label="上级菜单" prop="parentId">
  <el-cascader
    v-model="menuForm.parentId"
    :options="menuTree"
    :props="{ value: 'id', label: 'menuName', children: 'children' }"
    placeholder="请选择上级菜单"
    clearable
  ></el-cascader>
</el-form-item>
        <el-form-item label="菜单名称" prop="menuName">
          <el-input v-model="menuForm.menuName" placeholder="请输入菜单名称"></el-input>
        </el-form-item>
        <el-form-item label="菜单类型" prop="menuType">
          <dict-select
            dict-type="sys_menu_type"
            v-model="menuForm.menuType"
            placeholder="请选择菜单类型"
          ></dict-select>
        </el-form-item>
        <el-form-item label="路由地址" prop="path">
          <el-input v-model="menuForm.path" placeholder="请输入路由地址"></el-input>
        </el-form-item>
        <el-form-item label="组件路径" prop="component">
          <el-input v-model="menuForm.component" placeholder="请输入组件路径"></el-input>
        </el-form-item>
        <el-form-item label="图标" prop="icon">
          <el-input v-model="menuForm.icon" placeholder="请输入图标类名"></el-input>
        </el-form-item>
        <el-form-item label="排序" prop="sort">
          <el-input-number v-model="menuForm.sort" :min="0" :max="999"></el-input-number>
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <dict-select
            dict-type="sys_normal_disable"
            v-model="menuForm.status"
            placeholder="请选择状态"
          ></dict-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveMenu">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
import { getMenuTree } from '@/api/menu'
import DictSelect from '@/components/common/DictSelect'

export default {
  name: 'Menu',
  components: {
    DictSelect
  },
  data() {
    return {
      menuTree: [], // 菜单树
      menuTableData: [], // 菜单表格数据
      dialogVisible: false, // 弹窗显示状态
      menuForm: { // 菜单表单
        id: '',
        parentId: 0,
        menuName: '',
        menuType: '',
        path: '',
        component: '',
        icon: '',
        sort: 0,
        status: '1'
      },
      menuRules: { // 表单校验规则
        menuName: [
          { required: true, message: '请输入菜单名称', trigger: 'blur' }
        ],
        menuType: [
          { required: true, message: '请选择菜单类型', trigger: 'change' }
        ],
        status: [
          { required: true, message: '请选择状态', trigger: 'change' }
        ]
      }
    }
  },
  mounted() {
    this.loadMenuTree()
  },
  methods: {
    // 加载菜单树
    async loadMenuTree() {
      try {
        const res = await getMenuTree()
        this.menuTree = res.data
        this.menuTableData = JSON.parse(JSON.stringify(res.data))
      } catch (err) {
        this.$message.error('加载菜单失败')
        console.error(err)
      }
    },
    // 新增菜单
    addMenu() {
      this.resetForm()
      this.dialogVisible = true
    },
    // 编辑菜单
    editMenu(row) {
      this.menuForm = JSON.parse(JSON.stringify(row))
      this.dialogVisible = true
    },
    // 删除菜单
    deleteMenu(row) {
      this.$confirm('确定要删除该菜单吗？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(async () => {
        try {
          // TODO: 调用删除接口
          this.$message.success('删除成功')
          this.loadMenuTree()
        } catch (err) {
          this.$message.error('删除失败')
          console.error(err)
        }
      })
    },
    // 保存菜单
    async saveMenu() {
      try {
        await this.$refs.menuForm.validate()
        // TODO: 调用新增/编辑接口
        this.$message.success('保存成功')
        this.dialogVisible = false
        this.loadMenuTree()
      } catch (err) {
        console.error('表单校验失败：', err)
      }
    },
    // 重置表单
    resetForm() {
      this.menuForm = {
        id: '',
        parentId: 0,
        menuName: '',
        menuType: '',
        path: '',
        component: '',
        icon: '',
        sort: 0,
        status: '1'
      }
      if (this.$refs.menuForm) {
        this.$refs.menuForm.resetFields()
      }
    }
  }
}
</script>

<style scoped>
.menu-container {
  padding: 10px;
}

.menu-header {
  margin-bottom: 10px;
}
</style>