const TYPES=['Apartment','Independent House','Luxury Villa','Residential Plot','Commercial Property','Office Space','Farm Land'];
const AGENTS=[['Meera Anand','Luxury homes'],['Arjun Rao','Plots and farm land'],['Sara Thomas','Rentals'],['Vikram Shah','Commercial and offices']].map(([name,focus],id)=>({id,name,focus,email:name.split(' ')[0].toLowerCase()+'@example.com'}));
const PLACES={'Marina Heights':[78,38],'Palm Grove':[30,62],'Cedar Hills':[22,22],'Riverside':[55,70],'Tech District':[62,30]};
// name, type, location, status, price (₹; monthly for rent), beds, baths, built-up sq ft, plot sq ft
const PROPERTIES=[
['The Ivory Residences',0,'Marina Heights','Sale',12500000,3,3,1850,0],['Saffron Court',0,'Tech District','Rent',42000,2,2,1200,0],['Bluewater Loft',0,'Riverside','Rent',35000,1,1,780,0],
['Banyan House',1,'Palm Grove','Sale',18500000,4,4,2900,3600],['Courtyard Home',1,'Cedar Hills','Rent',55000,3,3,2100,2400],['Laurel Cottage',1,'Riverside','Sale',9800000,2,2,1400,2000],
['Villa Aurelia',2,'Cedar Hills','Sale',47500000,5,6,6200,9000],['Villa Solstice',2,'Marina Heights','Sale',38000000,4,5,4800,7200],['Villa Jasmine',2,'Palm Grove','Rent',180000,4,4,4100,5500],
['Orchard Plot 14',3,'Palm Grove','Sale',4200000,0,0,0,2400],['Hillview Plot 7',3,'Cedar Hills','Sale',6800000,0,0,0,3200],
['Harbour Arcade',4,'Marina Heights','Sale',32000000,0,2,3500,4000],['Market Row Showroom',4,'Riverside','Rent',125000,0,1,1800,0],
['Meridian Offices',5,'Tech District','Rent',210000,0,4,4200,0],['Foundry Workspace',5,'Tech District','Sale',21000000,0,2,2200,0],
['Mango Ridge Farm',6,'Riverside','Sale',15500000,0,0,0,87120]
].map(([name,t,location,status,price,beds,baths,area,plot],i)=>({id:'EST-'+(101+i),name,type:TYPES[t],t,location,status,price,beds,baths,area,plot,order:i,agent:i%4,listing:i%7==6?'Under offer (demo)':'Available (demo)',
description:`${name} is a fictional ${TYPES[t].toLowerCase()} in ${location}, with good road access and everyday services close by.`,
amenities:t==3||t==6?['Road access','Water connection','Boundary fencing']:t>3?['Parking','Lift','Power backup','Security']:['Parking','Security','Garden','Power backup',...(t==2?['Private pool']:['Play area'])],
images:pics(t,i)}));
function art(t,i,v){const sky=['#c9d6df','#e8cfa6','#1d3150'][v],h=t==3||t==6?0:t>3?190:t==0?170:110,x=90+i%4*20;
let s=`<rect width="600" height="400" fill="${sky}"/><circle cx="${480-v*150}" cy="80" r="34" fill="#f6e7c1"/><path d="M0 300Q180 ${220+i*5} 360 290T600 270V400H0Z" fill="#60745c"/>`;
if(h){s+=`<path fill="#f4efe4" d="M${x} ${340-h}h320v${h}h-320z"/><path fill="#14243d" d="M${x-15} ${340-h}h350v-18h-350z"/>`;for(let c=0;c<5;c++)for(let y=360-h;y<300;y+=55)s+=`<path fill="${v==2?'#f2c76b':'#47617f'}" d="M${x+22+c*60} ${y}h36v34h-36z"/>`}
else for(let c=0;c<12;c++)s+=`<path stroke="#c5a467" stroke-width="6" d="M${c*55} 345v-30M${c*55} 325h55"/>`;
return 'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400">${s}<path fill="#d9cfbb" d="M0 345h600v55H0z"/></svg>`)}

// Unsplash sample photos; art() is the offline fallback
function photo(id,w=900){return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`}
function pics(t,i){
const inside=['1564078516393-cf04bd966897','1758565811272-e79917ca0adc','1778731660397-6a66493be391'];
const house=['1580587771525-78b9dba3b914','1591474200742-8e512e6f98f8','1783125127199-860da9744dcc'];
const villa=['1613977257363-707ba9348227','1706808849780-7a04fbac83ef','1781795414968-8ece31826420'];
const land=['1508175688576-0c076b47b5b5','1777058019301-a624f79e2b08','1560493676-04071c5f467b'];
const shop=['1531971589569-0d9370cbe1e5','1758193783649-13371d7fb8dd','1497366754035-f200968a6e72'];
const office=['1497366811353-6870744d04b2','1497366754035-f200968a6e72','1768836180167-6d4a25c421b2'];
const turn=(a,n)=>[0,1,2].map(k=>a[(n+k)%3]);
const ids=t==0?turn(inside,i):t==1?[house[(i-3)%3],inside[0],inside[2]]:t==2?[villa[(i-6)%3],inside[1],inside[2]]:t==3?turn(land,i-9):t==4?turn(shop,i-11):t==5?turn(office,i-13):turn(land,2);
return ids.map(x=>photo(x))}
document.addEventListener('error',e=>{const m=e.target;if(m.tagName=='IMG'&&m.src.includes('unsplash')){m.src=art(1,m.src.length%8,0)}},true);
