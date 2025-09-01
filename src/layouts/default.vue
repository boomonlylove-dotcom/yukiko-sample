<template>
  <v-app id="inspire">
    <v-navigation-drawer v-model="drawer">
      <v-toolbar color="white" height="72">
        <v-toolbar-title
          class="font-weight-bold"
          style="color: #0d47a1;"
        >
          REVISION
        </v-toolbar-title>
      </v-toolbar>
      <v-divider />
      <v-list nav>
        <v-list-item
          v-for="item in menuItems"
          :key="item.title"
          :exact="item.exact"
          link
          :prepend-icon="item.icon"
          :title="item.title"
          :to="item.to"
        />
      </v-list>
    </v-navigation-drawer>

    <v-app-bar
      color="white"
      flat
      height="72"
      style="border-bottom: 1px solid #e0e0e0 !important;"
    >
      <div class="text-h5 font-weight-bold ml-4">
        {{ $route.meta.title }}
      </div>

      <v-spacer />

      <v-chip
        class="mr-4"
        color="#bbdefb"
      >
        <v-avatar left>
          <v-icon color="primary">
            mdi-account-circle
          </v-icon>
        </v-avatar>
        ログインユーザー
      </v-chip>
    </v-app-bar>

    <v-main class="bg-grey-lighten-3">
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
  import { ref } from 'vue'

  const drawer = ref(true)

  const menuItems = ref([
    { title: 'ダッシュボード', icon: 'mdi-view-dashboard', to: '/dashboard', exact: true },
    { title: '見積一覧', icon: 'mdi-file-document-outline', to: '/estimates' },
    { title: 'プロジェクト一覧', icon: 'mdi-briefcase-outline', to: '/projects' },
    { title: '見積・プロジェクト', icon: 'mdi-pencil-box-multiple-outline', to: '/effort-input' },
    { title: '部門経費一覧', icon: 'mdi-office-building-outline', to: '/departments' },
  ])
</script>

<style scoped>
/* ロゴの色や太さを微調整 */
.v-toolbar-title {
  margin-left: 8px;
}
/* アクティブなメニュー項目のスタイル */
.v-list-item--active {
  color: #1976d2 !important;
}
</style>
