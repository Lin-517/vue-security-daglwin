<template>
  <el-select
    v-model="value"
    :placeholder="placeholder"
    :disabled="disabled"
    @change="handleChange"
    clearable
  >
    <el-option
      v-for="item in dictData"
      :key="item.dictValue"
      :label="item.dictLabel"
      :value="item.dictValue"
    ></el-option>
  </el-select>
</template>

<script>
import { getDictDataByType } from '@/api/dict'

export default {
  name: 'DictSelect',
  props: {
    // 字典类型
    dictType: {
      type: String,
      required: true
    },
    // 绑定值
    value: {
      type: [String, Number],
      default: ''
    },
    // 占位符
    placeholder: {
      type: String,
      default: '请选择'
    },
    // 是否禁用
    disabled: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      dictData: []
    }
  },
  watch: {
    dictType: {
      immediate: true,
      handler() {
        this.loadDictData()
      }
    }
  },
  methods: {
    // 加载字典数据
    async loadDictData() {
      try {
        const res = await getDictDataByType(this.dictType)
        this.dictData = res.data
      } catch (err) {
        this.$message.error('加载字典数据失败')
        console.error(err)
      }
    },
    // 值改变事件
    handleChange(val) {
      this.$emit('input', val)
      this.$emit('change', val)
    }
  }
}
</script>