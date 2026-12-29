// Nur wenige Regeln, die echte Fehler finden – keine Stil-Regeln:
// - no-floating-promises: Ein async-Aufruf ohne await, void oder catch läuft unbemerkt weiter; ein Fehler darin geht verloren.
// - no-misused-promises: ein async-Callback dort, wo niemand auf das Ergebnis wartet (z. B. setInterval, forEach, if (promise)).
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["dist/**", "node_modules/**"] },
  {
    files: ["src/**/*.ts", "tests/**/*.ts"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    plugins: { "@typescript-eslint": tseslint.plugin },
    linterOptions: { reportUnusedDisableDirectives: "error" },
    rules: {
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-misused-promises": "error",
    },
  },
);
