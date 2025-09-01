/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Styles
import { createVuetify } from 'vuetify'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { ja } from 'vuetify/locale'

const myCustomTheme = {
  dark: false,
  colors: {
    // Vuetifyの標準キーに割り当て割り当て
    primary: '#1976d2', // メインカラー (濃い青)
    secondary: '#0d47a1', // メインカラー (さらに濃い青)
    accent: '#00b0ff', // アクセントカラー
    error: '#f44336', // ステータスカラー (エラー)

    // Vuetifyの標準キー以外
    background: '#f5f5f5', // 背景色
    surface: '#ffffff', // カードなどの表面色 (白が一般的)
    textPrimary: '#212121', // テキストカラー (黒)
    textSecondary: '#757575', // テキストカラー (グレー)
    border: '#e0e0e0', // ボーダーカラー

    // ステータスカラー
    statusInProgress: '#4caf50',
    statusPending: '#9e9e9e',
    statusScheduled: '#ffeb3b',
    statusCompleted: '#2196f3',
  },
}

export default createVuetify({
  locale: {
    locale: 'ja',
    messages: { ja },
  },
  theme: {
    defaultTheme: 'myCustomTheme', // 上で定義したテーマをデフォルトとして使用
    themes: {
      myCustomTheme, // 定義したテーマを登録
    },
  },
})
