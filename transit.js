window.TRANSIT_HTML = (function(){
const Y='#f2b705',G='#00923f',R='#d52b1e',O='#e0701b',B='#2b6cb0';
const st=(x,y,name,c,opt={})=>{const anchor=opt.a||'start',dx=opt.dx!=null?opt.dx:(anchor==='end'?-9:9),dy=opt.dy||4;
  return '<circle cx="'+x+'" cy="'+y+'" r="'+(opt.hub?6:4.5)+'" fill="#fff" stroke="'+c+'" stroke-width="'+(opt.hub?3:2.5)+'"/>'+
  '<text x="'+(x+dx)+'" y="'+(y+dy)+'" text-anchor="'+anchor+'" font-size="'+(opt.me?11.5:10)+'" font-weight="'+(opt.me?800:500)+'" fill="'+(opt.me?'var(--ink)':'var(--mute)')+'">'+name+'</text>'+
  (opt.sub?'<text x="'+(x+dx)+'" y="'+(y+dy+12)+'" text-anchor="'+anchor+'" font-size="9" font-weight="600" fill="var(--acc)">'+opt.sub+'</text>':'')};
const svg='<svg viewBox="0 0 380 430" role="img" aria-label="Simplified map of the subway lines, streetcars, airport train and ferry you will use" style="font-family:Manrope,sans-serif">'+
'<rect width="380" height="430" fill="var(--card)"/>'+
'<rect x="0" y="352" width="380" height="78" fill="var(--lake)"/><text x="12" y="420" font-size="10" font-weight="700" fill="var(--acc)">Lake Ontario</text>'+
'<path d="M250 392 q40 -14 90 0 q-20 14 -90 0z" fill="var(--land)" stroke="var(--line)"/><text x="295" y="414" text-anchor="middle" font-size="9.5" fill="var(--mute)">Toronto Islands</text>'+
// line 2
'<path d="M24 92 H352" stroke="'+G+'" stroke-width="6" fill="none" stroke-linecap="round"/>'+
// line 1 U
'<path d="M120 18 V92 H160 V262 Q160 288 186 288 H230 Q256 288 256 262 V92 V18" stroke="'+Y+'" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>'+
'<text x="126" y="14" font-size="9" fill="var(--mute)">↑ to Vaughan Mills</text><text x="234" y="14" font-size="9" fill="var(--mute)">↑ Finch</text>'+
// 510 spadina
'<path d="M120 92 V312 H214 V288" stroke="'+R+'" stroke-width="3.5" fill="none" stroke-linejoin="round"/>'+
// 504 king to distillery
'<path d="M256 244 H330 V262" stroke="'+R+'" stroke-width="3.5" fill="none" stroke-dasharray="1 0" stroke-linejoin="round"/>'+
// UP express
'<path d="M208 288 V300 H40 V332" stroke="'+O+'" stroke-width="4" fill="none" stroke-linejoin="round"/>'+
'<text x="46" y="346" font-size="9.5" font-weight="700" fill="'+O+'">→ Pearson Airport (UP Express, 25 min)</text>'+
// ferry
'<path d="M222 326 Q250 362 272 386" stroke="'+B+'" stroke-width="2.5" fill="none" stroke-dasharray="5 4"/>'+
// stations line 1 west
st(120,40,'Dupont',Y,{a:'end',me:1,sub:'Casa Loma'})+
st(120,92,'Spadina',Y,{hub:1,a:'end',dy:-8})+
st(160,92,'St George',Y,{hub:1,dx:4,dy:-8})+
st(160,122,'Museum',Y,{me:1,sub:'ROM'})+
st(160,152,"Queen's Park",Y,{me:1,sub:'U of T'})+
st(160,182,'St Patrick',Y,{me:1,sub:'AGO'})+
st(160,212,'Osgoode',Y,{me:1,sub:'City Hall · Cavalcade'})+
'<circle cx="160" cy="242" r="4" fill="#fff" stroke="'+Y+'" stroke-width="2.5"/>'+
st(208,288,'Union',Y,{hub:1,a:'middle',dx:0,dy:-12,me:1})+
// east arm
st(256,244,'King',Y,{me:1,dx:9,dy:-6,sub:''})+
'<circle cx="256" cy="212" r="4" fill="#fff" stroke="'+Y+'" stroke-width="2.5"/>'+
st(256,182,'Dundas',Y,{me:1,sub:'Eaton Centre'})+
'<circle cx="256" cy="152" r="4" fill="#fff" stroke="'+Y+'" stroke-width="2.5"/>'+
'<circle cx="256" cy="122" r="4" fill="#fff" stroke="'+Y+'" stroke-width="2.5"/>'+
st(256,92,'Bloor-Yonge',Y,{hub:1,dx:6,dy:-8})+
// line 2 west/east
st(24,92,'Dundas West',G,{a:'start',dx:-4,dy:17})+
'<circle cx="76" cy="92" r="4.5" fill="#fff" stroke="'+G+'" stroke-width="2.5"/>'+
st(208,92,'Bay',G,{a:'middle',dx:0,dy:16})+
// 510 stops
st(120,160,'College St',R,{a:'end',me:1,sub:'Samesun · Cecil St'})+
st(120,196,'Dundas St',R,{a:'end',sub:'Chinatown · AGO'})+
st(120,230,'Queen St',R,{a:'end',sub:'Graffiti Alley'})+
st(120,312,'Queens Quay',R,{a:'end',dy:4})+
st(222,318,'Ferry dock',B,{dx:8,dy:10,me:1})+
st(330,262,'Distillery',R,{a:'middle',dx:0,dy:16,me:1})+
st(40,300,'Bloor (UP)',O,{dx:6,dy:-6})+
'</svg>';
const leg=[[Y,'Line 1 Yonge–University (subway)'],[G,'Line 2 Bloor–Danforth (subway)'],[R,'Streetcars: 510 Spadina, 504 King'],[O,'UP Express (airport train)'],[B,'Island ferry']].map(l=>'<span style="display:inline-flex;align-items:center;gap:6px;margin:4px 12px 0 0;font-size:12.5px"><i style="width:18px;height:5px;border-radius:3px;background:'+l[0]+'"></i>'+l[1]+'</span>').join('');
const rows=[
['Union','Line 1 · UP Express · GO · 510 streetcar','Airport train, CN Tower, aquarium, ferry, Niagara GO train','Sat 28, Mon 30, Thu 3, Sun 29, Sat 5'],
['College St (510 stop)','510 Spadina streetcar','Your hostel and Cecil St (2–5 min walk)','Every day downtown'],
["St Patrick",'Line 1','AGO (5 min walk)','Sat 28'],
["Osgoode / Queen",'Line 1','Nathan Phillips Square, Cavalcade of Lights','Sat 28'],
['Dundas','Line 1','Eaton Centre, Sankofa Square','Sat 28, Thu 3'],
["Queen's Park",'Line 1','Queen\'s Park, U of T campus','Mon 30'],
['Museum','Line 1','ROM, Yorkville','Mon 30'],
['Dupont','Line 1','Casa Loma, Baldwin Steps (8 min walk uphill)','Fri 4'],
['Vaughan Metropolitan Centre','Line 1 (end) + YRT bus 20','Vaughan Mills outlet','Fri 4 (optional)'],
['Queens Quay / Ferry Docks','510 or 509 streetcar from Union, or walk 10 min','Jack Layton Ferry Terminal → Ward\'s Island','Thu 3'],
['King','Line 1, then 504 King streetcar east','St. Lawrence Market (8 min walk), Distillery Loop','Sat 5'],
['Bloor (UP Express) / Dundas West','UP Express + Line 2','Shortcut from Kensington to the airport','Mon 30 (optional)']];
const table='<div style="overflow-x:auto"><table class="tt"><thead><tr><th>Station or stop</th><th>Line</th><th>For</th><th>When</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map((c,i)=>'<td'+(i===0?' style="font-weight:700"':'')+'>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
return '<div class="cover" style="min-height:120px"><div class="tx"><div class="date">Getting around</div><h2>Public transit</h2></div></div>'+
'<section class="box"><h3>Your transit map</h3><p class="note">Simplified: only the lines and stations you\'ll use. Bold stations are on your plan.</p><div class="tmap">'+svg+'</div><div>'+leg+'</div></section>'+
'<section class="box"><h3>How to pay</h3><ul class="tlist">'+
'<li><b>Tap your credit card</b> (or Apple Pay) on the reader every time you enter a station or board a streetcar or bus. Adult fare: <b>CA$3.30</b> (CA$3.35 in cash).</li>'+
'<li><b>2 hours of free transfers</b> when you tap the same card: subway, streetcar and bus all count. Cash gets no transfer.</li>'+
'<li>The same 2-hour transfer also covers the <b>YRT bus 20</b> to Vaughan Mills, if you tap the same card.</li>'+
'<li><b>UP Express</b> (airport ↔ Union): CA$9.25 tapping your card on the platform reader. Tap on before boarding and off when you arrive.</li>'+
'<li><b>GO train to Niagara</b>: buy the GO+WEGO combo online (weekend from CA$22). It includes the WEGO bus in Niagara.</li>'+
'<li><b>Island ferry</b>: ~CA$9.57 return, buy online or at the Jack Layton terminal.</li></ul></section>'+
'<section class="box"><h3>Hours to keep in mind</h3><ul class="tlist">'+
'<li>Subway runs about <b>6 am – 2 am</b> Monday to Saturday, and <b>8 am – 2 am on Sundays</b>.</li>'+
'<li><b>Sunday 29 (Niagara day):</b> at 7:30 am the streetcars and subway may not be running yet. Walk to Union (~35 min) or take an Uber (~10 min) to catch the 8:20 train.</li>'+
'<li>Late at night, Blue Night buses and the 310 Spadina streetcar keep running.</li>'+
'<li>The 510 Spadina comes every 4–6 minutes on weekends during the day.</li></ul></section>'+
'<section class="box"><h3>Key stations for your trip</h3>'+table+'</section>'+
'<section class="box"><h3>Official sites & apps</h3><div class="links">'+
'<a class="btn sm" href="https://www.ttc.ca/" target="_blank" rel="noopener">TTC (subway, streetcar, bus)</a>'+
'<a class="btn sm" href="https://www.ttc.ca/Fares-and-passes" target="_blank" rel="noopener">TTC fares</a>'+
'<a class="btn sm" href="https://www.upexpress.com/" target="_blank" rel="noopener">UP Express</a>'+
'<a class="btn sm" href="https://www.gotransit.com/" target="_blank" rel="noopener">GO Transit</a>'+
'<a class="btn sm" href="https://www.toronto.ca/ferry" target="_blank" rel="noopener">Island ferry</a>'+
'<a class="btn sm" href="https://www.niagaraparks.com/wego" target="_blank" rel="noopener">WEGO Niagara</a></div>'+
'<p class="note" style="margin-top:10px">For live arrivals, Google Maps works well in Toronto. GO Transit has no official app: check train times and buy tickets on gotransit.com in Safari.</p></section>';
})();
