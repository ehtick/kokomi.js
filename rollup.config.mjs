import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";

const external = (id) => {
  return id === "three" || id.startsWith("three/");
};

export default [
  // ESM
  {
    input: "src/index.ts",
    external,
    output: {
      file: "build/index.esm.js",
      format: "es",
    },
    plugins: [
      resolve(),
      commonjs(),
      typescript({
        tsconfig: "./tsconfig.json",
      }),
    ],
  },

  // UMD
  {
    input: "src/index.ts",
    external,
    output: {
      name: "kokomi",
      file: "build/kokomi.umd.js",
      format: "umd",
      globals: {
        three: "THREE",
      },
    },
    plugins: [
      resolve(),
      commonjs(),
      typescript({
        tsconfig: "./tsconfig.json",
      }),
      terser(),
    ],
  },
];