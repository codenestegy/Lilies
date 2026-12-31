const Cart={
 items:(()=>{try{return JSON.parse(localStorage.getItem('cart'))||{}}catch{return{}}})(),
 change(id,d){const q=(this.items[id]||0)+d;q>0?this.items[id]=q:delete this.items[id];try{localStorage.setItem('cart',JSON.stringify(this.items))}catch{}this.render()},
 render(){
  const rows=PRODUCTS.filter(p=>this.items[p.id]).map(p=>({...p,q:this.items[p.id]}));
  const sub=rows.reduce((s,r)=>s+r.price*r.q,0),total=sub?sub+CONFIG.delivery:0;
  count.textContent=rows.reduce((s,r)=>s+r.q,0);
  lines.innerHTML=rows.map(r=>`<div class="row"><span>${r.name}<br>${r.price*r.q} EGP</span><span><button data-id="${r.id}" data-d="-1" aria-label="Decrease">−</button>${r.q}<button data-id="${r.id}" data-d="1" aria-label="Increase">+</button><button data-id="${r.id}" data-d="${-r.q}">Remove</button></span></div>`).join('')||'<p>Your cart is empty. Explore a collection to add flowers.</p>';
  totals.innerHTML=sub?`Subtotal: ${sub} EGP<br>Delivery from: ${CONFIG.delivery} EGP<br><b>Total: ${total} EGP</b>`:'';
  order.hidden=!sub;
  lines.insertAdjacentHTML('beforeend',rows.filter(r=>r.state).map(r=>`<a href="builder.html?edit=${r.id}">Edit ${r.name}</a><br>`).join(''));
 }
};
const wa=t=>`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
