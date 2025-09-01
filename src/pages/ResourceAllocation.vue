<template>
  <v-container fluid>
    <div class="d-flex align-center mb-4">
      <h1 class="text-h5">
        受託工数入力
      </h1>
    </div>

    <v-row class="mb-6">
      <v-col
        cols="12"
        md="4"
      >
        <v-card>
          <v-card-text>
            <div class="text-caption">
              受託工数ID
            </div>
            <div class="text-h6 font-weight-bold">
              新規採番予定
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-card class="mb-6">
      <v-card-title>対象見積</v-card-title>
      <v-card-text>
        <v-autocomplete
          v-model="selectedEstimates"
          label="見積を検索 (見積IDまたはプロジェクト名)"
          :items="['[100011] りんごPJ_7月', '[100012] りんごPJ_8月', '[100013] りんごPJ_9月']"
          multiple
          chips
          closable-chips
          variant="outlined"
          density="compact"
          hide-details
        />
      </v-card-text>
    </v-card>

    <AllocationSummary
      :total-budget="totalBudget"
      :unallocated-budget="unallocatedBudget"
      :stage-rates="stageRates"
    />

    <AllocationInputForm
      class="mt-6"
      @add-allocation="handleNewAllocation"
    />

    <AllocationDetailTable
      class="mt-6"
      :headers="allocationHeaders"
      :items="allocationItems"
      :months="months"
      @delete-item="deleteItem"
    />

    <v-row class="mt-6">
      <v-col
        cols="12"
        md="4"
      >
        <v-card>
          <v-card-title>月別コスト集計</v-card-title>
          <v-list-item
            v-for="month in monthlySummary"
            :key="month.name"
          >
            <v-list-item-title>{{ month.name }}</v-list-item-title>
            <template #append>
              <span class="font-weight-bold">¥{{ month.cost.toLocaleString() }}</span>
            </template>
          </v-list-item>
        </v-card>
      </v-col>
      <v-col
        cols="12"
        md="4"
      >
        <v-card>
          <v-card-title>メンバー別の受託工数 (今月)</v-card-title>
          <v-list-item
            v-for="member in memberWorkload"
            :key="member.name"
          >
            <v-list-item-title>{{ member.name }}</v-list-item-title>
            <template #append>
              <span class="font-weight-bold">{{ member.allocated }}h / {{ member.capacity }}h</span>
            </template>
          </v-list-item>
        </v-card>
      </v-col>
      <v-col
        cols="12"
        md="4"
      >
        <v-card>
          <v-card-title>採算シミュレーション</v-card-title>
          <v-card-text>
            <v-alert
              variant="tonal"
              color="success"
              icon="mdi-calculator"
            >
              <div>
                <div class="text-subtitle-1">
                  予測粗利
                </div>
                <div class="text-h5 font-weight-bold">
                  ¥ {{ profitability.profit.toLocaleString() }}
                </div>
                <div class="text-caption mt-2">
                  総見積金額 (¥{{ profitability.totalEstimate.toLocaleString() }}) - 総割り振り費用 (¥{{ profitability.totalAllocated.toLocaleString() }})
                </div>
              </div>
            </v-alert>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import type { VDataTableServer } from 'vuetify/components'
import AllocationSummary from '@/components/AllocationSummary.vue'
import AllocationInputForm from '@/components/AllocationInputForm.vue'
import AllocationDetailTable from '@/components/AllocationDetailTable.vue'

// --- 型定義 ---
type Headers = VDataTableServer['$props']['headers']

interface MonthlyAllocation {
  hours: number;
  bgColor: string;
}
interface AllocationItem {
  id: number;
  name: string;
  task: string;
  stageRate: number;
  totalCost: number;
  '2025年7月': MonthlyAllocation | null;
  '2025年8月': MonthlyAllocation | null;
  '2025年9月': MonthlyAllocation | null;
  [key: string]: string | number | MonthlyAllocation | null;
}
interface NewAllocationData {
  name: string;
  task: string;
  stage: number;
  from: Date | null;
  to: Date | null;
  hours: number;
}


// --- リアクティブなデータ ---
const selectedEstimates = ref(['[100011] りんごPJ_7月', '[100012] りんごPJ_8月'])
const totalBudget = ref(3000000)
const stageRates = ref([
  { name: 'ステージ1', rate: 3000 },
  { name: 'ステージ2', rate: 4000 },
  { name: 'ステージ3', rate: 5000 },
])
const memberCapacities: Record<string, number> = {
  '山田太郎': 160,
  '馬場 由生子': 160,
}
const months = ['2025年7月', '2025年8月', '2025年9月']

let nextId = 0
const allocationItems = ref<AllocationItem[]>([
  {
    id: nextId++,
    name: '山田 太郎',
    task: 'ユーザーテスト',
    stageRate: 3000,
    '2025年7月': { hours: 40, bgColor: '#E8F5E9' },
    '2025年8月': { hours: 30, bgColor: '#E8F5E9' },
    '2025年9月': null,
    totalCost: 210000,
  },
  {
    id: nextId++,
    name: '馬場 由生子',
    task: 'データ移行',
    stageRate: 3000,
    '2025年7月': null,
    '2025年8月': { hours: 20, bgColor: '#E8F5E9' },
    '2025年9月': { hours: 80, bgColor: '#E8F5E9' },
    totalCost: 300000,
  },
])

// --- 関数 ---
const handleNewAllocation = (newAllocationData: NewAllocationData): void => {
  const totalCost = newAllocationData.hours * newAllocationData.stage
  const monthlyData: { [key: string]: MonthlyAllocation | null } = {}
  if (newAllocationData.from) {
    const monthKey = `${newAllocationData.from.getFullYear()}年${String(newAllocationData.from.getMonth() + 1).padStart(2, '0')}月`
    if (months.includes(monthKey)) {
      monthlyData[monthKey] = { hours: newAllocationData.hours, bgColor: '#B3E5FC' }
    }
  }
  const newItem: AllocationItem = {
    id: nextId++,
    name: newAllocationData.name,
    task: newAllocationData.task,
    stageRate: newAllocationData.stage,
    totalCost: totalCost,
    '2025年7月': null,
    '2025年8月': null,
    '2025年9月': null,
    ...monthlyData,
  }
  allocationItems.value.push(newItem)
}
const deleteItem = (itemToDelete: AllocationItem): void => {
  allocationItems.value = allocationItems.value.filter(item => item.id !== itemToDelete.id)
}

// --- 計算プロパティ ---
const totalAllocatedCost = computed((): number => {
  return allocationItems.value.reduce((sum, item) => sum + item.totalCost, 0)
})
const unallocatedBudget = computed((): number => {
  return totalBudget.value - totalAllocatedCost.value
})
const monthlySummary = computed(() => {
  const summary: Record<string, number> = {}
  for (const month of months) {
    summary[month] = 0
  }
  for (const item of allocationItems.value) {
    for (const month of months) {
      const monthData = item[month] as MonthlyAllocation | null
      if (monthData) {
        summary[month] += monthData.hours * item.stageRate
      }
    }
  }
  return Object.entries(summary).map(([name, cost]) => ({ name, cost }))
})
const memberWorkload = computed(() => {
  const summary: Record<string, { allocated: number, capacity: number }> = {}
  for (const item of allocationItems.value) {
    if (!summary[item.name]) {
      summary[item.name] = { allocated: 0, capacity: memberCapacities[item.name] || 160 }
    }
    for (const month of months) {
      const monthData = item[month] as MonthlyAllocation | null
      if (monthData) {
        summary[item.name].allocated += monthData.hours
      }
    }
  }
  return Object.entries(summary).map(([name, data]) => ({ name, ...data }))
})
const profitability = computed(() => {
  return {
    totalEstimate: totalBudget.value,
    totalAllocated: totalAllocatedCost.value,
    profit: totalBudget.value - totalAllocatedCost.value,
  }
})
const allocationHeaders = ref<Headers>([
  { title: '名前', key: 'name', sortable: false },
  { title: 'タスク', key: 'task', sortable: false },
  ...months.map(month => ({ title: month, key: month, sortable: false })),
  { title: '合計金額', key: 'totalCost', sortable: false, align: 'end' },
  { title: 'アクション', key: 'actions', sortable: false, align: 'center' },
])
</script>