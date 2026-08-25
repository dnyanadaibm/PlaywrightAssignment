module.exports = {
  default: {
    features: ['features/**/*.feature'],
    require: [
      'step-definitions/**/*.ts',
      'hooks/**/*.ts',
      'support/**/*.ts'
    ],
    requireModule: ['tsx/cjs'],
    format: [
      'progress',
      ['allure-cucumberjs/reporter', 'allure-results/.allure-stream.log']
    ],
    formatOptions: {
      resultsDir: 'allure-results'
    },
    publishQuiet: true
  },
  dryrun: {
    features: ['features/**/*.feature'],
    require: [
      'step-definitions/**/*.ts',
      'hooks/**/*.ts',
      'support/**/*.ts'
    ],
    requireModule: ['tsx/cjs'],
    dryRun: true,
    publishQuiet: true
  }
};
