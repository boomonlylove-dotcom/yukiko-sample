<template>
  <v-card class="mb-6">
    <v-card-text>
      <v-row align="center">
        <v-col
          cols="12"
          md="4"
        >
          <v-text-field
            density="compact"
            hide-details
            label="キーワード検索"
            placeholder="プロジェクト名、顧客名…"
            variant="outlined"
          />
        </v-col>
        <v-col
          cols="12"
          md="4"
        >
          <v-select
            density="compact"
            hide-details
            :items="['すべて', '進行中', '完了', '予定', '未対応', '遅延・注意']"
            label="ステータス"
            variant="outlined"
          />
        </v-col>
        <v-col
          cols="12"
          md="4"
        >
          <v-select
            density="compact"
            hide-details
            :items="['すべての部署', '開発部', '営業部', '管理部']"
            label="担当部署"
            variant="outlined"
          />
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>
