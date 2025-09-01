<template>
  <v-card>
    <v-card-text>
      <h2 class="mb-4">
        基本情報
      </h2>
      <v-row>
        <v-col cols="12">
          <v-textarea
            label="プロジェクト概要"
            variant="outlined"
            rows="3"
          />
        </v-col>

        <v-col
          cols="12"
          md="6"
        >
          <v-menu
            v-model="startDateMenu"
            :close-on-content-click="false"
            location="end"
          >
            <template #activator="{ props }">
              <v-text-field
                :model-value="formatDate(startDate)"
                v-bind="props"
                label="工程開始日"
                variant="outlined"
                density="compact"
                prepend-inner-icon="mdi-calendar"
                readonly
              />
            </template>
            <v-date-picker
              v-model="startDate"
              hide-header
              @update:model-value="startDateMenu = false"
            />
          </v-menu>
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <v-menu
            v-model="endDateMenu"
            :close-on-content-click="false"
            location="end"
          >
            <template #activator="{ props }">
              <v-text-field
                :model-value="formatDate(endDate)"
                v-bind="props"
                label="終了日"
                variant="outlined"
                density="compact"
                prepend-inner-icon="mdi-calendar"
                readonly
              />
            </template>
            <v-date-picker
              v-model="endDate"
              hide-header
              @update:model-value="endDateMenu = false"
            />
          </v-menu>
        </v-col>
        <v-col cols="12">
          <label class="text-caption">システム分類</label>
          </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const emit = defineEmits(['update:period'])


// 期間入力用のデータ
const startDate = ref<Date | null>(new Date('2025-11-08'))
const endDate = ref<Date | null>(new Date('2026-02-04'))
const startDateMenu = ref(false)
const endDateMenu = ref(false)

// 日付が変更されたら、親コンポーネントに通知する
watch([startDate, endDate], ([newStart, newEnd]) => {
  emit('update:period', { start: newStart, end: newEnd })
})

// 日付フォーマット用の関数
const formatDate = (date: Date | null): string => {
  if (!date) {return ''}
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}年${month}月${day}日`
}
</script>