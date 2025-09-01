// src/router/index.ts

import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    component: () => import('@/layouts/default.vue'),
    // src/router/index.ts
children: [
  {
    path: 'dashboard',
    name: 'Home',
    component: () => import('@/pages/ResourceAllocation.vue'),
    meta: { title: 'ダッシュボード' },
  },
  {
    path: 'estimates',
    name: 'EstimatesList',
    component: () => import('@/pages/EstimatesList.vue'),
    meta: { title: '見積一覧' },
    },
    {
      path: 'projects',
      name: 'ProjectsList',
      component: () => import('@/pages/ProjectsList.vue'),
      meta: { title: 'プロジェクト一覧' },
    },
    {
      path: 'estimate', // ← クエリ付きの閲覧用パス
      name: 'ViewEstimate',
      component: () => import('@/pages/ProjectEstimate.vue'),
      meta: { title: '見積' },
    },
    {
      path: 'effort-input', 
      name: 'NewEstimate',
      component: () => import('@/pages/ProjectEstimate.vue'),
      meta: { title: '新規 見積' },
    },
    {
      path: 'departments',
      name: 'DepartmentsList',
      component: () => import('@/pages/ResourceAllocation.vue'), // 仮
      meta: { title: '部門経費一覧' },
    },
    {
      path: 'costs-input',
      name: 'CostsInput',
      component: () => import('@/pages/ResourceAllocation.vue'), // 仮
      meta: { title: '受託工数入力' },
    },
  ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
