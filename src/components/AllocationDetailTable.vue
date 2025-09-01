<script setup lang="ts">
import type { VDataTableServer } from 'vuetify/components'

// --- 型定義 ---
type Headers = VDataTableServer['$props']['headers']

interface MonthlyAllocation {
  hours: number;
  bgColor: string;
}
interface AllocationItem {
  [key: string]: string | number | MonthlyAllocation | null;
  id: number;
  name: string;
  task: string;
  stageRate: number;
  totalCost: number;
  '2025年7月': MonthlyAllocation | null;
  '2025年8月': MonthlyAllocation | null;
  '2025年9月': MonthlyAllocation | null;
}

// --- Props & Emits ---
// 親コンポーネントから渡されるデータ
defineProps<{
  headers: Headers,
  items: AllocationItem[],
  months: string[]
}>()

// 親コンポーネントへ通知するイベント
const emit = defineEmits<{
  (e: 'delete-item', item: AllocationItem): void
}>()


// --- 関数 ---
// テーブルのセル表示用のヘルパー関数
const getMonthlyAllocation = (item: unknown, month: string): MonthlyAllocation | null => {
  const rawItem = (item as { raw: unknown }).raw as AllocationItem
  if (!rawItem) {
    return null
  }
  const data = rawItem[month]

  if (data && typeof data === 'object' && 'hours' in data) {
    return data as MonthlyAllocation
  }
  return null
}
</script>

<template>
  <v-card>
    <v-card-title>受託工数 詳細</v-card-title>
    <v-data-table
      :headers="headers"
      :items="items"
      :hide-default-footer="true"
      disable-pagination
    >
      <template
        v-for="month in months"
        #[`item.${month}`]="{ item }"
        :key="month"
      >
        <div v-if="getMonthlyAllocation(item, month) as MonthlyAllocation | null">
          <div
            class="pa-1 text-center"
            :style="{ backgroundColor: getMonthlyAllocation(item, month)!.bgColor }"
          >
            {{ getMonthlyAllocation(item, month)!.hours }}h
          </div>
        </div>
      </template>

      <template #[`item.totalCost`]="{ value }">
        ¥{{ value.toLocaleString() }}
      </template>

      <template #[`item.actions`]="{ item }">
        <v-btn
          icon="mdi-delete"
          variant="text"
          color="error"
          size="small"
          @click="emit('delete-item', item.raw as unknown as AllocationItem)"
        />
      </template>
    </v-data-table>
  </v-card>
</template>