import js from '@eslint/js'
import eslint from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import { defineConfig } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  { files: ['**/*.{js,mjs,cjs,ts,vue}'], plugins: { js }, extends: ['js/recommended'] },
  { files: ['**/*.{js,mjs,cjs,ts,vue}'], languageOptions: { globals: { ...globals.browser, ...globals.node }} },
  // スプレッド構文でtseslintとpluginVueの設定をeslintに組み合わせて使用
  eslint.configs.recommended,
  ...tseslint.configs.recommended, // ...tseslint.configs.strict,
  ...pluginVue.configs['flat/essential'], // "flat/recommended"はクォートの統一など
  { files: ['**/*.vue'], languageOptions: { parserOptions: { parser: tseslint.parser } } },
  {
    rules: {
      'eqeqeq': 'error', // 厳密等価演算子を強制
      'no-alert': 'error', // セキュリティ上、alert, confirm, promptを禁止
      // "no-console": "warn", // 本番環境でのConsole.log()を注意
      // セキュリティ上、eval()に相当するものを禁止
      'no-eval': 'error',
      'no-implied-eval': 'error',
      'no-new-func': 'error',
      'no-throw-literal': 'error', // throwでリテラル(エラーオブジェクト以外)を投げるのを禁止
      // if("red"===color)の記法によるメリットである、
      // if(color="red")のような代入のtypoはeslintのno-cond-assignで防げるため禁止
      'yoda': 'error',
      'no-self-compare': 'error', // 左辺と右辺が完全に同じ比較を禁止 typoの可能性が高い
      'curly': 'error', // 1行のif文でも{}を必須とする

      // recommendedの@typescript-eslint/prefer-namespace-keywordにて
      // moduleの代替でnamespaceの利用を推奨しているためoff
      '@typescript-eslint/no-namespace': 'off',
      // openapi-generatorでenumは以下のようになるためoff
      // type Gender = 1 | 2 // 1, 2のみ代入可能
      '@typescript-eslint/prefer-as-const': 'off',

      // default.vueやindex.vueなどデフォルトの一単語のファイル名も禁止されるためoff
      'vue/multi-word-component-names': 'off',

      'vue/no-v-html': 'error', // XSS対策でv-htmlを禁止 <div>{{html}}</div>の記法を用いる
      // 空の<template>, <script>, <style>タグを禁止 実装漏れと区別をつけるため
      'vue/no-empty-component-block': 'error',
    },
  },
])
