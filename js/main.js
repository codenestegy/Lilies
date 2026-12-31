const $=s=>document.querySelector(s);
if(window.grid)grid.innerHTML=COLLECTIONS.map(([id,n,d])=>`<article class="card"><div><div class="photo" role="img" aria-label="${n}" style="background-image:url(assets/images/${id}.jpg),linear-gradient(160deg,#E8DED2,#D9A6A6,#682C3B)">${GALLERY[id]?`<div class="alt" style="background-image:url(assets/images/${id}-2.jpg)"></div>`:''}</div></div><h3>${n}</h3><p>${d}</p><button data-col="${id}" aria-label="Explore ${n}">Explore</button></article>`).join('');
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.dataset.col){shopTitle.textContent=COLLECTIONS.find(c=>c[0]===b.dataset.col)[1];
  items.innerHTML=PRODUCTS.filter(p=>p.col===b.dataset.col).map(p=>`<div class="row"><span>${p.img?`<img class="thumb" alt="" src="assets/images/${p.img}.jpg">`:''}${p.name}<br>${p.price} EGP</span><button class="btn" data-id="${p.id}" data-d="1" data-add>Add to cart</button></div>`).join('');shop.showModal()}
 if(b.dataset.id){Cart.change(b.dataset.id,+b.dataset.d);if('add'in b.dataset){window.shop&&shop.close();cart.showModal()}}
 if(b.classList.contains('close'))b.closest('dialog').close();
});
cartBtn.onclick=()=>cart.showModal();
const toggle=o=>{menu.classList.toggle('open',o);menuBtn.setAttribute('aria-expanded',o)};
menuBtn.onclick=()=>toggle(!menu.classList.contains('open'));menu.onclick=()=>toggle(false);
const onScroll=()=>$('#nav').classList.toggle('solid',scrollY>60||!$('.hero'));addEventListener('scroll',onScroll);onScroll();
document.querySelectorAll('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa);a.target='_blank'});
$('#phone').href='tel:'+CONFIG.phone.replace(/\s/g,'');$('#phone').textContent=CONFIG.phone;
insta.href=CONFIG.instagram;fb.href=CONFIG.facebook;map.href=CONFIG.map;address.textContent=CONFIG.address;hours.textContent=CONFIG.hours;
Cart.render();
