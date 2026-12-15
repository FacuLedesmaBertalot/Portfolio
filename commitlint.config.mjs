// Conventional Commits con los scopes del proyecto. Es el mismo criterio que valida el CI en el título del PR.
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [2, 'always', ['web', 'api', 'shared', 'ci', 'deps', 'deps-dev']],
  },
};
