const opts=(a,label)=>`<option value="">${label}</option>`+a.map(x=>`<option>${x}</option>`).join('');
function initFilters(page){
const home=$('#search'),f=home||$('#filters');if(!f)return;
const sel=(n,l,a,any)=>`<label>${l}<select name="${n}">${opts(a,any)}</select></label>`;
const num=(n,l)=>`<label>${l}<input type="number" min="0" name="${n}"></label>`;
f.innerHTML=`<label>Search<input name="q" placeholder="Name or keyword"></label>${sel('location','Location',Object.keys(PLACES),'Any location')}${sel('type','Category',TYPES,'Any category')}${page=='buy'||page=='rent'?'':sel('status','Sale or rent',['Sale','Rent'],'Either')}${home?'':num('min','Minimum price (₹)')+num('max','Maximum price (₹)')+sel('beds','Bedrooms (at least)',[1,2,3,4,5],'Any')+'<label>Sort by<select name="sort"><option value="new">Latest</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option></select></label>'}<button class="btn">${home?'Search properties':'Clear filters'}</button>`;
if(home)return;
const q=new URLSearchParams(location.search);q.forEach((v,k)=>{if(f.elements[k])f.elements[k].value=v});
const run=()=>{const v=Object.fromEntries(new FormData(f));
let a=PROPERTIES.filter(p=>(page!='buy'||p.status=='Sale')&&(page!='rent'||p.status=='Rent')&&(!v.status||p.status==v.status)&&(!v.location||p.location==v.location)&&(!v.type||p.type==v.type)&&(!v.q||(p.name+p.description+p.type).toLowerCase().includes(v.q.toLowerCase()))&&(!v.min||p.price>=+v.min)&&(!v.max||p.price<=+v.max)&&(!v.beds||p.beds>=+v.beds)&&(!q.get('saved')||store.get('wish').includes(p.id)));
a.sort((x,y)=>v.sort=='low'?x.price-y.price:v.sort=='high'?y.price-x.price:y.order-x.order);
$('#count').textContent=a.length+(q.get('saved')?' saved':'')+' demo properties';
$('#list').innerHTML=a.map(card).join('')||'<p>No matches. Clear a filter, or save a property with the heart.</p>';observe()};
f.oninput=run;f.onsubmit=e=>{e.preventDefault();f.reset();run()};document.addEventListener('wishchange',run);run()}
