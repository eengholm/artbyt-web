import next from "eslint-config-next/core-web-vitals";

const config = [
  {
    ignores: [".next/**", ".yarn/**", "node_modules/**", "next-env.d.ts"],
  },
  ...next,
];

export default config;