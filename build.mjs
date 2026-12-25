import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./', import.meta.url));
const result = await build({
  absWorkingDir: root,
  entryPoints: {
    translation: 'integration/translation.ts',
    'translation-turbo': 'integration/translation-turbo.ts',
  },
  outdir: 'extension/src',
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'chrome120',
  charset: 'utf8',
  minify: true,
  legalComments: 'inline',
  banner: { js: '/*! Includes github-chinese (MIT); see licenses/ and NOTICE.txt. */' },
  metafile: true,
  write: false,
});

const inputs = Object.keys(result.metafile.inputs);
const unwanted = /\/(?:core\/[^/]*(?:accelerate|auto-load|freshness|new-tab|search-purify|folder-download)|shared\/(?:github-api|settings|update-check)|locales\/(?!zh-CN\/|shared\/|emoji-names\.ts$|dependabot-selectors\.ts$)|locales\/zh-CN\/payment-form\.ts)/;
const rejected = inputs.filter((file) => unwanted.test(file));
if (rejected.length) throw new Error(`Unexpected translation inputs: ${rejected.join(', ')}`);

const { writeFile } = await import('node:fs/promises');
for (const file of result.outputFiles) {
  await writeFile(file.path, file.contents);
  console.log(`${file.path.slice(root.length)}: ${Math.round(file.contents.byteLength / 1024)} KiB`);
}
