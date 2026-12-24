// npm install && npm run build  ->  assets/cine/cine.js
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
await build({
  entryPoints: [fileURLToPath(new URL('./src/index.js', import.meta.url))], outfile: fileURLToPath(new URL('../../assets/cine/cine.js', import.meta.url)),
  bundle: true, minify: true, format: 'iife', globalName: 'FypCine', target: ['es2020', 'safari16'], legalComments: 'eof', logLevel: 'info'
});
