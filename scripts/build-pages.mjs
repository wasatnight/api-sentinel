import {build} from 'vite';
import {rm} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const assets=resolve(root,'docs','assets');
if(assets!==join(root,'docs','assets'))throw new Error('Unexpected generated assets directory');
await rm(assets,{recursive:true,force:true});
await build({root,mode:'pages'});