# Open a Playwright screenshot failure in Diff Anything

Add this reporter alongside your existing Playwright reporters.

```js
export default {
  reporter: [['list'], ['@grunersoftware/playwright-reporter-diff-anything']],
};
```

When a screenshot assertion provides both PNGs, the reporter prints a command with the expected image on the left and the actual image on the right. Run the command on a Mac from the same working directory as Playwright. If CI produced the report, download the two artifacts and use their local paths with the same command.

The reporter leaves the test result and files intact. It prints a command for you to run, and works with whole PNGs saved by Playwright as file attachments. A new snapshot that has no expected image cannot be paired.

The source repository’s `example/` contains two synthetic PNGs and a single failing comparison. Run `npm install` and `npm test` there to see the command. The test should exit with code 1.

[Get Diff Anything on the Mac App Store](https://apps.apple.com/us/app/diff-anything/id6795463996?mt=12&pt=127950828&ct=playwright-screenshots)
