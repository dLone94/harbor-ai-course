import { mkdir, copyFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { lessons } from '../course.js';
if (lessons.length !== 26 || new Set(lessons.map(l=>l.id)).size !== 26) throw Error('Course integrity failed');
await mkdir('dist', {recursive:true});
for (const file of ['index.html','style.css','icon.svg']) await copyFile(file,`dist/${file}`);
await build({entryPoints:['app.js'],bundle:true,minify:true,format:'esm',target:['es2020'],outfile:'dist/app.js',legalComments:'eof'});
console.log(`Built ${lessons.length} lessons with locally bundled Three.js, ${lessons.length*2} practice questions, and ${lessons.length} exam questions.`);
