import { mkdir, copyFile } from 'node:fs/promises';
import { lessons } from '../course.js';
if (lessons.length !== 26 || new Set(lessons.map(l=>l.id)).size !== 26) throw Error('Course integrity failed');
await mkdir('dist', {recursive:true});
for (const file of ['index.html','style.css','app.js','course.js','diagrams.js','state.js','icon.svg']) await copyFile(file,`dist/${file}`);
console.log(`Built ${lessons.length} lessons, ${lessons.length*2} practice questions, and ${lessons.length} exam questions. Zero runtime dependencies.`);
