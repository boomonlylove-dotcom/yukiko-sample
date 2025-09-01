<template>
  <v-card>
    <v-card-text>
      <div class="d-flex align-center mb-4">
        <h2 class="text-h6">
          工数入力 (工程比率)
        </h2>
        <v-spacer />
        <v-btn
          color="primary"
          :prepend-icon="settingsOpen ? 'mdi-chevron-up' : 'mdi-chevron-down'"
          :disabled="props.disabled"
          @click="settingsOpen = !settingsOpen"
        >
          工程比率/アワーレート
        </v-btn>
      </div>

      <v-expand-transition>
        <div v-if="settingsOpen">
          <v-row
            align="center"
            class="mt-4"
          >
            <v-col
              class="text-right text-caption"
              md="6"
            >
              工程比率
            </v-col>
            <v-col
              v-for="process in processes"
              :key="process"
              md="1"
            >
              <v-text-field
                v-model.number="processRatios[process]"
                density="compact"
                hide-details
                :label="processLabels[process]"
                type="number"
                variant="outlined"
                :disabled="props.disabled"
              />
            </v-col>
            <v-col md="2" />
          </v-row>
          <v-row
            align="center"
            class="mt-2"
          >
            <v-col
              class="text-right text-caption"
              md="6"
            >
              アワーレート
            </v-col>
            <v-col
              v-for="process in processes"
              :key="process"
              md="1"
            >
              <v-select
                v-model="stageRatesByProcess[process]"
                density="compact"
                hide-details
                item-title="name"
                item-value="rate"
                :items="stageRates"
                :label="processLabels[process]"
                variant="outlined"
                :disabled="props.disabled"
              >
                <template #selection="{ item }">
                  <span class="text-caption text-no-wrap">{{ item.title }}</span>
                </template>
              </v-select>
            </v-col>
            <v-col md="2" />
          </v-row>
        </div>
      </v-expand-transition>

      <v-divider class="my-4" />

      <v-row
        v-if="!props.disabled"
        class="font-weight-bold text-grey-darken-2 d-none d-md-flex header-row rounded mb-2"
      >
        <v-col
          class="pa-1 d-flex align-center justify-center"
          md="2"
        >
          タスク
        </v-col>
        <v-col
          class="pa-1 d-flex align-center justify-center"
          md="2"
        >
          要件分類
        </v-col>
        <v-col
          class="pa-1 d-flex align-center justify-center"
          md="3"
        >
          要件
        </v-col>
        <v-col
          v-for="process in processes"
          :key="process"
          class="pa-1 d-flex align-center justify-center"
        >
          <div
            class="kousu-header"
            :class="{
              pinned: baseProcess === process,
              'text-grey': baseProcess !== process
            }"
            @click="props.disabled ? null : setBaseProcess(process)"
          >
            {{ processLabels[process] }}
            <v-icon
              v-if="baseProcess === process"
              class="ml-1"
              size="x-small"
            >
              mdi-pin
            </v-icon>
          </div>
        </v-col>
        <v-col
          class="pa-1 d-flex align-center justify-center"
          md="1"
        >
          合計/金額
        </v-col>
      </v-row>

      <v-row
        v-else
        class="font-weight-bold text-grey-darken-2 d-none d-md-flex header-row rounded mb-2"
      >
        <v-col
          class="text-center pa-1 py-3"
          md="2"
        >
          タスク
        </v-col>
        <v-col
          class="text-center pa-1 py-3"
          md="2"
        >
          要件分類
        </v-col>
        <v-col
          class="text-center pa-1 py-3"
          md="3"
        >
          要件
        </v-col>
        <v-col
          v-for="process in processes"
          :key="process"
          class="text-center pa-1 py-3"
          md="1"
        >
          {{ processLabels[process] }}
        </v-col>
        <v-col
          class="text-center pa-1 py-3"
          md="1"
        >
          合計/金額
        </v-col>
      </v-row>


      <v-row
        v-for="item in effortItems"
        :key="item.id"
        align="center"
      >
        <v-col
          class="pa-1"
          md="2"
        >
          <v-text-field
            v-model="item.task"
            density="compact"
            hide-details
            variant="outlined"
            :disabled="props.disabled"
          />
        </v-col>
        <v-col
          class="pa-1"
          md="2"
        >
          <v-text-field
            v-model="item.category"
            density="compact"
            hide-details
            variant="outlined"
            :disabled="props.disabled"
          />
        </v-col>
        <v-col
          class="pa-1"
          md="3"
        >
          <v-text-field
            v-model="item.requirements"
            density="compact"
            hide-details
            variant="outlined"
            :disabled="props.disabled"
          />
        </v-col>
        <v-col
          v-for="process in processes"
          :key="process"
          class="pa-1"
          md="1"
        >
          <v-text-field
            v-model.number="item[process]"
            :bg-color="baseProcess !== process && !props.disabled ? 'grey-lighten-3' : 'white'"
            density="compact"
            :disabled="baseProcess !== process || props.disabled"
            hide-details
            type="number"
            variant="outlined"
            @input="recalculateRow(item)"
          />
        </v-col>
        <v-col
          v-if="rowTotalsMap[item.id]"
          class="pa-1 text-right"
          md="1"
        >
          <div>{{ rowTotalsMap[item.id].totalHours.toFixed(2) }}</div>
          <div class="font-weight-bold">
            ¥ {{ rowTotalsMap[item.id].totalAmount.toLocaleString() }}
          </div>
        </v-col>
      </v-row>
      <div class="d-flex justify-space-between align-center mt-4">
        <v-btn
          color="grey-darken-1"
          prepend-icon="mdi-plus"
          variant="text"
          :disabled="props.disabled"
          @click="addEffortItem"
        >
          作業項目を追加
        </v-btn>
        <div
          v-if="grandTotal"
          class="text-right text-h6"
        >
          総合計 {{ grandTotal.hours.toFixed(2) }}h / ¥ {{ grandTotal.amount.toLocaleString() }}
        </div>
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  disabled?: boolean
}>()

const settingsOpen = ref(false)
const emit = defineEmits(['update:totals', 'update:tasks'])

type ProcessName = 'design' | 'develop' | 'unitTest' | 'it'
const processes: ProcessName[] = ['design', 'develop', 'unitTest', 'it']

const processLabels: Record<ProcessName, string> = {
  design: '設計',
  develop: '製造',
  unitTest: '単体テスト',
  it: 'IT',
}

interface EffortItem {
  [key: string]: string | number |boolean
  id: number
  task: string
  category: string
  requirements: string
  design: number
  develop: number
  unitTest: number
  it: number
}

const stageRates = ref([
  { name: 'ステージ1', rate: 3000 },
  { name: 'ステージ2', rate: 4000 },
  { name: 'ステージ3', rate: 5000 },
  { name: 'ステージ4', rate: 6000 },
])
const stageRatesByProcess = ref({
  design: 3000,
  develop: 3000,
  unitTest: 3000,
  it: 3000,
})

const baseProcess = ref<ProcessName>('design')
const processRatios = ref({
  design: 1,
  develop: 1.5,
  unitTest: 1,
  it: 1,
})

let nextId = 0
const effortItems = ref<EffortItem[]>([
  { id: 0, task: 'データ移行', category: 'Accessデータ移行', requirements: '〇〇の移行', design: 2, develop: 3, unitTest: 2, it: 2 },
  { id: 1, task: 'ユーザーテスト', category: 'その他', requirements: 'その他', design: 1, develop: 1.5, unitTest: 1, it: 1 },
])

const addEffortItem = (): void => {
  effortItems.value.push({ id: nextId++, task: '', category: '', requirements: '', design: 0, develop: 0, unitTest: 0, it: 0 })
}

const recalculateRow = (item: EffortItem): void => {
  const baseValue = Number(item[baseProcess.value] || 0)
  const baseRatio = Number(processRatios.value[baseProcess.value] || 0)
  if (baseRatio === 0) {
    return
  }

  for (const process of processes) {
    if (process !== baseProcess.value) {
      const targetRatio = Number(processRatios.value[process] || 0)
      item[process] = Number.parseFloat(((baseValue / baseRatio) * targetRatio).toFixed(2))
    }
  }
}

const setBaseProcess = (processName: ProcessName): void => {
  baseProcess.value = processName
  for (const item of effortItems.value) {
    recalculateRow(item)
  }
}

const rowTotalsMap = computed(() => {
  const map: { [key: number]: { totalHours: number, totalAmount: number } } = {}
  for (const item of effortItems.value) {
    let totalHours = 0
    let totalAmount = 0
    for (const process of processes) {
      const hours = Number(item[process]) || 0
      totalHours += hours
      totalAmount += hours * (stageRatesByProcess.value[process] || 0)
    }
    map[item.id] = { totalHours, totalAmount }
  }
  return map
})

const grandTotal = computed(() => {
  return Object.values(rowTotalsMap.value).reduce(
    (acc, current) => {
      acc.hours += current.totalHours
      acc.amount += current.totalAmount
      return acc
    },
    { hours: 0, amount: 0 },
  )
})

watch(effortItems, (newTasks) => {
  emit('update:tasks', newTasks)
}, { deep: true, immediate: true })

watch(grandTotal, (newValue) => {
  emit('update:totals', newValue)
}, { immediate: true })
</script>

<style scoped>
.header-row {
  background-color: #e0f4ff;
}

.kousu-header {
  cursor: pointer;
  transition: background-color 0.2s;
  padding: 8px;
  text-align: center;
  border-radius: 4px;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.kousu-header:hover {
  background-color: #f0f0f0;
}
.kousu-header.pinned {
  background-color: rgb(var(--v-theme-primary));
  color: white;
}

.inactive-header {
  background-color: #e0f4ff;
}
</style>