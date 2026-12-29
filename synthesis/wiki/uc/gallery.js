const $=s=>document.querySelector(s),grid=$('.grid'),main=$('main'),query=$('#query'),count=$('#count')
let current=-1,groups=[],cache={},pending=new Set()
function paintUC(map){
 const g=cards.findIndex(c=>map[c[0]])>>5
 pending.delete(g);cache[g]=map
 if(g===current)render()
 for(const k of Object.keys(cache))if(+k!==current)delete cache[k]
}
function matches(c){
 return (!count.value||c[3].length===+count.value)&&(c[0]+' '+c[1]+' '+c[4]).toLowerCase().includes(query.value.toLowerCase().trim())
}
function render(){
 const hash=location.hash.slice(1),id=hash.split('-')[1]
 let g=hash.startsWith('page-')?Number(id)-1:cards.findIndex(c=>c[0]===id)>>5
 if(hash.startsWith('card-')&&g>=0&&!matches(cards.find(c=>c[0]===id))){
  query.value='';count.value=''
 }
 groups=[...new Set(cards.map((c,i)=>matches(c)?i>>5:-1))].filter(i=>i>=0)
 if(!groups.includes(g))g=groups[0]
 const i=groups.indexOf(g)
 $('#prev').disabled=i<=0;$('#next').disabled=i<0||i===groups.length-1
 $('output').textContent=groups.length?'Seite '+(i+1)+' / '+groups.length:'Keine Treffer'
 current=g
 if(g===undefined){grid.replaceChildren();return}
 if(!cache[g]){
  delete main.dataset.loaded
  grid.textContent='Bilder werden geladen …'
  if(pending.has(g))return
  pending.add(g)
  const s=document.createElement('script')
  s.src='art'+g+'.js';s.onload=()=>s.remove()
  s.onerror=()=>{pending.delete(g);s.remove();if(current===g)grid.textContent='Laden fehlgeschlagen. Bitte Seite neu laden.'}
  document.head.append(s);return
 }
 const list=cards.slice(g*32,g*32+32).filter(matches)
 if(main.dataset.loaded!==String(g)||grid.children.length!==list.length||list.some(([key])=>!document.getElementById('card-'+key))){
  grid.innerHTML=list.map(([key,name,html,colors,rules])=>'<article id="card-'+key+'"><a class="open" aria-label="'+name+' vergrößern" href="#zoom-'+key+'">'+html.replace('src="@"','src="data:image/webp;base64,'+cache[g][key]+'"')+'</a><div class="zoom" id="zoom-'+key+'"><a href="#card-'+key+'">Schließen ×</a></div>'+ (rules?'<p>'+rules.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</p>':'')+'</article>').join('')
 }
 main.dataset.loaded=g
 if(hash.startsWith('card-'))document.getElementById(hash)?.scrollIntoView({block:'center'})
 if(hash.startsWith('page-'))scrollTo(0,0)
}
function filter(){history.replaceState(null,'',location.pathname);delete main.dataset.loaded;render()}
query.oninput=count.onchange=filter
$('#prev').onclick=()=>location.hash='page-'+(groups[groups.indexOf(current)-1]+1)
$('#next').onclick=()=>location.hash='page-'+(groups[groups.indexOf(current)+1]+1)
window.onhashchange=render
render()
