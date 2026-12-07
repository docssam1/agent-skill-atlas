// Local QA serves the exact Worker build; production continues to use that Worker.
import { createServer } from 'node:http';
import { execFileSync } from 'node:child_process';
execFileSync(process.execPath, ['build.mjs'], { stdio:'inherit' });
const { default:worker } = await import('./dist/server/index.js');
const option = name => { const i=process.argv.indexOf(name);return i<0?undefined:process.argv[i+1]; };
const port = Number(option('--port') || process.env.PORT || 5173);
createServer(async (req,res) => {
 try {
  const response = await worker.fetch(new Request(new URL(req.url,'http://localhost'), {method:req.method}));
  res.writeHead(response.status,Object.fromEntries(response.headers));
  res.end(Buffer.from(await response.arrayBuffer()));
 } catch { res.writeHead(500);res.end('Preview error'); }
}).listen(port,option('--host') || '127.0.0.1',()=>console.log(`Worker preview ready on ${port}`));
