<template>
  <v-card>
    <v-card-title>月間工数</v-card-title>
    <div class="table-container">
<v-table
  density="compact"
  style="min-width: 1000px;"
>
        <thead>
          <tr>
            <th
              class="sticky-col first-col"
              style="width: 120px;"
            >
              工程
            </th>
            <th
              class="sticky-col second-col"
              style="width: 120px;"
            >
              ステージ
            </th>
            <th
              v-for="month in months"
              :key="month"
              class="text-center"
              style="width: 150px;"
            >
              {{ month }}
            </th>
          </tr>
        </thead>
        <tbody>
          <template
            v-for="process in processes"
            :key="process.key"
          >
            <tr
              v-for="(stage, stageIndex) in stages"
              :key="stage.key"
            >
              <td
                v-if="stageIndex === 0"
                :rowspan="stages.length"
                class="font-weight-bold sticky-col first-col"
              >
                {{ process.name }}
              </td>
              <td class="sticky-col second-col">
                {{ stage.name }}
              </td>
              <td
                v-for="month in months"
                :key="month"
              >
                <v-text-field
                  v-model.number="effortData[process.key][stage.key][month]"
                  density="compact"
                  variant="outlined"
                  hide-details
                  type="number"
                />
              </td>
            </tr>
            <v-divider />
          </template>
        </tbody>
      </v-table>
    </div>
  </v-card>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'

const emit = defineEmits(['update:effort-data'])

// 親から期間データを受け取る
const props = defineProps<{
  startDate: Date | null
  endDate: Date | null
  activeStages: Array<{ name: string, rate: number, key?: string }> // activeStagesを受け取る
}>()

const processes = [
  { key: 'design', name: '設計' },
  { key: 'develop', name: '製造' },
  { key: 'unitTest', name: '単体テスト' },
  { key: 'it', name: 'IT' },
  { key: 'other', name: 'その他' },
]
const stages = [
  { key: 'stage1', name: 'ステージ1' },
  { key: 'stage2', name: 'ステージ2' },
  { key: 'stage3', name: 'ステージ3' },
  { key: 'stage4', name: 'ステージ4' },
]

// propsの期間を元に、月リストを動的に生成する
const months = computed((): string[] => {
  if (!props.startDate || !props.endDate) {return []}

  const start = new Date(props.startDate.getFullYear(), props.startDate.getMonth(), 1)
  const end = props.endDate
  const monthList: string[] = []
  
  let current = start
  while (current <= end) {
    monthList.push(`${current.getFullYear()}年${current.getMonth() + 1}月`)
    current.setMonth(current.getMonth() + 1)
  }
  return monthList
})


const effortData = ref<Record<string, Record<string, Record<string, number | null>>>>({})

// データ構造を初期化する関数
const initializeEffortData = () => {
  const data: Record<string, Record<string, Record<string, number | null>>> = {}
  for (const process of processes) {
    data[process.key] = {}
    for (const stage of stages) {
      data[process.key][stage.key] = {}
      for (const month of months.value) {
        data[process.key][stage.key][month] = null
      }
    }
  }
  effortData.value = data
}

// 期間が変わるたびにデータ構造を再初期化
watch([() => props.startDate, () => props.endDate], initializeEffortData, { immediate: true })

watch(effortData, (newData) => {
  emit('update:effort-data', newData)
}, { deep: true })
</script>

<style scoped>
.table-container {
  overflow-x: auto;
}

.sticky-col {
  position: sticky;
  z-index: 2;
  background: white;
}

.first-col {
  left: 0;
}

.second-col {
  left: 120px; /* 1列目の幅と合わせる */
  border-right: 1px solid #e0e0e0;
}

tbody tr:not(:last-child) {
  border-bottom: none !important;
}
td[rowspan] {
  vertical-align: middle;
  border-right: 1px solid #e0e0e0;
}
</style>