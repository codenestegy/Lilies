const esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
delivery.innerHTML=Object.entries(CONFIG.fees).map(([n,f])=>`<option value="${n}">${n} (${f} EGP)</option>`).join('');
const rows=()=>PRODUCTS.filter(p=>Cart.items[p.id]).map(p=>({...p,q:Cart.items[p.id]}));
const sub=()=>rows().reduce((s,r)=>s+r.price*r.q,0);
function update(){
 transfer.hidden=transfer.disabled=pay.value==='Cash on Delivery';
 payInfo.textContent=`Transfer the total to ${pay.value==='InstaPay'?CONFIG.instapay:CONFIG.vodafone}, then add the receipt and reference. We check it before preparing your order.`;
 sum.textContent=sub()?`Subtotal ${sub()} + delivery ${CONFIG.fees[delivery.value]} = ${sub()+CONFIG.fees[delivery.value]} EGP`:'Your cart is empty. Add flowers before checking out.';
}
form.onchange=update;cart.addEventListener('close',update);update();
const d=new Date();form.date.min=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
form.onsubmit=e=>{e.preventDefault();if(!sub())return update();
 const v=Object.fromEntries(new FormData(form)),no='LF-'+Date.now().toString().slice(-7),total=sub()+CONFIG.fees[v.delivery];
 const text=[`Order ${no}`,...rows().map(r=>`${r.q} x ${r.name}${r.details?` (${r.details})`:''}: ${r.price*r.q} EGP`),`Name: ${v.name}`,`Phone: ${v.phone} ${v.phone2}`,`Address: ${v.address}, ${v.area}, ${v.city}`,`${v.delivery}: ${v.date}, ${v.time}`,`Payment: ${v.pay}${v.ref?' ref '+v.ref:''}`,`Notes: ${v.notes||'-'}`,`Total: ${total} EGP`].join('\n');
 form.hidden=true;done.innerHTML=`<h2>One last step: send your order</h2><p>Your order is not with us until you send it on WhatsApp.${v.ref?' Attach your receipt screenshot in the chat. Payment is not verified yet.':''}</p><p style="white-space:pre-line">${esc(text)}</p><a class="btn" target="_blank" href="${wa(text)}">Send on WhatsApp</a>`;
 Cart.items={};try{localStorage.removeItem('cart')}catch{}Cart.render();scrollTo(0,0)};
