import { mkdir, copyFile, cp, stat } from 'node:fs/promises';
import { build } from 'esbuild';
import { lessons } from '../course.js';
import { illustrations } from '../illustrations.js';
if (!lessons.length || new Set(lessons.map(l=>l.id)).size !== lessons.length) throw Error('Course integrity failed');
for (const lesson of lessons) {
  const illustration = illustrations[lesson.id];
  if (!illustration?.alt || illustration.notes?.length !== 3) throw Error(`Missing illustrated explanation: ${lesson.id}`);
  if (!(await stat(illustration.src)).isFile()) throw Error(`Missing artwork: ${lesson.id}`);
}
await mkdir('dist', {recursive:true});
for (const file of ['index.html','style.css','activities.css','icon.svg']) await copyFile(file,`dist/${file}`);
await cp('assets', 'dist/assets', {recursive:true});
await build({entryPoints:['app.js'],bundle:true,minify:true,format:'esm',target:['es2020'],outfile:'dist/app.js',legalComments:'eof'});
console.log(`Built ${lessons.length} illustrated lessons with locally bundled Three.js, ${lessons.length*2} practice questions, and ${lessons.length} exam questions.`);
