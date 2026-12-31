function draw(){
 let l=PRODUCTS.filter(p=>p.img&&(!fType.value||p.col===fType.value)&&(!fOcc.value||p.col===fOcc.value)&&(!fTag.value||(fTag.value==='best'?p.best:p.fresh)));
 if(fSort.value)l.sort((a,b)=>(a.price-b.price)*fSort.value);
 products.innerHTML=l.map(p=>{const c=COLLECTIONS.find(c=>c[0]===p.col);return `<article class="card"><div><div class="photo" style="background-image:url(assets/images/${p.img||p.col}.jpg),linear-gradient(160deg,#E8DED2,#D9A6A6,#682C3B)"></div></div><h3>${p.name}</h3><p>${c[2]}<br>${p.price} EGP</p><button class="btn" style="color:#fff;text-decoration:none" data-id="${p.id}" data-d="1" data-add>Add to cart</button></article>`}).join('')||'<p>No bouquets match. Change a filter.</p>';
}
document.querySelectorAll('.filters select').forEach(s=>s.onchange=draw);draw();
