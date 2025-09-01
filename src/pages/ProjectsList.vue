<template>
  <v-container fluid>
    <v-row>
      <v-col
        v-for="summary in summaries"
        :key="summary.title"
        cols="12"
        md="3"
      >
        <v-card>
          <v-card-text>
            <div class="text-caption">
              {{ summary.title }}
            </div>
            <div class="text-h4 font-weight-bold">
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

    <h2 class="text-h5 my-6">
      プロジェクト一覧
    </h2>

    <SearchFilter />

    <v-data-table
      class="elevation-1"
      :headers="headers"
      item-value="name"
      :items="projects"
    >

      <template #[`#item.progress`]="{ item }">
        <v-progress-linear
          color="blue"
          height="20"
          :model-value="item.progress"
          striped
        >
          <strong>{{ item.progress }}%</strong>
        </v-progress-linear>
      </template>
    </v-data-table>
  </v-container>
</template>

<script setup lang="ts">
  import { ref } from 'vue'
  import SearchFilter from '@/components/SearchFilter.vue'

  const summaries = ref([
    { title: '進行中のプロジェクト', value: '1' },
    { title: '今月の完了予定', value: '2' },
    { title: '遅延・注意', value: '1' },
    { title: '今月の合計粗利(見込)', value: '123,000,000', unit: '円' },
  ])

  const headers = ref([
    { title: 'プロジェクト名', key: 'name' },
    { title: '担当部署', key: 'department' },
    { title: '期間', key: 'period' },
    { title: '進捗', key: 'progress' },
    { title: '粗利(見込)', key: 'profit', align: 'end' },
    { title: 'アクション', key: 'actions', sortable: false },
  ] as const)

  const projects = ref([
    { name: 'hogehohe', department: 'P1', period: '2025年12月12日-2025年12月12日', progress: 100, profit: '¥ 1,000,000' },
    { name: 'hogehohe', department: 'P1', period: '2025年12月12日-2025年12月12日', progress: 50, profit: '¥ 1,000,000' },
    { name: 'hogehohe', department: 'P1', period: '2025年12月12日-2025年12月12日', progress: 75, profit: '¥ 1,000,000' },
    { name: 'hogehohe', department: '社内', period: '2025年12月12日-2025年12月12日', progress: 100, profit: '¥ 1,000,000' },
  ])
</script>
