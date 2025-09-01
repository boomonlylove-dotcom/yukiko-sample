<template>
  <v-container fluid>
    <div class="d-flex align-center mb-4">
      <h1 class="text-h5">
        見積
      </h1>
      <v-menu
        v-if="currentStatus"
        :disabled="!isOwner"
      >
        <template #activator="{ props }">
          <v-chip
            v-bind="props"
            class="ml-4"
            :color="getStatusColor(currentStatus)"
            variant="elevated"
          >
            {{ currentStatus }}
            <v-icon
              v-if="isOwner"
              end
              icon="mdi-menu-down"
            />
          </v-chip>
        </template>
        <v-list dense>
          <v-list-item
            v-for="status in availableStatuses"
            :key="status"
            @click="currentStatus = status"
          >
            <v-list-item-title>{{ status }}</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>

      <v-spacer />

      <div v-if="currentEstimateId">
        <v-btn
          class="mr-2"
          prepend-icon="mdi-content-copy"
          variant="outlined"
          :disabled="!isEditable"
        >
          コピーして作成
        </v-btn>
      </div>
      <v-btn
        color="primary"
        prepend-icon="mdi-arrow-up-box"
        variant="outlined"
      >
        エクスポート
      </v-btn>
    </div>

    <v-row class="mb-6">
      <v-col
        cols="12"
        md="6"
      >
        <v-card>
          <v-card-text>
            <div class="text-caption">
              見積ID
            </div>
            <div class="text-h6 font-weight-bold">
              {{ currentEstimateId || '新規採番予定' }}
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <template v-if="basicInfoData && skillSetData">
      <ProjectBasicInfo
        :disabled="!isEditable"
        :initial-data="basicInfoData"
      />
      <!-- <ProjectSkillSet
        class="my-6"
        :disabled="!isEditable"
        :initial-data="skillSetData"
      /> -->
    </template>

    <ProjectEffortInput
      class="my-6"
      :disabled="!isEditable"
      @update:totals="handleRatioTotalsUpdate"
      @update:tasks="handleRatioTasksUpdate"
    />

    <ManualEffortInput
      class="my-6"
      :disabled="!isEditable"
      @update:total="handleManualTotalUpdate"
      @update:tasks="handleManualTasksUpdate"
    />

    <MonthlyEffortGrid />
    <TaskPeriodInput
      v-if="allTaskItems.length > 0"
      class="my-6"
      :task-items="allTaskItems"
    />

    <v-card class="mt-6">
      <v-card-text>
        <v-row align="center">
          <v-col cols="3">
            <v-select
              v-model="selectedStageRate"
              density="compact"
              hide-details
              item-title="name"
              item-value="rate"
              :items="stageRates"
              label="アワーレート"
              variant="outlined"
              :disabled="!isEditable"
            />
          </v-col>
          <v-col cols="3">
            <v-text-field
              v-model.number="managementFeePercent"
              density="compact"
              hide-details
              label="管理費"
              suffix="%"
              type="number"
              variant="outlined"
              :disabled="!isEditable"
            />
          </v-col>
          <v-col class="text-right">
            <div>
              <span>管理費: ¥ {{ managementFeeAmount.toLocaleString() }}</span>
              <span class="text-h5 font-weight-bold ml-6">総合計費用: ¥ {{ finalTotalCost.toLocaleString() }}</span>
            </div>
          </v-col>
          <v-col cols="auto">
            <v-btn
              color="primary"
              size="large"
              :disabled="!isEditable"
            >
              登録する
            </v-btn>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import ManualEffortInput from '@/components/ManualEffortInput.vue'
import ProjectBasicInfo from '@/components/ProjectBasicInfo.vue'
import ProjectEffortInput from '@/components/ProjectEffortInput.vue'
// import ProjectSkillSet from '@/components/ProjectSkillSet.vue'
import TaskPeriodInput from '@/components/TaskPeriodInput.vue'

const route = useRoute()

// --- 権限管理 ---
const loginUser = ref({ name: '山田太郎' })

// --- データ定義 ---
interface BasicInfoData {
  group: string
  client: string
  projectName: string
  overview: string
  systemCategories: string[]
}
interface SkillSetData {
  languages: string[]
  frameworks: string[]
  libraries: string[]
  databases: string[]
}
interface TaskItem {
  task: string
  category: string
  requirements: string
}
const allEstimates = [
  {
    id: '100011',
    status: '受注予定',
    personInCharge: '山田太郎',
    basicInfo: { group: 'サンプルA', client: '株式会社さんぷる', projectName: 'hogehoheプロジェクト', overview: 'これはhogehoheプロジェクトの概要です。', systemCategories: ['Web', 'Web API'] },
    skillSet: { languages: ['TypeScript', 'C#'], frameworks: ['.NET Framework'], libraries: ['Vue.js'], databases: ['Microsoft SQL Server'] },
  },
  {
    id: '100012',
    status: '受注済み',
    personInCharge: '馬場 由生子',
    basicInfo: { group: 'サンプルB', client: '合同会社テスト', projectName: 'fugafugaシステム開発', overview: 'fugafugaシステムの概要説明。', systemCategories: ['Windows'] },
    skillSet: { languages: ['C#'], frameworks: ['ASP.NET'], libraries: [], databases: ['MySQL'] },
  },
  { id: '100013', status: '失注', personInCharge: '山田太郎', basicInfo: { group: '', client: '', projectName: 'piyopiyo', overview: '', systemCategories: [] }, skillSet: { languages: [], frameworks: [], libraries: [], databases: [] } },
  { id: '100014', status: '完了', personInCharge: '馬場 由生子', basicInfo: { group: '', client: '', projectName: 'foobar', overview: '', systemCategories: [] }, skillSet: { languages: [], frameworks: [], libraries: [], databases: [] } },
]
const availableStatuses = ['受注予定', '受注済み', '失注', '完了']

// --- リアクティブな状態管理 ---
const currentStatus = ref('')
const currentEstimateId = ref<string | null>(null)
const currentEstimateCreator = ref('')
const basicInfoData = ref<BasicInfoData>({ group: '', client: '', projectName: '', overview: '', systemCategories: [] })
const skillSetData = ref<SkillSetData>({ languages: [], frameworks: [], libraries: [], databases: [] })

const fetchEstimateData = (queryId: string | null): void => {
  if (queryId) {
    const foundEstimate = allEstimates.find(e => e.id === queryId)
    if (foundEstimate) {
      currentStatus.value = foundEstimate.status
      currentEstimateId.value = foundEstimate.id
      currentEstimateCreator.value = foundEstimate.personInCharge
      basicInfoData.value = foundEstimate.basicInfo
      skillSetData.value = foundEstimate.skillSet
    }
  } else {
    currentStatus.value = '受注予定'
    currentEstimateId.value = null
    currentEstimateCreator.value = loginUser.value.name
    basicInfoData.value = { group: '', client: '', projectName: '', overview: '', systemCategories: [] }
    skillSetData.value = { languages: [], frameworks: [], libraries: [], databases: [] }
  }
}

onMounted(() => fetchEstimateData(route.query.id as string | null))
watch(() => route.query.id, newId => fetchEstimateData(newId as string | null))

const isOwner = computed((): boolean => loginUser.value.name === currentEstimateCreator.value)
const isEditable = computed((): boolean => currentStatus.value === '受注予定' && isOwner.value)

const getStatusColor = (status: string): string => {
  switch (status) {
    case '受注予定': return 'yellow-darken-3'
    case '受注済み': return 'blue'
    case '失注': return 'red'
    case '完了': return 'green'
    default: return 'grey'
  }
}

// --- 子コンポーネントからのデータ集計 ---
const ratioTotals = ref({ hours: 0, amount: 0 })
const manualTotals = ref({ hours: 0, amount: 0 })
const ratioTaskItems = ref<TaskItem[]>([])
const manualTaskItems = ref<TaskItem[]>([])

const handleRatioTotalsUpdate = (totals: { hours: number, amount: number }): void => {
  ratioTotals.value = totals
}
const handleManualTotalUpdate = (totals: { hours: number, amount: number }): void => {
  manualTotals.value = totals
}
const handleRatioTasksUpdate = (tasks: TaskItem[]): void => {
  ratioTaskItems.value = tasks
}
const handleManualTasksUpdate = (tasks: TaskItem[]): void => {
  manualTaskItems.value = tasks
}

const allTaskItems = computed((): TaskItem[] => {
  const filteredRatioTasks = ratioTaskItems.value.filter(t => t.task)
  const filteredManualTasks = manualTaskItems.value.filter(t => t.task)
  return [...filteredRatioTasks, ...filteredManualTasks]
})

// --- 最終費用計算 ---
const stageRates = ref([
  { name: 'ステージ1', rate: 3000 },
  { name: 'ステージ2', rate: 4000 },
  { name: 'ステージ3', rate: 5000 },
])
const selectedStageRate = ref(3000)
const managementFeePercent = ref(10)

const absoluteTotalHours = computed((): number => {
  return ratioTotals.value.hours + manualTotals.value.hours
})

const baseCost = computed((): number => {
  return ratioTotals.value.amount + manualTotals.value.amount
})

const managementFeeAmount = computed((): number => {
  const feeBase = absoluteTotalHours.value * selectedStageRate.value
  return Math.round(feeBase * (managementFeePercent.value / 100))
})

const finalTotalCost = computed((): number => {
  return baseCost.value + managementFeeAmount.value
})
</script>

<style>
.v-text-field--disabled,
.v-select--disabled,
.v-textarea--disabled,
.v-combobox--disabled {
  background-color: #eeeeee !important;
}
</style>