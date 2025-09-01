<template>
  <v-container fluid>
    <h2 class="text-h5 mb-6">
      見積一覧
    </h2>

    <SearchFilter />

    <v-data-table
      class="elevation-1"
      :headers="headers"
      item-value="id"
      :items="estimates"
      hover
      @click:row="onRowClick"
    >
      <template #[`item.status`]="{ value }">
        <v-chip
          :color="getStatusColor(value)"
          size="small"
          variant="elevated"
        >
          {{ value }}
        </v-chip>
      </template>

      <template #[`item.actions`]="{ item }">
        <v-menu>
          <template #activator="{ props }">
            <v-btn
              v-bind="props"
              variant="text"
              size="small"
              icon="mdi-dots-vertical"
            />
          </template>
          <v-list dense>
            <v-list-item
              v-for="status in availableStatuses"
              :key="status"
              @click.stop="changeStatus(item, status)"
            >
              <v-list-item-title>{{ status }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </template>
    </v-data-table>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import SearchFilter from '@/components/SearchFilter.vue'

const router = useRouter()

interface Estimate {
  id: string
  projectName: string
  amount: string
  status: string
  group: string
  client: string
  personInCharge: string
}

const getStatusColor = (status: string): string => {
  switch (status) {
    case '受注予定': return 'yellow-darken-3'
    case '受注済み': return 'blue'
    case '失注': return 'red'
    case '完了': return 'green'
    default: return 'grey'
  }
}

const availableStatuses = ['受注予定', '受注済み', '失注', '完了']
const loginUser = ref({ name: '山田太郎' })

const headers = ref([
  { title: '見積ID', key: 'id' },
  { title: 'プロジェクト名', key: 'projectName' },
  { title: '見積金額', key: 'amount', align: 'end' },
  { title: 'ステータス', key: 'status' },
  { title: 'グループ', key: 'group' },
  { title: '発注元', key: 'client' },
  { title: '担当', key: 'personInCharge' },
  { title: 'アクション', key: 'actions', sortable: false, align: 'center' },
] as const)

const estimates = ref<Estimate[]>([
  { id: '100011', projectName: 'hogehohe', amount: '¥ 1,000,000', status: '受注予定', group: 'サンプルA', client: '株式会社さんぷる', personInCharge: '山田太郎' },
  { id: '100012', projectName: 'fugafuga', amount: '¥ 2,500,000', status: '受注済み', group: 'サンプルB', client: '合同会社テスト', personInCharge: '馬場 由生子' },
  { id: '100013', projectName: 'piyopiyo', amount: '¥ 500,000', status: '失注', group: 'サンプルA', client: '株式会社さんぷる', personInCharge: '山田太郎' },
  { id: '100014', projectName: 'foobar', amount: '¥ 1,200,000', status: '完了', group: 'サンプルB', client: '合同会社テスト', personInCharge: '馬場 由生子' },
])

const onRowClick = (event: MouseEvent, { item }: { item: Estimate }): void => {
  router.push({ path: '/estimate', query: { id: item.id } })
}

const changeStatus = (item: Estimate, newStatus: string): void => {
  if (item.personInCharge === loginUser.value.name) {
    const index = estimates.value.findIndex(e => e.id === item.id)
    if (index !== -1) {
      estimates.value[index].status = newStatus
    }
  } else {
    console.warn('ステータス変更の権限がありません。')
  }
}
</script>