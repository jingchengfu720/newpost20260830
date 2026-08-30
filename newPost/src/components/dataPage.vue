<template>
  <div class="btnclass">
    <span>{{ fisrdata.name }}</span>
    <span>{{ fisrdata.age }}</span>
    <button @click="btnClick">调整page1</button>
    <button @click="btnClick2">调整page2</button>
    <span>{{ newName }}</span>
    <span>{{ agedata.age }}</span>
    <span>{{ arr4 }}</span>
    <!-- 直接遍历过滤后的计算属性 listShow -->
    <div v-for="item in listShow" :key="item.index">
      <span>{{ item.name }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, reactive, ref } from "vue"
const emit = defineEmits(['chanleData'])
import { useRouter } from 'vue-router'

const arr3 = [1, 2, 3]

const arr4 = computed(() => {
  return arr3.length < 4 ? 'aaaa' : "bbb"
})

// 过滤 index>2 的数据，逻辑没问题
const listShow = computed(() => {
  return list.filter(item => item.index > 0)
})

const list = reactive([
  { name: 'aaa', index: 1 },
  { name: 'bbb', index: 2 },
  { name: 'ccc', index: 3 },
  { name: 'ddd', index: 4 },
  { name: 'eee', index: 5 },
])

const num = ref(11)
const arr = ref(1)
const arr2 = 3
const router = useRouter()
const fisrdata = ref({ name: 'fujingcheng', age: 19, sex: '男' })

const props = defineProps({
  newName: String,
  oldName: Object,
  viewdata: String
})

const agedata = reactive({
  name: "fujingcheng",
  age: 100
})

function btnClick() {
  agedata.age = "11111111fffff"
  console.log(agedata.age)
  arr.value++
  console.log(arr.value)
  emit('chanleData', 'view1')
  router.push({ name: "RouterModel" })
}

function btnClick2() {
  emit('chanleData', 'view2')
  // 修复 router.push 错误第二个参数
  router.push({ name: "page2" })
}
</script>

<style scoped>
.btnclass {
  width: 200px;
  min-height: 120px;
  background-color: #fff;
  border: 1px solid #eee;
}
</style>
