const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
function handle(f,key,prefix,done){f.noValidate=true;f.onsubmit=e=>{e.preventDefault();const m=$('.msg',f);$$('input,select,textarea',f).forEach(x=>{if(x.type!='file'&&x.required)x.setCustomValidity(x.value.trim()?'':'Fill in this field')});
if(!f.checkValidity()){f.reportValidity();m.textContent='Check the highlighted fields.';return}
const id=prefix+'-'+Date.now().toString(36).toUpperCase(),data={...Object.fromEntries(new FormData(f)),id};
if(!store.set(key,[...store.get(key),data]))return m.textContent='This browser blocked local storage, so nothing was saved.';
m.textContent=`Demo confirmation ${id}. Saved in this browser only; no agency was contacted.`;toast('Saved: '+id);f.reset();done&&done()};f.oninput=e=>e.target.setCustomValidity&&e.target.setCustomValidity('')}
function initForms(){
const v=$('#visitForm');if(v){$('#props').innerHTML='<option value="">Choose a property</option>'+PROPERTIES.map(p=>`<option value="${p.id}">${p.name}, ${p.location}</option>`).join('');$('#props').value=new URLSearchParams(location.search).get('id')||'';v.elements.date.min=today();handle(v,'visits','VIS')}
const l=$('#listForm');if(l){$('#types').innerHTML=opts(TYPES,'Choose a type');
const mine=()=>$('#mine').innerHTML=store.get('listings').map(x=>`<p>${esc(x.id)}: ${esc(x.title)}, ${esc(x.location)}, ${money(+x.price)}</p>`).join('');
$('#photos').onchange=e=>{$('#preview').innerHTML='';[...e.target.files].forEach(file=>{const i=new Image();i.src=URL.createObjectURL(file);i.alt=file.name;$('#preview').append(i)})};
handle(l,'listings','LST',()=>{$('#preview').innerHTML='';mine()});mine()}
const q=$('#enquiry');if(q)handle(q,'enquiries','ENQ')}
