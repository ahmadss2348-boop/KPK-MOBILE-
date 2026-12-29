const WA='923139712626';
const $=id=>document.getElementById(id);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rs=n=>'Rs '+Number(n).toLocaleString('en-PK');
const items=load('products',PRODUCTS);
let bag=load('bag',{});
const send=t=>window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(t),'_blank');
const lines=()=>Object.entries(bag).filter(([i])=>items[i]);
const total=()=>lines().reduce((a,[i,q])=>a+items[i][2]*q,0);
const count=()=>{const c=$('count');if(c)c.textContent=lines().reduce((a,[,q])=>a+q,0)};
function change(i,d){
 bag[i]=Math.min((bag[i]||0)+d,items[i][3]);
 if(bag[i]<=0)delete bag[i];
 save('bag',bag);count();if(window.drawCart)drawCart();
}
function card(i){const [n,c,p,s,ic]=items[i];return `<div class="card"><div class="pic">${esc(ic)}</div><a href="product.html?id=${i}">${esc(n)}</a><div class="price">${rs(p)}</div><span>${s>0?'In stock':'Out of stock'} · COD</span><button class="cta" ${s>0?'':'disabled'} onclick="change(${i},1);this.textContent='Added'">${s>0?'Add to Cart':'Sold out'}</button></div>`}
document.body.insertAdjacentHTML('afterbegin','<div class="wrap"><nav><a class="logo" href="index.html">GEARUP MOBILE</a><a href="shop.html">Shop</a><a href="deals.html">Deals</a><a href="track.html">Track</a><a href="about.html">About</a><a href="contact.html">Contact</a><a href="cart.html">Cart (<span id="count">0</span>)</a></nav></div>');
document.body.insertAdjacentHTML('beforeend','<div class="wrap"><footer><a href="policy.html">Delivery, replacement aur FAQs</a> · WhatsApp 0313 9712626</footer></div>');
count();
