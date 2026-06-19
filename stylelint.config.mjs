/** @type {import('stylelint').Config} */
export default {
  rules: {},
  ignoreFiles: ["dist/**/*"],
  extends: [
    "stylelint-config-recommended",
    "stylelint-config-astro",
    "stylelint-config-tailwindcss",
  ],
};
