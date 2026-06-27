import { defineConfig } from 'oxlint'
import { javascriptRules } from './javascript.js'
import { importRules } from './import.js'
import { typescriptRules } from './typescript.js'
import { nodeRules } from './node.js'
import type { OxlintConfig } from 'oxlint'

export const tanstackOxlintConfig: OxlintConfig = defineConfig({
  env: {
    browser: true,
    es2024: true,
    node: true,
  },
  categories: {
    correctness: 'off',
    nursery: 'off',
    pedantic: 'off',
    perf: 'off',
    restriction: 'off',
    style: 'off',
    suspicious: 'off',
  },
  plugins: ['eslint', 'import', 'node', 'typescript', 'unicorn'],
  rules: {
    ...javascriptRules,
    ...typescriptRules,
    ...importRules,
    ...nodeRules,
  },
  ignorePatterns: [
    '**/.nx/**',
    '**/.svelte-kit/**',
    '**/build/**',
    '**/coverage/**',
    '**/dist/**',
    '**/snap/**',
    '**/vite.config.*.timestamp-*.*',
  ],
})

export default tanstackOxlintConfig
