module.exports = {
  testDir: '.',
  snapshotPathTemplate: '{testDir}/baseline/{arg}{ext}',
  reporter: [['list'], ['../reporter.mjs']],
};
