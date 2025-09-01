<template>
  <v-card class="mb-6">
    <v-card-title>受託工数 割り当て</v-card-title>
    <v-card-text>
      <v-row>
        <v-col
          cols="12"
          md="2"
        >
          <v-select
            v-model="newAllocation.name"
            label="名前"
            :items="['山田太郎', '馬場 由生子']"
            variant="outlined"
            density="compact"
          />
        </v-col>
        <v-col
          cols="12"
          md="2"
        >
          <v-select
            v-model="newAllocation.task"
            label="タスク"
            :items="['データ移行', 'ユーザーテスト', 'DB設計']"
            variant="outlined"
            density="compact"
          />
        </v-col>
        <v-col
          cols="12"
          md="2"
        >
          <v-select
            v-model="newAllocation.stage"
            label="ステージ"
            :items="stageRates"
            item-title="name"
            item-value="rate"
            variant="outlined"
            density="compact"
          />
        </v-col>
        <v-col
          cols="12"
          md="2"
        >
          <v-menu
            v-model="fromMenu"
            :close-on-content-click="false"
            location="end"
          >
            <template #activator="{ props }">
              <v-text-field
                :model-value="formatDate(newAllocation.from)"
                v-bind="props"
                label="期間 From"
                variant="outlined"
                density="compact"
                prepend-inner-icon="mdi-calendar"
                readonly
              />
            </template>
            <v-date-picker
              v-model="newAllocation.from"
              hide-header
              @update:model-value="fromMenu = false"
            />
          </v-menu>
        </v-col>
        <v-col
          cols="12"
          md="2"
        >
          <v-menu
            v-model="toMenu"
            :close-on-content-click="false"
            location="end"
          >
            <template #activator="{ props }">
              <v-text-field
                :model-value="formatDate(newAllocation.to)"
                v-bind="props"
                label="期間 To"
                variant="outlined"
                density="compact"
                prepend-inner-icon="mdi-calendar"
                readonly
              />
            </template>
            <v-date-picker
              v-model="newAllocation.to"
              hide-header
              @update:model-value="toMenu = false"
            />
          </v-menu>
        </v-col>
        <v-col
          cols="12"
          md="2"
        >
          <v-text-field
            v-model.number="newAllocation.hours"
            label="受託工数(h)"
            type="number"
            variant="outlined"
            density="compact"
          />
        </v-col>
      </v-row>
    </v-card-text>
    <v-card-actions>
      <v-spacer />
      <v-btn
        color="primary"
        variant="flat"
        @click="addAllocation"
      >
        割り当て
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits(['add-allocation'])

const fromMenu = ref(false)
const toMenu = ref(false)

const stageRates = ref([
  { name: 'ステージ1', rate: 3000 },
  { name: 'ステージ2', rate: 4000 },
  { name: 'ステージ3', rate: 5000 },
])

const newAllocation = ref({
  name: '',
  task: '',
  stage: 3000,
  from: null as Date | null,
  to: null as Date | null,
  hours: 0,
})

const addAllocation = (): void => {
  emit('add-allocation', { ...newAllocation.value })
  newAllocation.value = {
    name: '',
    task: '',
    stage: 3000,
    from: null,
    to: null,
    hours: 0,
  }
}

const formatDate = (date: Date | null): string => {
  if (!date) {return ''}
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}年${month}月${day}日`
}
</script>