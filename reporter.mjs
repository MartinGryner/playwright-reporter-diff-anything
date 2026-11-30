import { isAbsolute, relative, resolve, sep } from 'node:path';

const bundleId = 'com.martingruner.diffanything';
const quote = value => "'" + value.replaceAll("'", "'\\''") + "'";

// Playwright adds a shared name stem before "-expected.png" and "-actual.png".
export function screenshotPairs(attachments, cwd = process.cwd()) {
  const pairs = new Map();
  for (const attachment of attachments) {
    if (!attachment.path || attachment.contentType !== 'image/png') continue;
    const match = /^(.+)-(expected|actual)\.png$/iu.exec(attachment.name);
    if (!match || /[\r\n\x00]/u.test(attachment.path)) continue;
    const [, stem, side] = match;
    const pair = pairs.get(stem) ?? {};
    pair[side.toLowerCase()] = resolve(cwd, attachment.path);
    pairs.set(stem, pair);
  }
  return [...pairs.values()].filter(({ expected, actual }) => expected && actual && expected !== actual);
}

export function openCommand({ expected, actual }, cwd = process.cwd()) {
  function localPath(path) {
    const fromCwd = relative(cwd, path);
    if (!fromCwd || fromCwd === '..' || fromCwd.startsWith(`..${sep}`) || isAbsolute(fromCwd)) return path;
    return `.${sep}${fromCwd}`;
  }
  return `/usr/bin/open -b ${bundleId} ${quote(localPath(expected))} ${quote(localPath(actual))}`;
}

export default class DiffAnythingReporter {
  onTestEnd(_test, result) {
    if (result.status !== 'failed') return;
    for (const pair of screenshotPairs(result.attachments)) {
      console.log(`Open expected and actual in Diff Anything on your Mac:\n  ${openCommand(pair)}`);
    }
  }

  printsToStdio() { return true; }
}
