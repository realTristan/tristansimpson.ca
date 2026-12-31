import { defineConfig } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import stylistic from "@stylistic/eslint-plugin";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  { ignores: [".next/**", "next-env.d.ts"] },
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    plugins: { "@stylistic": stylistic },
    rules: {
      // Braces on every block, and blank lines between steps
      curly: ["error", "all"],
      "@stylistic/max-statements-per-line": ["error", { max: 1 }],
      "@stylistic/lines-between-class-members": "error",
      "@stylistic/padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "*", next: ["block-like", "return", "throw"] },
        { blankLine: "always", prev: ["block-like", "directive"], next: "*" },
        { blankLine: "always", prev: "import", next: "*" },
        { blankLine: "any", prev: "import", next: "import" },
        { blankLine: "any", prev: "case", next: "case" },
      ],

      // These prepare code for the React Compiler, which this site doesn't use.
      // The 3D scenes place particles at random and move them on every frame.
      "react-hooks/immutability": "off",
      "react-hooks/purity": "off",
      "react-hooks/set-state-in-effect": "off",
    },
  },
]);
