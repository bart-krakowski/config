import type { DummyRuleMap } from 'oxlint'

/**
 * @see https://oxc.rs/docs/guide/usage/linter/rules.html#typescript
 */
export const typescriptRules: DummyRuleMap = {
  'typescript/array-type': [
    'error',
    { default: 'generic', readonly: 'generic' },
  ],
  'typescript/ban-ts-comment': [
    'error',
    {
      'ts-expect-error': false,
      'ts-ignore': 'allow-with-description',
    },
  ],
  'typescript/consistent-type-imports': ['error', { prefer: 'type-imports' }],
  'typescript/method-signature-style': ['error', 'property'],
  'typescript/no-duplicate-enum-values': 'error',
  'typescript/no-extra-non-null-assertion': 'error',
  'typescript/no-for-in-array': 'error',
  'typescript/no-inferrable-types': ['error', { ignoreParameters: true }],
  'typescript/no-misused-new': 'error',
  'typescript/no-namespace': 'error',
  'typescript/no-non-null-asserted-optional-chain': 'error',
  'typescript/no-unnecessary-condition': 'error',
  'typescript/no-unnecessary-type-assertion': 'error',
  'typescript/no-unsafe-function-type': 'error',
  'typescript/no-wrapper-object-types': 'error',
  'typescript/prefer-as-const': 'error',
  'typescript/prefer-for-of': 'warn',
  'typescript/require-await': 'warn',
  'typescript/triple-slash-reference': 'error',
}
