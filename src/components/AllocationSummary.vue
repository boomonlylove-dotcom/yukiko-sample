<template>
  <v-row>
    <v-col
      v-for="summary in summaryCards"
      :key="summary.title"
      cols="12"
      md
    >
      <v-card
        :color="summary.color"
        variant="tonal"
      >
        <v-card-text>
          <div class="text-caption">
            {{ summary.title }}
          </div>
          <div class="text-h5 font-weight-bold">
            {{ summary.value }}
            <span
              v-if="summary.unit"
              class="text-body-1"
            >{{ summary.unit }}</span>
          </div>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  totalBudget: number,
  unallocatedBudget: number,
  stageRates: Array<{ name: string, rate: number }>
}>()

const summaryCards = computed(() => {
  const cards = [
    { title: '総予算', value: props.totalBudget.toLocaleString(), unit: '円' },
    { title: '未割り振り予算', value: props.unallocatedBudget.toLocaleString(), unit: '円', color: 'warning' },
  ]

  // ステージ毎の未割り振り時間を計算して追加
  for (const stage of props.stageRates) {
    const unallocatedHours = props.unallocatedBudget / stage.rate
    cards.push({
      title: `未割り振り (${stage.name}換算)`,
      value: unallocatedHours.toFixed(2),
      unit: 'h',
    })
  }

  return cards
})
</script>