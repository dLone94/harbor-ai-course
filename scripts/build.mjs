import { mkdir, copyFile, stat, rm, cp } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, dirname, basename } from 'node:path';
import { build } from 'esbuild';
import { lessons } from '../course.js';
import { illustrations } from '../illustrations.js';
if (!lessons.length || new Set(lessons.map(l=>l.id)).size !== lessons.length) throw Error('Course integrity failed');
for (const lesson of lessons) {
  const illustration = illustrations[lesson.id];
  if (!illustration?.alt || illustration.notes?.length !== 3) throw Error(`Missing illustrated explanation: ${lesson.id}`);
  if (illustration.type === 'comparison') {
    if (!lesson.learning?.comparison) throw Error(`Missing comparison: ${lesson.id}`);
    continue;
  }
  if (!(await stat(illustration.src)).isFile()) throw Error(`Missing artwork: ${lesson.id}`);
}
const projectRoot=fileURLToPath(new URL('../',import.meta.url));
const outputRoot=resolve(projectRoot,'dist');
if(dirname(outputRoot)!==resolve(projectRoot)||basename(outputRoot)!=='dist')throw Error('Unexpected build output directory');
await rm(outputRoot,{recursive:true,force:true});
await mkdir('dist', {recursive:true});
for (const file of ['index.html','style.css','activities.css','lesson-visuals.css','project.css','simple-term-view.css','mcp-lesson.css','learning-framework.css','micro-sandboxes.css','fonts.css','studio.css','home-studio.css','signal-atlas.css','neural.css','bughunt.css','pytrail.css','icon.svg']) await copyFile(file,`dist/${file}`);
await mkdir('dist/assets/illustrations', {recursive:true});
await cp('assets/fonts','dist/assets/fonts',{recursive:true});
await copyFile('assets/illustration-prompts.json','dist/assets/illustration-prompts.json');
for (const lesson of lessons) {
  if (illustrations[lesson.id].type === 'comparison') continue;
  const source=illustrations[lesson.id].src.replace(/^\.\//,'');
  await copyFile(source,`dist/${source}`);
}
await build({entryPoints:['app.js'],bundle:true,splitting:true,minify:true,format:'esm',target:['es2020'],outdir:'dist',entryNames:'app',chunkNames:'chunks/[name]-[hash]',legalComments:'eof'});
console.log(`Built ${lessons.length} illustrated lessons with an on-demand 3D bundle, ${lessons.length*2} practice questions, and ${lessons.length} exam questions.`);
