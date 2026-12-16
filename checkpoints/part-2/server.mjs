// Part 2 local reference API: mock programme data, not a transmitter controller.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const page = new URL('./index.html', import.meta.url);
const data = { mode:'training', live:false, title:'The Midnight Hour', artist:'Luna River', schedule:[{start:'22:00',title:'The Late Shift'},{start:'00:00',title:'Night Tracks'},{start:'02:00',title:'The Morning Mix'},{start:'06:00',title:'Daybreak'}], history:[{title:'Electric Skies',artist:'The Analog Hearts'},{title:'Fading Light',artist:'Harbour & Home'}] };
createServer(async (req,res)=>{
  try {
    if(req.url==='/api/station'){res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});return res.end(JSON.stringify(data));}
    if(req.url==='/' || req.url==='/index.html'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});return res.end(await readFile(page));}
    res.writeHead(404);res.end('Not found');
  } catch {res.writeHead(500);res.end('Local server error');}
}).listen(4174,'127.0.0.1',()=>console.log('RadioLab Part 2 at http://<scrubbed-url-domain>'));
