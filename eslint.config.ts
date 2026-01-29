import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import skipFormatting from 'eslint-config-prettier/flat'

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// import { configureVueProject } from '@vue/eslint-config-typescript'
// configureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,ts,mts,tsx}'],
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  ...pluginVue.configs['flat/essential'],
  vueTsConfigs.recommended,

  // --- 添加下面这个对象来配置规则 ---
  {
    name: 'app/custom-rules',
    files: ['**/*.vue'], // 明确只针对 vue 文件
    rules: {
      // 方式 1：完全关闭这个烦人的规则
      'vue/multi-word-component-names': 'off',

      // 方式 2：或者更严谨点，只忽略 index.vue 和 App.vue
      // 'vue/multi-word-component-names': ['error', { ignores: ['index', 'App'] }]
    },
  },

  skipFormatting,
)
