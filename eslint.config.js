import js from "@eslint/js";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

export default tseslint.config(
  // ── Ignored paths ──────────────────────────────────────────────────────
  {
    ignores: [
      "**/dist/**",
      "**/node_modules/**",
      "**/.e2e/**",
      "**/tsconfig.tsbuildinfo",
    ],
  },

  // ── Base JS rules (all files) ───────────────────────────────────────────
  js.configs.recommended,

  // ── TypeScript rules (all .ts / .tsx files) ────────────────────────────
  ...tseslint.configs.recommended,

  // ── Frontend-specific rules (apps/web) ─────────────────────────────────
  {
    files: ["apps/web/src/**/*.{ts,tsx}"],
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
    },
  },

  // ── Shared relaxations ─────────────────────────────────────────────────
  {
    rules: {
      // Allow `any` in existing code — upgrade to `warn` gradually
      "@typescript-eslint/no-explicit-any": "off",
      // Unused vars: ignore args prefixed with _ (Express middleware pattern)
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      // Allow empty catch blocks that intentionally swallow errors
      "@typescript-eslint/no-empty-object-type": "warn",
    },
  },
);
