// Pone en index.html la huella (hash) del <script> para la política de seguridad (CSP).
// Ejecutar después de cada cambio en el código: node csp.mjs   (con --check solo comprueba)
// Si la huella no coincide, el navegador bloquea el código y la app sale en blanco.
import fs from 'node:fs';import {createHash} from 'node:crypto';
const f=new URL('./index.html',import.meta.url),html=fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');
const js=html.match(/<script>([\s\S]*?)<\/script>/g);
if(js?.length!==1)throw new Error('Se esperaba un solo <script>');
const hash=createHash('sha256').update(js[0].slice(8,-9)).digest('base64');
const nuevo=html.replace(/script-src 'sha256-[^']*'/,()=>`script-src 'sha256-${hash}'`);
if(!nuevo.includes(`script-src 'sha256-${hash}'`))throw new Error('No encuentro la política en index.html');
if(nuevo===html)console.log('Huella correcta');
else if(process.argv.includes('--check')){console.error('Huella desactualizada: ejecuta node csp.mjs');process.exitCode=1;}
else{fs.writeFileSync(f,nuevo);console.log('Huella actualizada');}
