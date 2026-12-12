// Offline packaging modifications, 2026-11-01. Upstream app: bra1n/townsquare, GPL-3.0.
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const mime = {'.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.ttf':'font/ttf','.woff':'font/woff','.woff2':'font/woff2','.eot':'application/vnd.ms-fontobject','.json':'application/json'};
function data(file) {
  const clean = file.replace(/^\//, '').split(/[?#]/)[0];
  const full = path.join(root,clean);
  if (!fs.existsSync(full)) throw Error('Missing offline asset: '+file);
  return 'data:'+(mime[path.extname(full)]||'application/octet-stream')+';base64,'+fs.readFileSync(full).toString('base64');
}
let css = fs.readFileSync(path.join(root,'css/app.fa253dc4.css'),'utf8')+'\n'+fs.readFileSync(path.join(root,'fonts.css'),'utf8');
css = css.replace(/url\(([^)]+)\)/g, (all,v)=>{
  v=v.replace(/["']/g,'');
  if(v.startsWith('data:')||v.startsWith('#'))return all;
  const hash=v.includes('#')?'#'+v.split('#')[1]:'';
  return 'url("'+data(v)+hash+'")';
});
let app=fs.readFileSync(path.join(root,'js/app.a52636bf.js'),'utf8');
// Webpack prefixes asset strings with its public path. Embedded data URLs need no prefix.
if(!app.includes('i.p="/"'))throw Error('Unexpected webpack public path');
app=app.replace('i.p="/"','i.p=""');
app=app.replace(/(["'])((?:img|fonts|static)\/[^"']+)\1/g,(_,q,v)=>q+data(v)+q);
app=app.replace(/(["'])(\/scripts\/\d+\.json)\1/g,(_,q,v)=>q+data(v)+q);
const vendor=fs.readFileSync(path.join(root,'js/chunk-vendors.4144e6f3.js'),'utf8');
let html=fs.readFileSync(path.join(root,'index.html'),'utf8');
html=html.replace(/<link\b[^>]*>/g,'');
html=html.replace(/<script\b[^>]*><\/script>/g,'');
html=html.replace('</head>', ()=>'<meta http-equiv="Content-Security-Policy" content="default-src \'self\' data: blob:; script-src \'unsafe-inline\' \'unsafe-eval\' data:; style-src \'unsafe-inline\' data:; img-src data: blob:; font-src data:; connect-src data: blob:; object-src \'none\'"><link rel="icon" href="'+data('static/favicon-32x32.png')+'"><style>'+css+'</style></head>');
const safe=s=>s.replace(/<\/script/gi,'<\\/script');
html=html.replace('</body>',()=>'<script>'+safe(vendor)+'</script><script>'+safe(app)+'</script></body>');
fs.writeFileSync(path.join(root,'Clocktower-Offline.html'),html);
console.log('Created standalone HTML: '+Buffer.byteLength(html)+' bytes');

