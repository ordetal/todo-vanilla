/** @type {import('stylelint').Config} */
export default {
  extends: ["stylelint-config-standard-scss"],
  ignoreFiles: [
    "**/_normalize.scss"
  ],
  rules: {
    "selector-class-pattern": null,
  },
};
