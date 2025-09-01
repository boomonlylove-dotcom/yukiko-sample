<template>
  <v-card>
    <v-card-text>
      <div class="d-flex align-center mb-4">
        <h2 class="text-h6">
          工数入力 (手入力)
        </h2>
      </div>

      <v-divider class="my-4" />

      <v-row class="font-weight-bold text-grey-darken-2 d-none d-md-flex header-row rounded mb-2">
        <v-col
          class="text-center"
          md="2"
        >
          アワーレート
        </v-col>
        <v-col
          class="text-center"
          md="3"
        >
          タスク
        </v-col>
        <v-col
          class="text-center"
          md="3"
        >
          要件分類
        </v-col>
        <v-col
          class="text-center"
          md="2"
        >
          要件
        </v-col>
        <v-col
          class="text-center"
          md="1"
        >
          その他
        </v-col>
        <v-col
          class="text-right text-center"
          md="1"
        >
          合計/金額
        </v-col>
      </v-row>

      <v-row
        v-for="item in effortItems"
        :key="item.id"
        align="center"
        class="my-1"
      >
        <v-col
          class="pa-1"
          md="2"
        >
          <v-select
            v-model="item.stageRate"
            density="compact"
            hide-details
            item-title="name"
            item-value="rate"
            :items="stageRates"
            variant="outlined"
            :disabled="props.disabled"
          >
            <template #selection="{ item: selItem }">
              <span class="text-caption text-no-wrap">{{ selItem.title }}</span>
            </template>
          </v-select>
        </v-col>
        <v-col
          class="pa-1"
          md="3"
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
          md="3"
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
          md="2"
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
          class="pa-1"
          md="1"
        >
          <v-text-field
            v-model.number="item.hours"
            density="compact"
            hide-details
            type="number"
            suffix="h"
            variant="outlined"
            :disabled="props.disabled"
          />
        </v-col>
        <v-col
          class="text-right pa-1"
          md="1"
        >
          <div>{{ (item.hours || 0).toFixed(2) }}</div>
          <div class="font-weight-bold">
            ¥ {{ ((item.hours || 0) * item.stageRate).toLocaleString() }}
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
        <div class="text-right text-h6">
          総合計: {{ grandTotalHours.toFixed(2) }}h / ¥ {{ grandTotal.toLocaleString() }}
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
const emit = defineEmits(['update:total', 'update:tasks'])

interface EffortItem {
  id: number
  stageRate: number
  task: string
  category: string
  requirements: string
  hours: number
}

// ステージごとの単価設定
const stageRates = ref([
  { name: 'ステージ1', rate: 3000 },
  { name: 'ステージ2', rate: 4000 },
  { name: 'ステージ3', rate: 5000 },
  { name: 'ステージ4', rate: 6000 },
])

let nextId = 0
const effortItems = ref<EffortItem[]>([
  { id: nextId++, stageRate: 3000, task: '品質チェック', category: 'その他', requirements: 'その他', hours: 0 },
])

const addEffortItem = (): void => {
  const lastItem = effortItems.value[effortItems.value.length - 1]
  const lastItemStage = lastItem?.stageRate || 3000
  effortItems.value.push({ id: nextId++, stageRate: lastItemStage, task: '', category: '', requirements: '', hours: 0 })
}

const grandTotalHours = computed((): number => {
  return effortItems.value.reduce((sum, item) => sum + (item.hours || 0), 0)
})

const grandTotal = computed((): number => {
  return effortItems.value.reduce((sum, item) => sum + ((item.hours || 0) * item.stageRate), 0)
})

watch(grandTotal, (): void => {
  emit('update:total', {
    hours: grandTotalHours.value,
    amount: grandTotal.value,
  })
}, { immediate: true })

watch(effortItems, (newTasks) => {
  emit('update:tasks', newTasks.map(task => ({
    task: task.task,
    category: task.category,
    requirements: task.requirements,
  })))
}, { deep: true, immediate: true })
</script>

<style scoped>
.header-row {
  background-color: #e0f4ff;
}
</style>