/* === Voyage Moldavie : fiches (popup), tracés piétons réels, horaires, RU complet ===
   À coller dans un 2e <script>…</script> juste AVANT </body> (après ton script principal). */
(()=>{
const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pick=a=>Array.isArray(a)?(LG==='ru'?a[1]:a[0]):a;

/* ---------- Traductions RU manquantes (onglet Berlin + UI des fiches) ---------- */
Object.assign(R,{'Retour aéroport BER':'Возврат в аэропорт BER','🕒 Horaires':'🕒 Часы работы','💶 Prix':'💶 Цена','📍 Adresse':'📍 Адрес','🗺️ Itinéraire':'🗺️ Маршрут','📍 Sur la carte':'📍 На карте','À confirmer sur place ou sur Google Maps':'Уточните на месте или в Google Maps','Gratuit':'Бесплатно','Wikipédia':'Википедия'});
RULES.push([/^Arrivée BER (.+)$/,'Прилёт в BER $1'],[/^Départ BER (.+)$/,'Вылет из BER $1'],[/\(ou ([\d:]+)\)/g,'(или $1)'],[/(\d)h(\d\d)/g,'$1 ч $2 мин'],[/ km\b/g,' км'],[/ min\b/g,' мин']);
const BRU=[
['Аэропорт BER (терминал 1)','🚆 Поезд S9: 23:59 · 00:39 · 01:19','Отправление с подземного вокзала Flughafen BER в сторону Шпандау с проездным 24ч ABC (12,90 €/чел.).','40 мин · S9 без пересадок','Проездной 24ч ABC'],
['S Ostbahnhof → East Side Gallery','🕒 Открыто 24/7 (на улице)','Выход напротив расписанной Берлинской стены. Идите по Mühlenstraße до моста Обербаумбрюкке.','18 мин пешком','1,4 км'],
['🥙 Кебаб: Bistro Bagdad (Кройцберг)','⚠️ Пн: 10:00 – 01:00 (чт до 04:00 · пт–сб до 06:00)','Сразу за мостом Обербаумбрюкке. В понедельник закрывается в 01:00 (иначе кебаб 24/7 на этапе 9).','22 мин пешком далее','1,8 км'],
['KitKatClub и Tresor','🕒 Пн: KitKat 22:00–07:00 · Tresor 23:00–08:00','Вдоль Köpenicker Straße мимо двух легендарных техно-клубов (№76 и №70).','20 мин пешком','1,7 км'],
['Берлинский собор и Бранденбургские ворота','🕒 Внешняя подсветка 24/7','Освещённый собор на Музейном острове, затем по Унтер-ден-Линден прямо к Бранденбургским воротам.','22 мин пешком','2,4 км'],
['🍺 Пивной бар: Zosch (Митте)','🕒 Открыто: 16:00 – 03:00 (вс до 02:00)','Культовый берлинский бар 90-х: настоящая местная атмосфера, недорогое разливное пиво до закрытия в 03:00.','10 мин пешком','0,8 км'],
['☕ Кафе / бар: Mein Haus am See','🕒 Ежедневно: 17:30 – 06:00','Ретро-бар на Розенталер-плац, открыт до 06:00 — тепло закончить ночь.','12 мин пешком','0,9 км'],
['🥙 Кебаб 24/7: Alibaba Bistro','🕒 Круглосуточно · 7 дней в неделю (00:00 – 24:00)','Кебаб всю ночь в 3 мин от Александерплац: горячая еда перед обратным поездом.','5 мин пешком','0,4 км'],
['S+U Александерплац → обратно в BER','🚆 Поезд S9: 06:53 · 07:13 · 07:33','S9 без пересадок до аэропорта BER (более 3,5 ч до рейса LOT в 11:25).','43 мин · S9 без пересадок','Прибытие в BER ~07:40']];
BERLIN_STEPS.forEach((s,i)=>{const r=BRU[i];R[s.t]=r[0];R[s.open]=r[1];R[s.d]=r[2];R[s.dur]=r[3];R[s.dist]=r[4]});

/* ---------- Données des fiches (h = horaires, p = prix, q = recherche Wikipédia [fr,ru]) ---------- */
const LIBRE=[['Parc public en accès libre','Общественный парк, свободный вход'],['Gratuit','Бесплатно']];
const FI={
mm:{q:['Mileștii Mici','Милешты Мичь'],u:'https://wine.md/en/tourism/milestii-mici',
 h:['Lun–Ven 9h00–17h00 · week-end sur demande (préavis 3 jours pour le samedi)','Пн–Пт 9:00–17:00 · в выходные по запросу (за 3 дня для субботы)'],
 p:['Visite 50 min : 350 MDL/pers. · Visite + dégustation : 1 300 MDL/pers. (1 400 MDL dès 16h et le week-end)','Экскурсия 50 мин: 350 MDL/чел. · с дегустацией: 1 300 MDL/чел. (1 400 MDL с 16:00 и в выходные)']},
cr:{q:['Cricova','Крикова']},
ov:{q:['Orheiul Vechi','Старый Орхей']},
bot:{q:['Jardin botanique de Chișinău','Ботанический сад Кишинёв']},
ras:{q:['Parc Râșcani','Парк Рышкань'],h:LIBRE[0],p:LIBRE[1]},
stef:{q:['Parc Ștefan cel Mare','Парк Штефана чел Маре'],h:LIBRE[0],p:LIBRE[1]},
mc:{q:['Marché central de Chișinău','Центральный рынок Кишинёва']},
kv:{q:['Kvint','Квинт']}};
const GK=['cr','mm','ov','bot','ras','stef','mc',null];
const BQ=[['Aéroport Berlin-Brandebourg','Аэропорт Берлин-Бранденбург'],['East Side Gallery','Ист-Сайд-Галерея'],0,['Tresor','Тресор (клуб)'],['Porte de Brandebourg','Бранденбургские ворота'],0,0,0,['Alexanderplatz','Александерплац']];
const BP=[['Pass 24h Berlin ABC : 12,90 €/pers. (25,80 € pour 2)','Проездной 24ч ABC: 12,90 €/чел. (25,80 € на 2)'],LIBRE[1],0,0,LIBRE[1],0,0,0,['Inclus dans le Pass 24h ABC','Входит в проездной 24ч ABC']];
const BID={'p-b1':0,'p-b2':1,'p-b7':2,'p-b3':3,'p-b4':4,'p-b8':5,'p-b5':6,'p-b9':7,'p-b6':8};

/* ---------- Wikipédia (photo + description dans la langue active), mis en cache ---------- */
let WK={};try{WK=JSON.parse(localStorage.getItem('moldavie_wk')||'{}')}catch(e){}
async function wk(q){const k=LG+'|'+q;if(WK[k])return WK[k];
 try{const u=`https://${LG}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q)}&gsrlimit=1&prop=pageimages|extracts&piprop=thumbnail&pithumbsize=640&exintro=1&explaintext=1&exsentences=3&format=json&origin=*`;
  const p=Object.values((await(await fetch(u)).json()).query.pages)[0],o={i:(p.thumbnail&&p.thumbnail.source)||'',x:p.extract||''};
  WK[k]=o;try{localStorage.setItem('moldavie_wk',JSON.stringify(WK))}catch(e){}return o}
 catch(e){return{i:'',x:''}}}

/* ---------- Popup fiche ---------- */
let seq=0;
const row=(l,v,fb)=>v?`<div class="row2" style="display:block"><div class="m"><b>${l}</b></div><div>${E(pick(v))}</div></div>`:(fb?`<div class="row2" style="display:block"><div class="m"><b>${l}</b></div><div class="m">À confirmer sur place ou sur Google Maps</div></div>`:'');
function show(o){const id=++seq,q=o.q?pick(o.q):null;
 $('#dtb').innerHTML=`<div id="fph" style="display:none;height:190px;border-radius:16px;margin-bottom:12px;background:var(--bg) center/cover no-repeat"></div>
 <h2>${E(o.cat||'')} ${E(o.t)}</h2>
 ${o.d?`<div class="m" style="margin:8px 0">${E(o.d)}</div>`:''}
 ${row('🕒 Horaires',o.h,1)}${row('💶 Prix',o.p)}${row('📍 Adresse',o.addr)}
 <div style="margin-top:10px">${o.addr?`<a class="tag" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.addr)}">🗺️ Itinéraire</a>`:''}${o.u?`<a class="tag" target="_blank" rel="noopener" href="${E(link(o.u))}">🔗 Site web</a>`:''}</div>
 <div class="m" id="fps" style="margin-top:10px;font-size:.8rem"></div>`;
 const b=$('#dtadd');if(o.btn){b.style.display='';b.textContent=o.btn[0];b.onclick=o.btn[1]}else b.style.display='none';
 tr($('#dt'));$('#dt').classList.add('open');document.body.style.overflow='hidden';
 if(q)wk(q).then(r=>{if(seq!==id)return;
  if(r.i){const p=$('#fph');p.style.backgroundImage=`url("${r.i}")`;p.style.display=''}
  if(r.x)$('#fps').textContent=r.x+' ('+tt('Wikipédia')+')'})}

function bfiche(i,a){const s=BERLIN_STEPS[i],r=BRU[i];
 show({t:pick([s.t,r[0]]),addr:s.a,h:[s.open,r[1]],p:BP[i]||null,d:pick([s.d,r[2]])+' · '+pick([s.dur,r[3]]),q:BQ[i]||null,
  btn:a?['Modifier',()=>{closeD();_o(a.id)}]:(tab==='berlin'?['📍 Sur la carte',()=>{closeD();if(BMAP)BMAP.flyTo(s.c,16,{duration:.7})}]:null)})}
function actFiche(a){const bi=BID[a.id];if(bi!==undefined)return bfiche(bi,a);
 const f=id=>FI[id]||{},fi=a.id==='p-m1'?f('mm'):a.id==='p-kv'?f('kv'):{};
 const hotel=a.id==='p-h1'||a.id==='p-h2';
 const pr=[a.price?eur(cost(a))+(a.pp?' ('+people()+' pers.)':''):'',fi.p?pick(fi.p):''].filter(Boolean).join(' · ');
 show({t:tt(a.title),cat:a.cat,addr:a.addr,u:fi.u||a.url,d:a.notes?tt(a.notes):'',q:fi.q||(hotel?null:[a.title,a.title]),
  h:hotel?['Arrivée 15h00–23h00 · départ avant 11h00','Заезд 15:00–23:00 · выезд до 11:00']:fi.h,p:pr||null,
  btn:['Modifier',()=>{closeD();_o(a.id)}]})}

/* ---------- Branchements ---------- */
const _o=openF;
openF=function(id,p){const a=id&&items.find(i=>i.id===id);if(a&&a.type==='act'&&!a.deleted)return actFiche(a);return _o(id,p)};
openG=function(i){const g=G[i],f=FI[GK[i]]||{};
 show({t:tt(g.t),cat:g.c,addr:g.a,d:tt(g.d),h:f.h,p:f.p,u:f.u,q:f.q,btn:['+ Ajouter à l’agenda',()=>{closeD();_o('',{title:g.t,cat:g.c,addr:g.a})}]})};
focusBStep=function(i){bfiche(i)};

/* ---------- Vrais tracés piétons (OSM) ---------- */
let OC={};try{OC=JSON.parse(localStorage.getItem('moldavie_osrm')||'{}')}catch(e){}
async function leg(i,m){const a=BERLIN_STEPS[i].c,b=BERLIN_STEPS[i+1].c;let g=OC[i];
 if(!g){try{const j=await(await fetch(`https://routing.openstreetmap.de/routed-foot/route/v1/foot/${a[1]},${a[0]};${b[1]},${b[0]}?overview=full&geometries=geojson`)).json();
   g=j.routes[0].geometry.coordinates.map(c=>[c[1],c[0]]);OC[i]=g;try{localStorage.setItem('moldavie_osrm',JSON.stringify(OC))}catch(e){}}catch(e){g=[a,b]}}
 if(BMAP===m)L.polyline(g,{color:'#ffc928',weight:5,opacity:.95}).addTo(m)}
const _ib=initBMap;
initBMap=function(){_ib();if(!BMAP)return;const m=BMAP;
 m.eachLayer(l=>{if(l instanceof L.Polyline&&l.options.color==='#ffc928')m.removeLayer(l)});
 BMK.forEach((k,i)=>{k.unbindPopup();k.on('click',()=>bfiche(i))});
 for(let i=1;i<8;i++)leg(i,m)};

render();
})();
