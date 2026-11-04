import fs from 'node:fs';
const decode=s=>s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#x27;/g,"'").replace(/&nbsp;/g,' ').replace(/<!--.*?-->/g,'').trim();
for(const lang of ['ru','en','et']) {
const raw=fs.readFileSync(lang==='ru'?'original.html':`original-${lang}.html`,'utf8');
const categories=[];
for(const s of raw.matchAll(/<section id="menu-([^"]+)"[\s\S]*?<\/section>/g)){
 const title=decode(s[0].match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1]||'');
 const items=[...s[0].matchAll(/<article[\s\S]*?<\/article>/g)].map(a=>{
  const h=a[0]; const img=h.match(/<img[^>]*src="[^"]*url=([^&"]+)/)?.[1];
  const ps=[...h.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/g)].map(x=>decode(x[1]));
  return {name:decode(h.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1]||''),price:ps.find(x=>x.includes('€'))||'',portion:decode(h.match(/<span class="shrink-0[^>]*>([\s\S]*?)<\/span>/)?.[1]||''),tags:[...h.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(x=>decode(x[1])),description:ps.filter(x=>x&&!x.includes('€')).join(' · '),image:img?decodeURIComponent(img):null};
 });
 categories.push({id:s[1],title,items});
}
fs.writeFileSync(`dist/menu-${lang}.json`,JSON.stringify(categories));
if(lang==='ru') fs.writeFileSync('images.json',JSON.stringify([...new Set(categories.flatMap(c=>c.items.map(i=>i.image).filter(Boolean)))]));
console.log(`${lang}: ${categories.length} categories, ${categories.reduce((n,c)=>n+c.items.length,0)} items`);
}
