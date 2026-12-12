// Karma + Jasmine para las pruebas unitarias del reducer.
// Corre en Chrome/Edge sin ventana y deja el reporte JUnit en reports/junit/.
module.exports = function (config) {
  config.set({
    frameworks: ['jasmine'],
    files: ['tests/**/*.spec.ts'],
    preprocessors: { 'tests/**/*.spec.ts': ['esbuild'] },
    plugins: ['karma-jasmine', 'karma-esbuild', 'karma-chrome-launcher', 'karma-junit-reporter'],
    reporters: ['progress', 'junit'],
    junitReporter: {
      outputDir: 'reports/junit',
      outputFile: 'resultados.xml',
      useBrowserName: false,
    },
    browsers: ['ChromeHeadless'],
    singleRun: true,
  })
}
