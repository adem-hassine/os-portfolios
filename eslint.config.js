import js from '@eslint/js';
import prettier from 'eslint-config-prettier/flat';
import reactHooks from 'eslint-plugin-react-hooks';
import react from 'eslint-plugin-react/configs/recommended.js';
import globals from 'globals';
import fs from 'node:fs';
import typescript from 'typescript-eslint';

// Every OS folder present under src/os/. Read at lint time so adding or
// deleting an OS needs no config change.
const osIds = fs.existsSync('src/os')
  ? fs
      .readdirSync('src/os', { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name)
  : [];

// Only the import boundary runs on TS sources for now. The hooks plugin is
// registered (rules off) so existing `eslint-disable react-hooks/...` comments resolve.
const boundary = (patterns, message) => ({
  languageOptions: { parser: typescript.parser },
  plugins: { 'react-hooks': reactHooks },
  linterOptions: { reportUnusedDisableDirectives: 'off' },
  rules: { 'no-restricted-imports': ['error', { patterns: [{ group: patterns, message }] }] },
});

export default typescript.config(
  {
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
  {
    // `ubunto-portfolio/` is the original Next.js source.
    ignores: ['target/', 'dist/', 'ubunto-portfolio/'],
  },
  // Scoped to plain JS so it does not start linting the TypeScript sources.
  { ...js.configs.recommended, files: ['**/*.{js,mjs,cjs}'] },
  // OS isolation: the core never imports an OS, and no OS imports another, so
  // any src/os/<id> folder can be deleted and the rest still builds.
  {
    files: ['src/**/*.{ts,tsx}'],
    ignores: ['src/os/**'],
    ...boundary(['@/os/*'], 'Core code must not import an OS. Expose what you need through src/os/<id>/manifest.tsx.'),
  },
  ...osIds.map(id => ({
    files: [`src/os/${id}/**/*.{ts,tsx}`],
    ...boundary(['@/os/*', `!@/os/${id}`, `!@/os/${id}/**`], `src/os/${id} must not import another OS. Move shared code to src/shared/.`),
  })),
  {
    files: ['src/main/webapp/**/*.{ts,tsx}', 'src/test/webapp/unit/**/*.{ts,tsx}'],
    extends: [...typescript.configs.recommendedTypeChecked, react],
    settings: {
      react: {
        version: 'detect',
      },
    },
    languageOptions: {
      globals: { ...globals.browser },
      parserOptions: {
        project: ['./tsconfig.json'],
      },
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/await-thenable': 'off',
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-misused-promises': [
        'error',
        {
          checksVoidReturn: false,
        },
      ],
    },
  },
  prettier,
);
