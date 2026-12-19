/* SPORTS ZONE - shared demo logic (localStorage only, no backend) */
const DEF=[
{id:1,name:'Volt Runner X',cat:'shoes',price:129,stock:40},{id:2,name:'Neon Pulse Trainer',cat:'shoes',price:149,stock:25},
{id:3,name:'Apex Court Pro',cat:'shoes',price:139,stock:18},{id:4,name:'Stealth Racer',cat:'shoes',price:169,stock:12},
{id:5,name:'Terra Trail GTX',cat:'shoes',price:159,stock:30},{id:6,name:'Zone Performance Tee',cat:'apparel',price:39,stock:80},
{id:7,name:'Elite Training Jersey',cat:'apparel',price:55,stock:60},{id:8,name:'Flex Pro Shorts',cat:'apparel',price:45,stock:70},
{id:9,name:'Midnight Hoodie',cat:'apparel',price:89,stock:35},{id:10,name:'Striker Match Ball',cat:'equipment',price:35,stock:100},
{id:11,name:'Zone Duffel Bag',cat:'equipment',price:65,stock:45},{id:12,name:'Arena Basketball',cat:'equipment',price:49,stock:55}];
DEF.forEach(p=>p.img='p'+p.id+'.png');
const $=s=>document.querySelector(s);
const LS=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const products=()=>LS('sz_products',DEF), cart=()=>LS('sz_cart',[]);
const money=n=>'$'+n.toFixed(2);
const total=()=>cart().reduce((a,i)=>{const p=products().find(x=>x.id==i.id);return a+(p?p.price*i.q:0)},0);
const count=()=>{const b=$('#cc');if(b)b.textContent=cart().reduce((a,i)=>a+i.q,0)};

/* Shared header + footer injected on every page */
function layout(){
 const pg=document.body.dataset.page, L=[['index','Home'],['shop','Shop'],['about','About'],['login','Login'],['admin','Admin']];
 $('#nav').innerHTML=`<nav><div class="wrap"><a class="logo" href="index.html"><img src="images/logo.png" alt="logo">SPORTS <b>ZONE</b></a>
 <button class="menu" onclick="document.querySelector('.links').classList.toggle('open')">☰</button><div class="links">
 ${L.map(l=>`<a href="${l[0]}.html" class="${pg==l[0]?'on':''}">${l[1]}</a>`).join('')}<a href="cart.html" class="${pg=='cart'?'on':''}">Cart <span class="badge" id="cc">0</span></a></div></div></nav>`;
 $('#foot').innerHTML=`<footer><div class="wrap"><h3>THE TEAM BEHIND SPORTS ZONE</h3><div class="team">
 ${['Armia Medhat','Ali Khaled','Fayrouze el Zouk','Farah Amr'].map(n=>`<div class="glass">${n}</div>`).join('')}</div>
 <p>Contact: <a href="mailto:BNU@GMAIL.COM" style="color:var(--g)">BNU@GMAIL.COM</a></p><br><small>© 2026 SPORTS ZONE. ALL RIGHTS RESERVED.</small></div></footer>`;
 count();
}
function card(p){return `<div class="card glass"><img src="images/${p.img}" alt="${p.name}"><h3>${p.name}</h3><div class="price">${money(p.price)}</div><button class="btn sm" onclick="add(${p.id},this)">Add to cart</button></div>`}
function add(id,b){const c=cart(),i=c.find(x=>x.id==id);i?i.q++:c.push({id,q:1});save('sz_cart',c);count();if(b){b.textContent='Added ✓';setTimeout(()=>b.textContent='Add to cart',1000)}}
function qty(id,d){const c=cart(),i=c.find(x=>x.id==id);i.q+=d;save('sz_cart',i.q<1?c.filter(x=>x.id!=id):c);renderCart();count()}
function rm(id){save('sz_cart',cart().filter(x=>x.id!=id));renderCart();count()}
function renderCart(){const P=products(),c=cart();
 $('#items').innerHTML=c.length?c.map(i=>{const p=P.find(x=>x.id==i.id);return p?`<div class="row glass"><img src="images/${p.img}" alt=""><div style="flex:1"><h3>${p.name}</h3><div class="price">${money(p.price)}</div></div>
 <button class="btn sm" onclick="qty(${p.id},-1)">−</button><b>${i.q}</b><button class="btn sm" onclick="qty(${p.id},1)">+</button><button class="btn sm" onclick="rm(${p.id})">✕</button></div>`:''}).join(''):'<p>Your cart is empty. <a href="shop.html" style="color:var(--g)">Start shopping</a></p>';
 $('#total').textContent=money(total())}
function shop(){const q=$('#q').value.toLowerCase(),c=$('#cat').value,s=$('#sort').value;
 let r=products().filter(p=>p.name.toLowerCase().includes(q)&&(c=='all'||p.cat==c));
 if(s=='asc')r.sort((a,b)=>a.price-b.price);if(s=='desc')r.sort((a,b)=>b.price-a.price);
 $('#grid').innerHTML=r.map(card).join('')||'<p>No products found.</p>'}
function placeOrder(e){e.preventDefault();if(!cart().length)return alert('Your cart is empty');
 const o=LS('sz_orders',[]);o.push({id:1000+o.length+1,name:$('#fn').value,total:total(),date:new Date().toLocaleDateString(),pay:document.querySelector('[name=pay]:checked').value});
 save('sz_orders',o);save('sz_cart',[]);count();$('#co').innerHTML='<div class="glass"><h2>Order <em>confirmed</em></h2><p>Thank you! Order #'+o[o.length-1].id+' was saved (demo only, no payment taken).</p><br><a class="btn" href="shop.html">Keep shopping</a></div>'}
function auth(e,mode){e.preventDefault();const em=$('#'+mode+'e').value,pw=$('#'+mode+'p').value;
 if(mode=='s'){save('sz_user',{em,pw});$('#msg').textContent='Account created (demo, stored in your browser). You can log in now.'}
 else{const u=LS('sz_user',null);$('#msg').textContent=u&&u.em==em&&u.pw==pw?'Welcome back, '+em+'!':'Invalid credentials (sign up first).'}}
function admin(){const P=products(),O=LS('sz_orders',[]);
 $('#stats').innerHTML=[['Products',P.length],['Orders',O.length],['Revenue',money(O.reduce((a,o)=>a+o.total,0))],['Low stock',P.filter(p=>p.stock<20).length]].map(s=>`<div class="glass"><div class="stat">${s[1]}</div>${s[0]}</div>`).join('');
 $('#inv').innerHTML=P.map(p=>`<tr><td>${p.name}</td><td>${p.cat}</td><td>${money(p.price)}</td><td><input type="number" value="${p.stock}" onchange="stock(${p.id},this.value)"></td><td><button class="btn sm" onclick="del(${p.id})">Delete</button></td></tr>`).join('');
 $('#ord').innerHTML=O.map(o=>`<tr><td>#${o.id}</td><td>${o.name}</td><td>${o.date}</td><td>${o.pay}</td><td>${money(o.total)}</td></tr>`).join('')||'<tr><td colspan=5>No orders yet</td></tr>'}
function stock(id,v){const P=products();P.find(p=>p.id==id).stock=+v;save('sz_products',P);admin()}
function del(id){save('sz_products',products().filter(p=>p.id!=id));admin()}
function resetDemo(){['sz_products','sz_orders','sz_cart'].forEach(k=>localStorage.removeItem(k));admin();count()}
document.addEventListener('DOMContentLoaded',()=>{layout();const pg=document.body.dataset.page;
 if(pg=='index')$('#featured').innerHTML=products().slice(0,4).map(card).join('');
 if(pg=='shop'){['q','cat','sort'].forEach(i=>$('#'+i).addEventListener('input',shop));shop()}
 if(pg=='cart')renderCart();if(pg=='checkout')$('#total').textContent=money(total());if(pg=='admin')admin()});
