import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url)),base='/api-sentinel/';
const html=await readFile(resolve(root,'docs/index.html'),'utf8');
const refs=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1]).filter(s=>s.startsWith(base));
assert.ok(refs.some(s=>s.endsWith('.js')),'Pages must have an application entry');
assert.ok(refs.some(s=>s.endsWith('.css')),'Pages must have a stylesheet');
for(const ref of refs){const path=resolve(root,'docs',ref.slice(base.length));assert.ok((await stat(path)).isFile(),`Missing Pages asset ${ref}`);if(ref.endsWith('.css')){const css=await readFile(path,'utf8');for(const match of css.matchAll(/url\(([^)]+)\)/g)){const url=match[1].replaceAll('"','').replaceAll("'",'');if(url.startsWith('data:')||url.startsWith('http'))continue;const asset=url.startsWith(base)?resolve(root,'docs',url.slice(base.length)):resolve(dirname(path),url);assert.ok((await stat(asset)).isFile(),`Missing CSS asset ${url}`)}}}
assert.ok(!html.includes('127.0.0.1')&&!html.includes('localhost'),'Published HTML must not require a loopback server');
assert.ok((await stat(resolve(root,'docs/.nojekyll'))).isFile());
console.log(`Pages asset paths verified: ${refs.length} entry references, stylesheets and fonts.`);