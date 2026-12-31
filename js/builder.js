// [name, price, color, petals]
const F=[['Red Rose',45,'#a3182f',6],['White Rose',45,'#fbf7ee',6],['Pink Rose',45,'#e58fa3',6],['Tulip',40,'#d9536f',3],['Sunflower',50,'#f2b51d',12],["Baby's Breath",25,'#fff',9],['Lily',65,'#f6d5dc',5],['Peony',90,'#ef9fb4',9],['Eucalyptus',20,'#87917A',2],['White Lily',65,'#ddd',6],['Yellow Lily',65,'#ddd',6],['Blue Lily',85,'#ddd',6],['Orange Lily',65,'#ddd',6],['Stargazer Lily',75,'#ddd',6],['Chamomile',30,'#ddd',6],['Gerbera',40,'#ddd',6],['Pink Carnation',30,'#ddd',6],['Candy Carnation',35,'#ddd',6],['White Orchid',110,'#ddd',6],['Purple Orchid',110,'#ddd',6],['Yellow Orchid',110,'#ddd',6],['Calla Lily',80,'#ddd',6],['Chrysanthemum',45,'#ddd',6],['Peach Rose',55,'#ddd',6],['Lisianthus',45,'#ddd',6],['Iris',70,'#ddd',6],['Pink Calla',85,'#ddd',6],['Hydrangea',120,'#ddd',6],['White Tulip',40,'#ddd',6]];
const O={wrapping:[['Classic White','#fff',40],['Soft Pink','#f2cdd2',50],['Beige Kraft','#c8a982',40],['Burgundy','#682C3B',60],['Pastel Blue','#c5d8e8',50],['Floral Printed','url(#floral)',80],['Luxury Transparent','#ffffff66',100],['Navy Blue','#1f3a6e',60],['Love Letter','#efe2c4',80]],
shapes:[['Classic Round','',0],['Hand-Tied','',30],['Heart-Shaped','',120],['Elegant Asymmetric','',80],['Luxury Large','',200]],
ribbons:[['Cream Lace','#efe6cf',20],['Dusty Pink','#D9A6A6',15],['Burgundy Velvet','#682C3B',25],['Champagne Gold','#cdb37a',30],['Sage Green','#87917A',15],['Rust Satin','#a8442a',20],['Green Gold','#6f9080',35],['Navy Lace','#1e2747',25]],
styles:[['Bow','',0],['Simple band','',0]],cards:[['No card','',0],['Ivory','#fffaf0',30],['Blush','#f6dde0',30],['Sage','#dde2d3',30]],
fonts:[['Cormorant Garamond','',0],['Jost','',0],['cursive','',0]]};
const fresh=()=>({q:{},wrapping:2,shapes:0,ribbons:0,styles:0,cards:0,fonts:0,msg:''});
const editId=new URLSearchParams(location.search).get('edit');
let S=DESIGNS[editId]?structuredClone(DESIGNS[editId].state):fresh();
const total=()=>F.reduce((s,f,i)=>s+f[1]*(S.q[i]||0),0)+Object.keys(O).reduce((s,k)=>s+O[k][S[k]][2],0);
const stems=()=>F.flatMap((_,i)=>Array(S.q[i]||0).fill(i));
// Real photos: transparent PNGs in assets/. A drawing is used until a file exists.
const has={},slug=n=>n.toLowerCase().replace(/'/g,'').replace(/ /g,'-');
const art=(src,x,y,w,h)=>`<image href="${src}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const flowerPng=i=>`assets/flowers/${slug(F[i][0])}.png`;
const layer=(dir,key,part='')=>`assets/${dir}/${slug(O[key][S[key]][0])}${part}.png`;
const pick=(src,drawing)=>has[src]?art(src,0,0,400,460):drawing;
// vertical position of the knot for each photo wrapping
const KNOT={'Soft Pink':310,'Love Letter':345,'Beige Kraft':385};
const ribbonLayer=drawing=>{const src=layer('ribbons','ribbons');return !S.styles&&has[src]?art(src,0,(KNOT[O.wrapping[S.wrapping][0]]||355)-355,400,460):drawing};
function bloom(i,x,y){const[n,,c,p]=F[i];let h='';
 if(has[flowerPng(i)])return `<g transform="translate(${x} ${y})">${art(flowerPng(i),-48,-48,96,96)}</g>`;
 for(let k=0;k<p;k++)h+=n==="Baby's Breath"?`<circle cx="${18*Math.cos(k*2.4)}" cy="${k*3-14}" r="4" fill="#fff" stroke="#bbb"/>`:`<ellipse cy="-13" rx="${p>9?5:n==='Eucalyptus'?11:10}" ry="${n==='Tulip'?20:15}" fill="${c}" stroke="#0003" transform="rotate(${n==='Tulip'?(k-1)*28:k*360/p})"/>`;
 if(n!=="Baby's Breath"&&n!=='Tulip'&&n!=='Eucalyptus')h+=`<circle r="8" fill="${n==='Sunflower'?'#4a2c17':c}" stroke="#0004"/>`;
 return `<g transform="translate(${x} ${y})">${h}</g>`}
function spot(k,n){const sh=S.shapes,r=Math.sqrt((k+.5)/Math.max(n,6)),a=k*2.4;
 if(sh===2){const t=a,s=r*5.6;return[200+16*Math.sin(t)**3*s,175-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*s]}
 const[w,h]=[[100,90],[75,110],0,[120,85],[135,115]][sh];
 return[200+w*r*Math.cos(a),185+h*r*Math.sin(a)+(sh===3?-r*Math.cos(a)*55:0)]}
function render(){
 const l=stems(),pts=l.map((_,k)=>spot(k,l.length)),w=O.wrapping[S.wrapping][1],rb=O.ribbons[S.ribbons][1];
 preview.innerHTML=`<svg viewBox="0 0 400 460" role="img" aria-label="Bouquet preview"><defs><pattern id="floral" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#f3e6dc"/><circle cx="10" cy="10" r="5" fill="#D9A6A6"/><circle cx="23" cy="22" r="3" fill="#87917A"/></pattern></defs>
 ${pick(layer('wrapping','wrapping','-back'),`<path d="M55 150L200 445L345 150Q200 230 55 150Z" fill="${w}" stroke="#0002"/>`)}${pts.map(p=>`<path d="M200 370L${p}" stroke="#66734f" stroke-width="3"/>`).join('')}${l.map((f,k)=>bloom(f,...pts[k])).join('')}
 ${pick(layer('wrapping','wrapping','-front'),`<path d="M90 225L200 445L310 225Q200 310 90 225Z" fill="${w}" stroke="#0002"/>`)}
 ${ribbonLayer(`<rect x="163" y="355" width="74" height="18" fill="${rb}" stroke="#0003"/>${S.styles?'':`<path d="M200 364q-60-35-45 5t45-5q60-35 45 5t-45-5l-25 55m25-55l25 55" fill="${rb}" stroke="${rb}" stroke-width="7"/>`}`)}
 ${l.length?'':'<text x="200" y="140" text-anchor="middle">Add flowers to begin</text>'}</svg>`;
 flowers.innerHTML=F.map((f,i)=>`<div class="row"><svg width="44" height="44" viewBox="-48 -48 96 96">${bloom(i,0,0)}</svg><span style="flex:1">${f[0]}<br>${f[1]} EGP</span><button data-f="${i}" data-n="-1" aria-label="Remove ${f[0]}">−</button>${S.q[i]||0}<button data-f="${i}" data-n="1" aria-label="Add ${f[0]}">+</button></div>`).join('');
 for(const k in O)window[k].innerHTML=O[k].map(([n,c,p],i)=>`<button data-k="${k}" data-i="${i}" aria-pressed="${S[k]===i}">${c.startsWith('#')?`<i style="background:${c};border:1px solid #ccc"></i>`:''}${n}${p?` +${p}`:''}</button>`).join('');
 cardView.hidden=!S.cards;cardView.style.background=O.cards[S.cards][1];cardView.style.fontFamily=O.fonts[S.fonts][0];cardView.textContent=S.msg||'Your message';
 summary.textContent=`${l.length} stems, ${O.wrapping[S.wrapping][0]} wrap, ${O.ribbons[S.ribbons][0]} ribbon, ${O.cards[S.cards][0]}${S.cards?' card':''}`;
 price.textContent=`Total: ${total()} EGP`;preview.dataset.price=`${total()} EGP`;add.disabled=!l.length;add.textContent=DESIGNS[editId]?'Save changes':'Add to cart';
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.f){S.q[d.f]=Math.max(0,Math.min(30,(S.q[d.f]||0)+ +d.n));render()}if(d.k){S[d.k]=+d.i;render()}});
msg.value=S.msg;msg.oninput=()=>{S.msg=msg.value;render()};reset.onclick=()=>{S=fresh();msg.value='';render()};
add.onclick=()=>{const id=DESIGNS[editId]?editId:'c'+Date.now();
 const p={id,name:'Custom bouquet',price:total(),state:structuredClone(S),details:F.map((f,i)=>S.q[i]?`${S.q[i]} ${f[0]}`:'').filter(Boolean).join(', ')+'; '+Object.keys(O).filter(k=>k!=='fonts').map(k=>O[k][S[k]][0]).join(', ')+(S.cards?`; message: ${S.msg}`:'')};
 DESIGNS[id]=p;try{localStorage.setItem('designs',JSON.stringify(DESIGNS))}catch{}
 const at=PRODUCTS.findIndex(x=>x.id===id);at<0?PRODUCTS.push(p):PRODUCTS[at]=p;
 Cart.items[id]?Cart.change(id,0):Cart.change(id,1);cart.showModal()};
render();
[...F.map((_,i)=>flowerPng(i)),...O.wrapping.flatMap(([n])=>['-back','-front'].map(p=>`assets/wrapping/${slug(n)}${p}.png`)),...O.ribbons.map(([n])=>`assets/ribbons/${slug(n)}.png`)]
.forEach(src=>{const im=new Image();im.onload=()=>{has[src]=true;render()};im.src=src});
