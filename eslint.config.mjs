import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    // React Three Fiber's entire render-loop model is built on mutating `useThree()` values
    // (camera, scene objects) imperatively inside useFrame for per-frame performance — the
    // react-hooks/immutability rule doesn't know this is the documented R3F pattern and flags
    // it as if it were ordinary React state misuse.
    files: ["**/*Scene3D.tsx"],
    rules: {
      "react-hooks/immutability": "off",
    },
  },
]);

export default eslintConfig;
