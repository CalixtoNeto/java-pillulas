// Karma roda os testes Angular via ChromeHeadless no CI/CD
// `npm test` usa --watch=false --browsers=ChromeHeadless automaticamente
module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins: [
      require('karma-jasmine'),
      require('karma-chrome-launcher'),
      require('karma-jasmine-html-reporter'),
      require('karma-coverage'),
      require('@angular-devkit/build-angular/plugins/karma'),
    ],
    client: {
      jasmine: {
        // Seed fixo garante ordem repetível — importante para testes F.I.R.S.T.
        random: true,
        seed: 42,
      },
      clearContext: false,
    },
    jasmineHtmlReporter: {
      suppressAll: true,
    },
    coverageReporter: {
      dir: require('path').join(__dirname, './coverage/java-pilulas'),
      subdir: '.',
      reporters: [{ type: 'html' }, { type: 'text-summary' }],
      // Port�o de qualidade: abaixo disso o CI falha
      check: { global: { statements: 80, branches: 70, functions: 80, lines: 80 } },
    },
    reporters: ['progress', 'kjhtml'],
    browsers: ['ChromeHeadless'],
    customLaunchers: {
      ChromeHeadless: {
        base: 'Chrome',
        flags: ['--no-sandbox', '--headless', '--disable-gpu'],
      },
    },
    restartOnFileChange: true,
  });
};
