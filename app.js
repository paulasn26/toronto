(()=>{
const $=s=>document.querySelector(s);
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TAGS={xmas:'Christmas',skate:'Skating',citypass:'CityPASS',food:'Food',shopping:'Shopping',work:'Work'};
const KEY='paula-toronto-plan',KEYUI='paula-toronto-ui';
let S=null,DEF=null,WX={days:{}},editing=false,filter='';
const status=m=>{const s=$('#status');s.textContent=m;s.classList.add('on');clearTimeout(status.t);status.t=setTimeout(()=>s.classList.remove('on'),2400)};
const uid=()=>'u'+Math.random().toString(36).slice(2,8);
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
function save(msg){S.saved=new Date().toISOString();const ok=ls.set(KEY,{base:DEF.version,plan:S});render();status(ok?(msg||'Saved on this phone ✓'):"Couldn't save on this device")}
let PREV=null;function snap(){PREV=JSON.stringify(S)}
function undo(){if(!PREV)return;S=JSON.parse(PREV);PREV=null;save('Undone')}
const day=id=>S.days.find(d=>d.id===id);
function find(id){for(const d of S.days){const i=d.items.findIndex(x=>x.id===id);if(i>-1)return{list:d.items,i}}const i=S.ideas.findIndex(x=>x.id===id);return i>-1?{list:S.ideas,i}:null}
const qOf=x=>x.q||(x.lat!=null?x.lat+','+x.lng:x.name);
function gmaps(items){return 'https://www.google.com/maps/dir/'+items.map(x=>encodeURIComponent(qOf(x))).join('/')}
function place(x){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(qOf(x))}
function km(a,b){const r=Math.PI/180,dl=(b.lat-a.lat)*r,dn=(b.lng-a.lng)*r;const h=Math.sin(dl/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dn/2)**2;return 12742*Math.asin(Math.sqrt(h))}
const WATER=[[-79.55,43.61],[-79.47,43.627],[-79.44,43.632],[-79.41,43.633],[-79.395,43.635],[-79.383,43.6365],[-79.375,43.6385],[-79.365,43.64],[-79.36,43.637],[-79.352,43.634],[-79.345,43.634],[-79.335,43.638],[-79.32,43.645],[-79.29,43.658],[-79.2,43.68],[-79.2,43.5],[-79.55,43.5]];
const ISLAND=[[-79.40,43.618],[-79.385,43.626],[-79.37,43.628],[-79.355,43.632],[-79.345,43.63],[-79.35,43.622],[-79.37,43.617],[-79.39,43.613]];
const STREETS=[
["Yonge St",[[-79.3754,43.6415],[-79.3773,43.6466],[-79.3793,43.6524],[-79.3802,43.6561],[-79.383,43.6615],[-79.3857,43.6709],[-79.389,43.676],[-79.396,43.705]],[-79.3835,43.666]],
["Spadina Ave",[[-79.3925,43.6385],[-79.3943,43.644],[-79.3963,43.6487],[-79.398,43.6529],[-79.4002,43.6577],[-79.4038,43.667],[-79.4067,43.6747]],[-79.3998,43.6558]],
["University Ave",[[-79.385,43.6455],[-79.3868,43.6503],[-79.3905,43.6593],[-79.394,43.6685],[-79.397,43.675]],[-79.3874,43.652]],
["Bathurst St",[[-79.399,43.637],[-79.402,43.643],[-79.4065,43.6474],[-79.4076,43.656],[-79.411,43.6653],[-79.4145,43.673]],[-79.407,43.651]],
["Bloor St",[[-79.44,43.659],[-79.411,43.6653],[-79.4038,43.667],[-79.394,43.6685],[-79.3857,43.6709],[-79.3765,43.6722],[-79.36,43.676]],[-79.398,43.6677]],
["College St",[[-79.44,43.653],[-79.421,43.6545],[-79.4076,43.656],[-79.4002,43.6577],[-79.3905,43.6593],[-79.383,43.6615],[-79.3765,43.663]],[-79.414,43.6552]],
["Dundas St",[[-79.44,43.6495],[-79.421,43.6503],[-79.407,43.6522],[-79.398,43.6529],[-79.3887,43.6547],[-79.3802,43.6561],[-79.373,43.6576],[-79.36,43.6603]],[-79.39,43.6545]],
["Queen St",[[-79.44,43.6405],[-79.4196,43.6448],[-79.4065,43.6474],[-79.3963,43.6487],[-79.3868,43.6503],[-79.3793,43.6524],[-79.372,43.654],[-79.3626,43.6557],[-79.35,43.658]],[-79.412,43.6461]],
["King St",[[-79.42,43.6405],[-79.403,43.644],[-79.395,43.6455],[-79.3846,43.6474],[-79.3778,43.649],[-79.3712,43.6505],[-79.361,43.653],[-79.352,43.656]],[-79.3905,43.6465]],
["Front St",[[-79.402,43.641],[-79.3943,43.644],[-79.385,43.6455],[-79.3773,43.6466],[-79.3705,43.649],[-79.362,43.6513],[-79.358,43.651]],[-79.381,43.6458]],
["Queens Quay",[[-79.403,43.636],[-79.392,43.6385],[-79.383,43.6395],[-79.3754,43.6415],[-79.365,43.6435]],[-79.388,43.6388]],
["Jarvis St",[[-79.3705,43.649],[-79.372,43.654],[-79.3765,43.663],[-79.378,43.669]],[-79.374,43.659]],
["Parliament St",[[-79.362,43.6513],[-79.3626,43.6557],[-79.368,43.668]],[-79.3645,43.661]],
["Avenue Rd",[[-79.394,43.6685],[-79.397,43.675],[-79.401,43.69]],[-79.3955,43.6715]],
["Dupont St",[[-79.43,43.669],[-79.4145,43.673],[-79.4067,43.6747],[-79.397,43.675],[-79.389,43.676]],[-79.42,43.6715]],
["Cherry St",[[-79.357,43.6505],[-79.3555,43.645],[-79.354,43.638]],[-79.3555,43.6465]],
["Dixon Rd",[[-79.64,43.684],[-79.615,43.6885],[-79.59,43.6905],[-79.55,43.694]],[-79.565,43.6928]],
["Hwy 427",[[-79.565,43.62],[-79.572,43.66],[-79.58,43.69],[-79.6,43.73]],[-79.574,43.672]],
["Hwy 401",[[-79.66,43.665],[-79.62,43.7],[-79.58,43.712],[-79.52,43.718]],[-79.6,43.708]],
["Hwy 27",[[-79.592,43.66],[-79.5917,43.6907],[-79.6,43.75]],[-79.5925,43.70]],
["Airport Rd",[[-79.617,43.68],[-79.615,43.70],[-79.62,43.72]],[-79.617,43.71]],
["Niagara Pkwy",[[-79.081,43.06],[-79.0785,43.072],[-79.0772,43.08],[-79.0735,43.088],[-79.0685,43.096],[-79.0655,43.103],[-79.062,43.11]],[-79.0745,43.0865]],
["Clifton Hill",[[-79.0735,43.0905],[-79.0775,43.0915]],null],
["Falls Ave / Victoria Ave",[[-79.0775,43.0915],[-79.0715,43.1],[-79.0675,43.108]],[-79.0705,43.1015]]];
const PARKS=[[-79.3925,43.6630,0.0022],[-79.3953,43.6625,0.0018],[-79.0775,43.0855,0.003],[-79.4155,43.6475,0.0022]];
const RIVER=[[-79.079,43.06],[-79.0755,43.07],[-79.0735,43.078],[-79.068,43.084],[-79.0645,43.092],[-79.0605,43.1],[-79.0565,43.11],[-79.052,43.125]];
function mapSVG(d){
  const pts=d.items.map((x,i)=>({x,n:i+1})).filter(o=>o.x.lat!=null&&!o.x.nomap);
  const W=400,H=250,P=26;
  if(!pts.length)return '<div class="map"><svg viewBox="0 0 400 120" role="img" aria-label="No map stops today"><rect width="400" height="120" fill="var(--land)"/><text x="200" y="66" text-anchor="middle" font-size="15" font-weight="700" fill="var(--mute)" font-family="Manrope,sans-serif">Nothing to map</text></svg></div>';
  let la=pts.map(o=>o.x.lat),ln=pts.map(o=>o.x.lng);
  let mnA=Math.min(...la),mxA=Math.max(...la),mnN=Math.min(...ln),mxN=Math.max(...ln);
  const pad=0.004;if(mxA-mnA<pad){mnA-=pad;mxA+=pad}if(mxN-mnN<pad){mnN-=pad;mxN+=pad}
  {const ma=(mxA-mnA)*.12,mn=(mxN-mnN)*.12;mnA-=ma;mxA+=ma;mnN-=mn;mxN+=mn}
  const k=Math.cos((mnA+mxA)/2*Math.PI/180);
  const dx=(mxN-mnN)*k,dy=mxA-mnA,sc=Math.min((W-2*P)/dx,(H-2*P)/dy);
  const ox=(W-dx*sc)/2,oy=(H-dy*sc)/2;
  const pr=(lng,lat)=>[ox+(lng-mnN)*k*sc,oy+(mxA-lat)*sc];
  const poly=a=>a.map(p=>pr(p[0],p[1]).map(v=>v.toFixed(1)).join(',')).join(' ');
  let bg='<rect width="'+W+'" height="'+H+'" fill="var(--land)"/>';
  if(d.region==='to'){bg+='<polygon points="'+poly(WATER)+'" fill="var(--lake)"/><polygon points="'+poly(ISLAND)+'" fill="var(--land)"/>';const lp=pr(-79.39,43.6);if(lp[1]<H-6&&lp[1]>0)bg+='<text x="'+Math.min(Math.max(lp[0],70),W-70).toFixed(0)+'" y="'+Math.min(lp[1],H-12).toFixed(0)+'" text-anchor="middle" font-size="12" font-weight="700" fill="var(--acc)" font-family="Manrope,sans-serif">Lake Ontario</text>'}
  else{bg+='<polyline points="'+poly(RIVER)+'" fill="none" stroke="var(--lake)" stroke-width="'+Math.max(8,0.003*sc).toFixed(0)+'" stroke-linecap="round"/>';const rp=pr(-79.064,43.1);bg+='<text x="'+(rp[0]+16).toFixed(0)+'" y="'+rp[1].toFixed(0)+'" font-size="12" font-weight="700" fill="var(--acc)" font-family="Manrope,sans-serif">Niagara River</text>'}
  {let st='',lb='';const mrg=8;STREETS.forEach(s=>{const major=/Hwy|Yonge|Bloor|Queen St|Spadina|Pkwy/.test(s[0]);st+='<polyline points="'+poly(s[1])+'" fill="none" stroke="var(--road)" stroke-width="'+(major?3.2:2)+'" stroke-linecap="round" stroke-linejoin="round"/>';if(s[2]){const [x,y]=pr(s[2][0],s[2][1]);if(x>mrg+20&&x<W-mrg-20&&y>mrg+6&&y<H-mrg)lb+='<text x="'+x.toFixed(0)+'" y="'+(y-4).toFixed(0)+'" text-anchor="middle" font-size="8.5" fill="var(--mute)" font-family="Manrope,sans-serif" paint-order="stroke" stroke="var(--land)" stroke-width="3">'+s[0]+'</text>'}});
   PARKS.forEach(q=>{const [x,y]=pr(q[0],q[1]);bg+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+Math.max(2,q[2]*sc*.8).toFixed(1)+'" fill="var(--park)"/>'});
   bg+=st+lb}
  const xy=pts.map(o=>pr(o.x.lng,o.x.lat));
  const route='<polyline points="'+xy.map(p=>p.map(v=>v.toFixed(1)).join(',')).join(' ')+'" fill="none" stroke="var(--navy)" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round" stroke-linejoin="round"/>';
  const seen={};let pins='';
  pts.forEach((o,j)=>{let [x,y]=xy[j];const key=Math.round(x/14)+'_'+Math.round(y/14);seen[key]=(seen[key]||0)+1;if(seen[key]>1)x+=(seen[key]-1)*17;
    pins+='<circle cx="'+x.toFixed(1)+'" cy="'+(y+2).toFixed(1)+'" r="12" fill="rgba(15,63,122,.18)"/><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="10" fill="'+(o.x.done?'var(--teal)':'var(--navy)')+'" stroke="#fff" stroke-width="2.5"/><text x="'+x.toFixed(1)+'" y="'+(y+4.5).toFixed(1)+'" text-anchor="middle" font-size="12.5" font-weight="800" fill="#fff" font-family="Manrope,sans-serif">'+o.n+'</text>'});
  return '<div class="map"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Map of the day with '+pts.length+' stops">'+bg+route+pins+'</svg></div>';
}
function dayOpts(sel){return S.days.map(d=>'<option value="'+esc(d.id)+'"'+(d.id===sel?' selected':'')+'>'+esc(d.tab)+'</option>').join('')}
const tags=t=>(t||[]).map(g=>'<span class="tag '+esc(g)+'">'+esc(TAGS[g]||g)+'</span>').join('');
function stars(n){n=+n||0;return n>0&&n<=5?'<div class="gab" aria-label="Gab rated it '+n+' out of 5"><span>'+'★'.repeat(n)+'<i>'+'★'.repeat(5-n)+'</i></span> Gab\'s rating</div>':''}
const safeImg=k=>/^[a-z0-9-]+$/.test(k||'')?'img/'+k+'.jpg':'';
function photo(x){const s=safeImg(x.img);if(!s)return '';return '<figure class="ph"><img src="'+s+'" alt="'+esc(x.name)+'" loading="lazy" decoding="async">'+(x.credit?'<figcaption>'+esc(x.credit)+'</figcaption>':'')+'</figure>'}
function more(x){if(!x.about&&!x.fact)return '';return '<details class="more"><summary>About this place</summary>'+(x.about?'<p>'+esc(x.about)+'</p>':'')+(x.fact?'<p class="fact"><b>Fun fact:</b> '+esc(x.fact)+'</p>':'')+'</details>'}
function todayISO(){try{return new Intl.DateTimeFormat('en-CA',{timeZone:'America/Toronto'}).format(new Date())}catch(e){return new Date().toISOString().slice(0,10)}}
function wxOf(d){return (WX.days&&WX.days[d.id])||''}
function renderDay(d){
  const mapped=d.items.filter(x=>x.lat!=null&&!x.nomap);let dist=0;for(let i=1;i<mapped.length;i++)dist+=km(mapped[i-1],mapped[i]);
  const done=d.items.filter(x=>x.done).length,tot=d.items.length;
  const cov=d.items.find(x=>safeImg(x.img));
  const list=d.items.map((x,i)=>{if(filter&&!(x.tags||[]).includes(filter))return '';const on=x.lat!=null&&!x.nomap;
    return '<li class="stop'+(x.done?' done':'')+'" data-id="'+esc(x.id)+'"><div class="num'+(on?'':' off')+'" title="'+(on?'On the map':'Not on the map')+'">'+(x.done?'✓':(i+1))+'</div><div class="card">'+photo(x)+'<div class="when">'+esc(x.t||'')+'</div><div class="nm">'+esc(x.name)+'</div>'+(x.note?'<p class="ds">'+esc(x.note)+'</p>':'')+(x.tags&&x.tags.length?'<div>'+tags(x.tags)+'</div>':'')+more(x)+
    '<div class="links"><a class="btn sm" href="'+esc(place(x))+'" target="_blank" rel="noopener">Open in Maps</a>'+(x.about||x.img?'<a class="btn sm" href="'+esc(place(x))+'" target="_blank" rel="noopener"><span style="color:var(--gold)">★</span> Google reviews</a>':'')+'<button class="btn sm" data-a="done">'+(x.done?'Undo done':'Done ✓')+'</button></div>'+
    '<div class="acts"><button class="btn sm" data-a="up" aria-label="Move up">↑</button><button class="btn sm" data-a="down" aria-label="Move down">↓</button><select data-a="move" aria-label="Move to another day"><option value="">Move to…</option>'+dayOpts('')+'</select><button class="btn sm" data-a="edit">Edit</button><button class="btn sm" data-a="del">Remove</button></div></div></li>'}).join('');
  const fl='<div class="filters" role="group" aria-label="Highlight">'+['','xmas','skate','citypass','food','shopping','work'].map(k=>'<button data-f="'+k+'" aria-pressed="'+(filter===k)+'">'+(k?TAGS[k]:'All')+'</button>').join('')+'</div>';
  const w=wxOf(d);
  return '<div class="cover">'+(cov?'<img src="'+safeImg(cov.img)+'" alt="">':'')+'<div class="tx"><div class="date">'+esc(d.date||d.tab)+(d.iso===todayISO()?' · Today':'')+'</div><h2>'+esc(d.title)+'</h2><div class="meta">'+(w?'<span>'+esc(w)+'</span>':'')+'<span>'+done+'/'+tot+' done</span></div><div class="bar"><i style="width:'+(tot?Math.round(done/tot*100):0)+'%"></i></div></div></div>'+
  '<div class="toolbar"><span class="note">'+(WX.updated?'Weather updated '+esc(WX.updated):'')+'</span><button class="edit-t" id="edit" aria-pressed="'+editing+'">'+(editing?'Done editing':'Edit plan')+'</button></div>'+
  (window.L&&mapped.length?'<div class="lmap" id="lmap" role="region" aria-label="Map of the day"></div><div class="maphint">Drag and pinch to explore. Tap a pin to see the stop.</div>':mapSVG(d))+'<div class="mapbar"><a class="btn pri" href="'+esc(gmaps(d.items))+'" target="_blank" rel="noopener">Open today\'s route in Google Maps</a><span class="note">'+mapped.length+' stops on the map · ~'+dist.toFixed(1)+' km as the crow flies</span></div>'+fl+
  '<ol class="stops'+(editing?' editing':'')+'">'+list+'</ol>'+
  (editing?'<section class="box"><h3>Add a stop to this day</h3><form class="add" id="addf"><input name="name" placeholder="Name (e.g. Tim Hortons)" required><input name="t" placeholder="Time (e.g. 3:00)"><input name="q" placeholder="Address or Maps search"><input name="ll" placeholder="Coordinates, optional (43.65, -79.38)" inputmode="decimal"><input name="note" placeholder="Note"><button class="btn pri" type="submit">Add stop</button></form><p class="note">Without coordinates the stop joins the Google Maps route but not the little map. Long-press a place in Google Maps to copy its coordinates.</p></section>':'')+
  (PREV?'<p style="margin-top:16px"><button class="btn" id="undo">Undo last change</button></p>':'');
}
function renderIdeas(){
  return '<div class="cover" style="min-height:120px"><div class="tx"><div class="date">Extras</div><h2>Ideas & tools</h2></div></div><p class="note">Anything you remove from a day lands here. Pick a day and tap Add.</p>'+
  '<section class="box"><h3>Idea bank</h3>'+S.ideas.map(x=>'<div class="idea" data-id="'+esc(x.id)+'"><div style="flex:1 1 220px">'+photo(x)+'<div class="nm">'+esc(x.name)+'</div>'+'<div class="ds">'+esc(x.note||'')+'</div>'+tags(x.tags)+more(x)+'</div><div class="acts"><a class="btn sm" href="'+esc(place(x))+'" target="_blank" rel="noopener">Open in Maps</a><select class="sel" aria-label="Day">'+dayOpts(S.days[0].id)+'</select><button class="btn sm" data-a="adopt">Add</button><button class="btn sm" data-a="forget" aria-label="Delete">✕</button></div></div>').join('')+'</section>'+
  '<section class="box todo"><h3>Before you go</h3>'+S.todo.map((t,i)=>'<label><input type="checkbox" data-t="'+i+'"'+(t.d?' checked':'')+'>'+esc(t.t)+'</label>').join('')+'</section>'+
  '<section class="box"><h3>Money: exchange & real prices</h3><p class="note" id="fxinfo">Getting today\'s exchange rates…</p>'+
  '<div class="calc"><label>1 CA$ = R$<input id="rCB" inputmode="decimal"></label><label>1 US$ = CA$<input id="rUC" inputmode="decimal"></label></div>'+
  '<h4 class="sub">Canadian dollar → real</h4><div class="calc"><label>CA$<input id="cad" inputmode="decimal" placeholder="50"></label><div><div class="note">In reais</div><div class="big" id="cadbrl">–</div></div></div>'+
  '<h4 class="sub">US dollar → Canadian dollar</h4><div class="calc"><label>US$<input id="usd" inputmode="decimal" placeholder="100"></label><div><div class="note">In Canadian dollars</div><div class="big" id="usdcad">–</div><div class="note" id="usdbrl"></div></div></div>'+
  '<h4 class="sub">Price tag → what you really pay</h4><p class="note">Ontario prices don\'t include the 13% tax, and restaurants expect a 15–20% tip.</p><div class="calc"><label>Price tag (CA$)<input id="cp" inputmode="decimal" placeholder="20"></label><label>Tip<select id="cg"><option value="0">None (shop)</option><option value="15">15%</option><option value="18" selected>18%</option><option value="20">20%</option></select></label><div><div class="note">You pay</div><div class="big" id="ct">–</div><div class="note" id="cb"></div></div></div></section>'+
  '<section class="box"><h3>Share or move your plan</h3><p class="note">Your changes are saved on this phone. To open them on another device, or show your boss, send your version as a link.</p><div class="links"><button class="btn pri" id="share">Send my version</button><button class="btn" id="copy">Copy as text</button><button class="btn" id="reset">Go back to the original plan</button></div><p class="note" id="savedat"></p></section>';
}
const FXK='paula-toronto-fx';let FX=ls.get(FXK)||{};
const num=v=>parseFloat(String(v||'').replace(',','.'));
const brl=v=>'R$ '+v.toFixed(2).replace('.',',');
function rates(){const a=num($('#rCB')&&$('#rCB').value),b=num($('#rUC')&&$('#rUC').value);return{cb:a>0?a:0,uc:b>0?b:0}}
function calc(){if(!$('#cp'))return;const r=rates();
  const c=num($('#cad').value);$('#cadbrl').textContent=c>0&&r.cb?brl(c*r.cb):'–';
  const u=num($('#usd').value);$('#usdcad').textContent=u>0&&r.uc?'CA$ '+(u*r.uc).toFixed(2):'–';$('#usdbrl').textContent=u>0&&r.uc&&r.cb?'≈ '+brl(u*r.uc*r.cb):'';
  const p=num($('#cp').value),g=+$('#cg').value;if(!(p>0)){$('#ct').textContent='–';$('#cb').textContent='';return}const tt=p*1.13*(1+g/100);$('#ct').textContent='CA$ '+tt.toFixed(2);$('#cb').textContent=r.cb?'≈ '+brl(tt*r.cb):'Add the CA$ → R$ rate to see it in reais'}
function fxShow(){const i=$('#fxinfo');if(!i)return;if(S.rate&&!$('#rCB').value)$('#rCB').value=S.rate;
  if(FX.cb&&!$('#rCB').dataset.user)$('#rCB').value=FX.cb.toFixed(3);if(FX.uc&&!$('#rUC').dataset.user)$('#rUC').value=FX.uc.toFixed(3);
  i.textContent=FX.at?('Market rate from '+FX.at+(FX.live?'':' (last saved, offline)')+'. Your card and exchange houses charge a bit more. You can type your own rate. Rates by exchangerate-api.com.'):'Couldn\'t get live rates. Type the rates yourself.';calc()}
async function fxLoad(){try{const r=await fetch('https://open.er-api.com/v6/latest/CAD',{cache:'no-store'});const j=await r.json();if(j.result!=='success'||!j.rates||!(j.rates.BRL>0)||!(j.rates.USD>0))throw 0;
  FX={cb:j.rates.BRL,uc:1/j.rates.USD,at:new Date((j.time_last_update_unix||Date.now()/1000)*1000).toLocaleDateString(undefined,{day:'numeric',month:'short'}),live:true};ls.set(FXK,Object.assign({},FX,{live:false}))}catch(e){FX=ls.get(FXK)||{}}fxShow()}
function asText(){return "Paula's Toronto\n\n"+S.days.map(d=>(d.date||d.tab)+' – '+d.title+'\n'+d.items.map((x,i)=>(i+1)+'. '+(x.t?x.t+' ':'')+x.name).join('\n')+'\nRoute: '+gmaps(d.items)).join('\n\n')}
function current(){const h=(location.hash||'').slice(1);if(h==='ideas')return 'ideas';if(h==='transit')return 'transit';const m=h.match(/^day-(\d+)$/);return m&&S.days[+m[1]-1]?S.days[+m[1]-1].id:(S.days.find(d=>d.iso===todayISO())||S.days[0]).id}
function countdown(){const t=todayISO(),a=S.days[0].iso,b=S.days[S.days.length-1].iso;if(t<a){const n=Math.round((new Date(a)-new Date(t))/864e5);return n===1?'Tomorrow!':n+' days to go'}if(t<=b)return 'Day '+(Math.round((new Date(t)-new Date(a))/864e5)+1)+' of the trip';return 'Trip done'}
let LM=null;
function initMap(d){
  if(LM){LM.remove();LM=null}
  const el=document.getElementById('lmap');if(!el||!window.L)return;
  const pts=d.items.map((x,i)=>({x,n:i+1})).filter(o=>o.x.lat!=null&&!o.x.nomap);if(!pts.length)return;
  LM=L.map(el,{zoomControl:true,attributionControl:true,tap:true});
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(LM);
  const ll=pts.map(o=>[o.x.lat,o.x.lng]);
  L.polyline(ll,{color:'#13294b',weight:3,opacity:.7,dashArray:'2 8',lineCap:'round'}).addTo(LM);
  const seen={};
  pts.forEach(o=>{const k=o.x.lat.toFixed(4)+','+o.x.lng.toFixed(4);seen[k]=(seen[k]||0)+1;const off=(seen[k]-1)*0.00025;
    const m=L.marker([o.x.lat,o.x.lng+off],{icon:L.divIcon({className:'',html:'<div class="pin'+(o.x.done?' done':'')+'">'+o.n+'</div>',iconSize:[26,26],iconAnchor:[13,13]})}).addTo(LM);
    const div=document.createElement('div');const b=document.createElement('b');b.textContent=o.n+'. '+o.x.name;div.appendChild(b);
    if(o.x.t){const s=document.createElement('div');s.textContent=o.x.t;s.style.color='#5d6677';s.style.fontWeight='500';div.appendChild(s)}
    const a=document.createElement('a');a.href='#';a.textContent='See in the list ↓';a.addEventListener('click',ev=>{ev.preventDefault();const li=document.querySelector('.stop[data-id="'+CSS.escape(o.x.id)+'"]');if(li)li.scrollIntoView({behavior:'smooth',block:'center'})});div.appendChild(a);
    m.bindPopup(div)});
  const fit=()=>{if(!LM)return;LM.invalidateSize();LM.fitBounds(L.latLngBounds(ll).pad(0.12),{maxZoom:16})};fit();setTimeout(fit,250);setTimeout(fit,800);
}
function render(){
  const cur=current(),t=todayISO();
  $('#count').textContent=countdown();
  $('#tabs').innerHTML=S.days.map((d,i)=>'<a href="#day-'+(i+1)+'"'+(cur===d.id?' aria-current="page"':'')+(d.iso===t?' class="today"':'')+'>'+esc(d.tab)+'<small>'+(d.iso===t?'Today':d.items.length+' stops')+'</small></a>').join('')+'<a href="#transit"'+(cur==='transit'?' aria-current="page"':'')+'>Transit<small>metro & tram</small></a>'+'<a href="#ideas"'+(cur==='ideas'?' aria-current="page"':'')+'>Ideas<small>& tools</small></a>';
  $('#view').innerHTML=cur==='ideas'?renderIdeas():cur==='transit'?(window.TRANSIT_HTML||''):renderDay(day(cur));
  if(cur!=='ideas'&&cur!=='transit')initMap(day(cur));else if(LM){LM.remove();LM=null}
  const tb=$('#tabs [aria-current]');if(tb)tb.scrollIntoView({inline:'center',block:'nearest'});
  if(cur==='ideas'){['#cp','#cg','#cad','#usd'].forEach(s=>$(s).addEventListener('input',calc));['#rCB','#rUC'].forEach(s=>$(s).addEventListener('input',e=>{e.target.dataset.user='1';calc()}));$('#rCB').addEventListener('change',()=>{S.rate=$('#rCB').value;ls.set(KEY,{base:DEF.version,plan:S})});fxShow();fxLoad();if(S.saved)$('#savedat').textContent='Last change saved '+new Date(S.saved).toLocaleString()}
}
async function packPlan(){const raw=new TextEncoder().encode(JSON.stringify({b:DEF.version,p:S}));let bytes=raw,z='r';if(window.CompressionStream){const cs=new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'));bytes=new Uint8Array(await new Response(cs).arrayBuffer());z='z'}let s='';bytes.forEach(b=>s+=String.fromCharCode(b));return z+btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
async function unpackPlan(code){const z=code[0];let b=code.slice(1).replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';const bin=atob(b),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);let out=u;if(z==='z'){const ds=new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'));out=new Uint8Array(await new Response(ds).arrayBuffer())}const o=JSON.parse(new TextDecoder().decode(out));if(!o||!o.p||!Array.isArray(o.p.days))throw 0;return o.p}
function banner(html){$('#banner').innerHTML=html?'<div class="ban">'+html+'</div>':''}
document.addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.f!==undefined){filter=b.dataset.f;render();return}
  if(b.id==='edit'){editing=!editing;render();return}
  if(b.id==='undo'){undo();return}
  if(b.id==='copy'){navigator.clipboard.writeText(asText()).then(()=>status('Plan copied'),()=>status("Couldn't copy here"));return}
  if(b.id==='share'){const url=location.origin+location.pathname+'#p='+await packPlan();if(navigator.share){try{await navigator.share({title:"Paula's Toronto",url});return}catch(err){if(err&&err.name==='AbortError')return}}navigator.clipboard.writeText(url).then(()=>status('Link copied'),()=>status("Couldn't copy here"));return}
  if(b.id==='reset'){if(b.dataset.sure){S=JSON.parse(JSON.stringify(DEF));delete S.version;localStorage.removeItem(KEY);render();status('Back to the original plan')}else{b.dataset.sure='1';b.textContent='Tap again to confirm'}return}
  if(b.id==='ban-new'){S=JSON.parse(JSON.stringify(DEF));delete S.version;save('Loaded the new plan');banner('');return}
  if(b.id==='ban-ok'){banner('');return}
  if(b.id==='ban-old'){S=window.__old;ls.set(KEY,{base:DEF.version,plan:S});banner('');render();return}
  if(b.id==='ban-keep'){ls.set(KEY,{base:DEF.version,plan:S});banner('');return}
  if(b.id==='ban-use'){S=window.__shared;save('Shared version saved on this phone');banner('');history.replaceState(null,'',location.pathname);return}
  if(b.id==='ban-ignore'){banner('');history.replaceState(null,'',location.pathname);render();return}
  const li=b.closest('[data-id]');if(!li)return;const r=find(li.dataset.id);if(!r)return;const a=b.dataset.a;
  if(a==='done'){snap();r.list[r.i].done=!r.list[r.i].done;save()}
  else if(a==='up'&&r.i>0){snap();[r.list[r.i-1],r.list[r.i]]=[r.list[r.i],r.list[r.i-1]];save()}
  else if(a==='down'&&r.i<r.list.length-1){snap();[r.list[r.i+1],r.list[r.i]]=[r.list[r.i],r.list[r.i+1]];save()}
  else if(a==='del'){snap();const [x]=r.list.splice(r.i,1);delete x.done;S.ideas.unshift(x);save('Moved to Ideas')}
  else if(a==='edit'){const x=r.list[r.i];const f=document.createElement('form');f.className='add';f.style.marginTop='10px';f.innerHTML='<input name="t" placeholder="Time"><input name="name" placeholder="Name" required><input name="note" placeholder="Note"><button class="btn pri" type="submit">Save</button>';f.t.value=x.t||'';f.name.value=x.name;f.note.value=x.note||'';f.addEventListener('submit',ev=>{ev.preventDefault();snap();x.t=f.t.value.trim();x.name=f.name.value.trim()||x.name;x.note=f.note.value.trim();save()});li.querySelector('.card').appendChild(f);b.disabled=true}
  else if(a==='adopt'){const sel=li.querySelector('select');snap();const [x]=S.ideas.splice(r.i,1);day(sel.value).items.push(x);save('Added to '+day(sel.value).tab)}
  else if(a==='forget'){snap();S.ideas.splice(r.i,1);save()}
});
document.addEventListener('change',e=>{
  const s=e.target;
  if(s.matches('select[data-a=move]')&&s.value){const li=s.closest('[data-id]');const r=find(li.dataset.id);snap();const [x]=r.list.splice(r.i,1);day(s.value).items.push(x);save('Moved to '+day(s.value).tab)}
  if(s.matches('input[data-t]')){snap();S.todo[+s.dataset.t].d=s.checked;save()}
});
document.addEventListener('submit',e=>{
  if(e.target.id!=='addf')return;e.preventDefault();const f=e.target;const x={id:uid(),t:f.t.value.trim(),name:f.name.value.trim(),q:f.q.value.trim()||f.name.value.trim()+' Toronto',note:f.note.value.trim(),tags:[]};
  const m=(f.ll.value||'').match(/(-?\d+(?:\.\d+)?)\s*[,; ]\s*(-?\d+(?:\.\d+)?)/);if(m){x.lat=+m[1];x.lng=+m[2]}else x.nomap=true;
  snap();day(current()).items.push(x);save('Stop added')
});
window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#p='))return;render();window.scrollTo(0,0)});
async function start(){
  const get=async u=>{const r=await fetch(u+'?v='+Date.now(),{cache:'no-store'});if(!r.ok)throw 0;return r.json()};
  try{DEF=await get('plan.json')}catch(e){$('#view').innerHTML='<p class="note">Couldn\'t load the plan. Check your connection and reload.</p>';return}
  try{WX=await get('weather.json')}catch(e){}
  const saved=ls.get(KEY);
  if(saved&&saved.plan&&Array.isArray(saved.plan.days)){
    if(saved.base!==DEF.version){const old=saved.plan,done={},td={};old.days.forEach(d=>d.items.forEach(x=>{if(x.done)done[x.id]=1}));(old.todo||[]).forEach(t=>{if(t.d)td[t.t]=1});
      S=JSON.parse(JSON.stringify(DEF));delete S.version;S.days.forEach(d=>d.items.forEach(x=>{if(done[x.id])x.done=true}));(S.todo||[]).forEach(t=>{if(td[t.t])t.d=true});if(old.rate)S.rate=old.rate;
      window.__old=old;ls.set(KEY,{base:DEF.version,plan:S});banner('<span>Plan updated ✓ (your ticks were kept).</span><span class="links" style="margin:0"><button class="btn sm" id="ban-ok">OK</button><button class="btn sm" id="ban-old">Undo: keep my old version</button></span>')}
    else S=saved.plan}
  else{S=JSON.parse(JSON.stringify(DEF));delete S.version}
  if(location.hash.startsWith('#p=')){try{window.__shared=await unpackPlan(location.hash.slice(3));banner('<span>Someone shared their version of this plan with you.</span><span class="links" style="margin:0"><button class="btn sm" id="ban-ignore">Ignore</button><button class="btn sm pri" id="ban-use">Use this version</button></span>');history.replaceState(null,'','#')}catch(e){status("That shared link didn't work")}}
  render();
  if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
start();
})();
