// Se ejecuta en el pre-commit sobre los archivos en staging.
export default {
  '*.{ts,tsx,js,mjs,cjs}': ['eslint --fix', 'prettier --write'],
  '*.{json,md,css,html,yml,yaml}': 'prettier --write',
};
