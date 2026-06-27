import { defineConfig } from 'oxfmt'
import type { OxfmtConfig } from 'oxfmt'

export const tanstackOxfmtConfig: OxfmtConfig = defineConfig({
  printWidth: 80,
  semi: false,
  singleQuote: true,
  trailingComma: 'all',
})

export default tanstackOxfmtConfig
