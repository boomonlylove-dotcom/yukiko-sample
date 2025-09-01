<template>
  <v-card>
    <v-card-text>
      <h2 class="mb-4">
        スキルセット
      </h2>
      <v-row>
        <v-col
          cols="12"
          md="6"
        >
          <v-combobox
            v-model="languages"
            label="プログラミング言語"
            :items="['TypeScript', 'C#', 'Python', 'Go']"
            multiple
            chips
            variant="outlined"
            density="compact"
            :disabled="disabled"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <v-combobox
            v-model="frameworks"
            label="フレームワーク"
            :items="['.NET Framework', 'ASP.NET', 'React', 'Angular']"
            multiple
            chips
            variant="outlined"
            density="compact"
            :disabled="disabled"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <v-combobox
            v-model="libraries"
            label="ライブラリ"
            :items="['Vue.js', 'jQuery', 'axios']"
            multiple
            chips
            variant="outlined"
            density="compact"
            :disabled="disabled"
          />
        </v-col>
        <v-col
          cols="12"
          md="6"
        >
          <v-combobox
            v-model="databases"
            label="データベース"
            :items="['Microsoft SQL Server', 'MySQL', 'PostgreSQL', 'Oracle']"
            multiple
            chips
            variant="outlined"
            density="compact"
            :disabled="disabled"
          />
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
  disabled?: boolean
  initialData: {
    languages: string[]
    frameworks: string[]
    libraries: string[]
    databases: string[]
  }
}>()

const languages = ref(props.initialData.languages)
const frameworks = ref(props.initialData.frameworks)
const libraries = ref(props.initialData.libraries)
const databases = ref(props.initialData.databases)

watch(() => props.initialData, (newData) => {
  if (newData) {
    languages.value = newData.languages
    frameworks.value = newData.frameworks
    libraries.value = newData.libraries
    databases.value = newData.databases
  }
})
</script>
