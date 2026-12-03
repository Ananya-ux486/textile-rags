import {readFile,writeFile} from 'node:fs/promises';
const urls=JSON.parse(await readFile(new URL('../public/assets/products/sources.json',import.meta.url),'utf8'));
let failed=0;for(const [i,url] of urls.entries()){try{const r=await fetch(url);if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))throw Error('Not an image');await writeFile(new URL(`../public/assets/products/${i}.jpg`,import.meta.url),Buffer.from(await r.arrayBuffer()));console.log('Saved',i)}catch(e){failed++;console.error(i,e.message)}}if(failed)process.exitCode=1;
