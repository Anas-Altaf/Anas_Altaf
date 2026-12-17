// eslint-config-next v16 ships native flat configs, so they are spread directly
// here — the old FlatCompat/@eslint/eslintrc bridge is for legacy .eslintrc shapes
// and crashes when handed a flat config.
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

const eslintConfig = [
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },
  ...nextCoreWebVitals,
  ...nextTypeScript,
];

export default eslintConfig;
