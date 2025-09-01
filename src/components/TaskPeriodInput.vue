<template>
  <v-card>
    <v-card-text class="py-2">
      <div class="d-flex align-center mb-4">
        <h2 class="text-h6">
          期間入力
        </h2>
      </div>

      <v-divider class="my-4" />

      <v-table density="compact">
        <thead>
          <tr class="table-header">
            <th class="text-left">
              タスク
            </th>
            <th class="text-left">
              要件分類
            </th>
            <th class="text-left">
              要件
            </th>
            <th class="text-left">
              From
            </th>
            <th class="text-left">
              To
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(task, index) in taskItems"
            :key="index"
            class="table-row-height"
          >
            <td class="text-body-2">
              {{ task.task }}
            </td>
            <td class="text-body-2">
              {{ task.category }}
            </td>
            <td class="text-body-2">
              {{ task.requirements }}
            </td>
            <td style="width: 200px">
              <v-menu
                :close-on-content-click="false"
                location="end"
              >
                <template #activator="{ props }">
                  <v-text-field
                    :model-value="formatDate(task.from)"
                    v-bind="props"
                    density="compact"
                    variant="outlined"
                    hide-details
                    prepend-inner-icon="mdi-calendar"
                    readonly
                  />
                </template>
                <v-date-picker
                  v-model="task.from"
                  hide-header
                />
              </v-menu>
            </td>
            <td style="width: 200px">
              <div class="d-flex align-center">
                <span class="mx-2">~</span>
                <v-menu
                  :close-on-content-click="false"
                  location="end"
                >
                  <template #activator="{ props }">
                    <v-text-field
                      :model-value="formatDate(task.to)"
                      v-bind="props"
                      density="compact"
                      variant="outlined"
                      hide-details
                      prepend-inner-icon="mdi-calendar"
                      readonly
                    />
                  </template>
                  <v-date-picker
                    v-model="task.to"
                    hide-header
                  />
                </v-menu>
              </div>
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
const formatDate = (date: Date | string | undefined): string => {
  if (!date) {return ''}
  const d = new Date(date)
  if (isNaN(d.getTime())) {return ''}

  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}年${month}月${day}日`
}

defineProps<{
  taskItems: Array<{
    task: string
    category: string
    requirements: string
    from?: Date | string
    to?: Date | string
  }>
}>()
</script>

<style scoped>
.table-header {
  background-color: #e0f4ff;
}
.table-row-height {
  height: 60px;
}
</style>