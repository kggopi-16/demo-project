const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const store={get(k){try{return JSON.parse(localStorage.getItem('est_'+k))||[]}catch{return[]}},set(k,v){try{localStorage.setItem('est_'+k,JSON.stringify(v));return true}catch{return false}}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const price=p=>money(p.price)+(p.status=='Rent'?' a month':'');
const link=p=>'property-details.html?id='+p.id;
function toast(m){const t=$('#toast');t.textContent=m;t.className='show';clearTimeout(t.timer);t.timer=setTimeout(()=>t.className='',2500)}
function card(p){const w=store.get('wish').includes(p.id);return `<article class="card reveal"><a class="pic" href="${link(p)}"><img src="${p.images[0]}" alt="Sample photo for ${p.name}"></a><button class="heart ${w?'on':''}" data-wish="${p.id}" aria-label="Save ${p.name}" aria-pressed="${w}">♥</button><div><h3><a href="${link(p)}">${p.name}</a></h3><p class="price">${price(p)}</p><p>${p.type} for ${p.status.toLowerCase()} in ${p.location}</p><p>${p.beds?p.beds+' bed, ':''}${p.baths?p.baths+' bath, ':''}${(p.area||p.plot).toLocaleString('en-IN')} sq ft</p><label class="check"><input type="checkbox" data-compare="${p.id}" ${store.get('compare').includes(p.id)?'checked':''}> Compare</label></div></article>`}
