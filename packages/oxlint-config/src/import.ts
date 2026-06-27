import type { DummyRuleMap } from 'oxlint'

/**
 * @see https://oxc.rs/docs/guide/usage/linter/rules.html#import
 */
export const importRules: DummyRuleMap = {
  'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
  'import/first': 'error',
  'import/newline-after-import': 'error',
  'import/no-commonjs': 'error',
  'import/no-duplicates': 'error',
}
