'use strict';
const middle = typeof middleLevels !== 'undefined';
const starsKey = middle ? 'yki-stars-b1-v1' : 'yki-stars-v1';
const media = middle ? '../audio/' : 'audio/';
const series = middle ? [[0,2], [3,1], [4,6,7,5]] : [[0,2], [7,1], [0,2,5,11]];
const topics=['Ihmissuhteet ja tunteet','Kulttuuri ja taide','Arjen sosiaaliset tilanteet','Perhe ja elämänvaiheet','Hyvinvointi ja elämäntavat','Kuluttaminen ja asuminen','Yhteiskunta ja arvot','Abstrakti ja luova ilmaisu','Asiointi ja palvelut'];
const focuses=['Idiomatic English','Register switching','Hedging and qualification','Diplomatic disagreement','Emotional nuance','Implicit meaning','Understatement','Irony and sarcasm','Colloquial expressions','Paraphrasing','Circumlocution','Narrative coherence','Spontaneous interaction','Persuasive writing','Self-correction','Expressing uncertainty'];
const $ = s=>document.querySelector(s);
const paths={
book:'M6 3H18V21L12 17L6 21Z',menu:'M3 6H21M3 12H21M3 18H21',close:'M5 5L19 19M19 5L5 19',
down:'M6 9L12 15L18 9',arrow:'M3 12H21M14 5L21 12L14 19',
dice:'M6 3H18Q21 3 21 6V18Q21 21 18 21H6Q3 21 3 18V6Q3 3 6 3ZM8 8h.4M16 8h.4M12 12h.4M8 16h.4M16 16h.4',
clock:'M21 12a9 9 0 1 1-18 0a9 9 0 1 1 18 0M12 6V12L16 14',
mic:'M9 5a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0ZM5 10v1a7 7 0 0 0 14 0v-1M12 18v4M9 22h6',
pen:'M4 15L16 3Q17 2 18 3L21 6Q22 7 21 8L9 20L3 21ZM14 5L19 10M4 15L9 20M14 21H22',
audio:'M3 16v-5a9 9 0 0 1 18 0v5M3 13q0-1 1-1h3v9H5q-2 0-2-2ZM21 13q0-1-1-1h-3v9h2q2 0 2-2Z',
read:'M12 6Q8 3 2 5V19Q8 17 12 20Q16 17 22 19V5Q16 3 12 6V20',reset:'M4 10A8.5 8.5 0 1 1 5 17M4 4V10H10',
tag:'M3 12V3H12L21 12L12 21ZM7.5 7.5h.4',chat:'M4 5H20V16H10L5 20V16H4Z'
};
const svg=name=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(n=>n.innerHTML=svg(n.dataset.icon));
const icon=name=>'<span data-icon="'+name+'">'+svg(name)+'</span>';
const meta=t=>'<div class="meta">'+icon(icons[t.type])+skills[t.type]+'</div>';
const modal=$('#modal');
let saved=new Set(), favOnly=false, filter=-1, limit=6, toastId, last=-1, timer, queue=[],step=0;
try{saved=new Set(JSON.parse(localStorage.getItem(starsKey)||'[]').filter(i=>!!tasks[i]))}catch{}
function notice(s){
 $('#toast').textContent=s;clearTimeout(toastId);toastId=setTimeout(()=>$('#toast').textContent='',2500);
}
function showMenu(open){
 $('#links').classList.toggle('show',open);$('#menu').setAttribute('aria-expanded',open);
}
$('#menu').onclick=()=>showMenu(!$('#links').classList.contains('show'));
$('#links').onclick=()=>showMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')showMenu(false)});
function choices(node,all,cb){
 node.innerHTML=skills.map((s,i)=>'<button data-idx="'+i+'">'+icon(icons[i])+s+'</button>').join('');
 if(all)node.insertAdjacentHTML('afterbegin','<button data-idx="-1">Kaikki</button>');
 node.onclick=e=>{const btn=e.target.closest('button');if(btn)cb(+btn.dataset.idx)};
}
function selectTab(node,i){node.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.idx===i))}
function matches(){
 const dur=$('#duration').value,top=$('#topic')?$('#topic').value:'all',foc=$('#focus')?$('#focus').value:'all';
 return tasks.map((_,i)=>i).filter(i=>{
  const t=tasks[i];
  return (!favOnly||saved.has(i))&&(filter<0||filter===t.type)&&(dur==='all'||(dur==='5'?t.min<=5:dur==='10'?t.min>5&&t.min<=10:t.min>10))
   &&(top==='all'||t.topic===+top)&&(foc==='all'||(t.focus||[]).includes(+foc));
 });
}
function fillSelect(id,labels,key,first){
 const node=$(id);if(!node)return;
 const used=new Set(tasks.flatMap(t=>[].concat(t[key]??[])));
 node.innerHTML='<option value="all">'+first+'</option>'+labels.map((s,i)=>used.has(i)?'<option value="'+i+'">'+s+'</option>':'').join('');
}
fillSelect('#topic',topics,'topic','Kaikki aihepiirit');
fillSelect('#focus',focuses,'focus','Kaikki kielitaidot');
function render(){
 selectTab($('#filters'),filter);
 const ids=matches(),n=ids.length;
 $('#saved b').textContent=saved.size;$('#saved').classList.toggle('on',favOnly);
 $('#saved').setAttribute('aria-pressed',favOnly);
 $('.heading h2').textContent=favOnly?'Suosikit':'Harjoituspankki';
 $('#amount').textContent=n+(n===1?' tehtävä':' tehtävää');
 $('#grid').innerHTML=ids.slice(0,limit).map(i=>{
 const t=tasks[i];
 return '<article class="card s'+t.type+'">'+meta(t)+'<button class="save" aria-pressed="'+saved.has(i)+'" data-save="'+i+'" aria-label="Suosikki – '+t.title+'">'+svg('book')+'</button><h3><button class="open" data-open="'+i+'">'+t.title+'</button></h3><p>'+t.desc+'</p>'+(t.topic!=null?'<p class="topic">'+topics[t.topic]+'</p>':'')+'<div class="row foot">'+icon('clock')+t.min+' min'+icon('arrow')+'</div></article>'
 }).join('')||'<div class="empty"><p>'+(favOnly&&!saved.size?'Merkitse suosikkisi tehtävän kirjanmerkistä.':'Näillä rajauksilla ei löytynyt tehtäviä.')+'</p><button class="outline" id="clear">Näytä kaikki tehtävät</button></div>';
 $('#more').hidden=n<=limit;$('#more').innerHTML='Näytä lisää ('+Math.max(n-limit,0)+') '+icon('down');
}
choices($('#filters'),true,i=>{filter=i;limit=6;render()});
['#duration','#topic','#focus'].forEach(s=>{if($(s))$(s).onchange=()=>{limit=6;render()}});
function resetGrid(only){favOnly=only;filter=-1;limit=6;['#duration','#topic','#focus'].forEach(s=>{if($(s))$(s).value='all'});render()}
$('#saved').onclick=()=>{showMenu(false);resetGrid(!favOnly);$('#harjoitukset').scrollIntoView()};
$('#more').onclick=()=>{let idx=limit;limit=tasks.length;render();$('#grid').children[idx].querySelector('.open').focus({preventScroll:true})};
$('#grid').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='clear')return resetGrid(false);
 if(b.hasAttribute('data-open'))return launch([+b.dataset.open]);
 const id=+b.dataset.save;
 if(saved.has(id))saved.delete(id);else saved.add(id);
 let msg=saved.has(id)?'Lisätty suosikkeihin':'Poistettu suosikeista';
 try{localStorage.setItem(starsKey,JSON.stringify([...saved]))}catch{msg+=' tämän istunnon ajaksi'}
 render();notice(msg);document.querySelector('[data-save="'+id+'"]')?.focus({preventScroll:true});
};
render();
const closeButton='<button class="close" aria-label="Sulje">'+svg('close')+'</button>';
function stop(){
 clearInterval(timer);modal.querySelector('audio')?.pause();
}
function view(content,cls=''){
 stop();modal.className=cls;modal.innerHTML=content+closeButton;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;modal.querySelector('.close').onclick=()=>modal.close();
 $('#modalTitle').setAttribute('tabindex','-1');$('#modalTitle').focus({preventScroll:true});
}
modal.onclose=()=>{stop();modal.innerHTML=''};
function clock(min){
 let remain=min*60,end=0;
 const display=()=>{$('#digits').textContent=String(Math.floor(remain/60)).padStart(2,'0')+':'+String(remain%60).padStart(2,'0')};
 function pause(){clearInterval(timer);end=0;$('#toggle').textContent=remain?'Jatka':'Uudelleen'}
 $('#toggle').onclick=()=>{
 if(end)return pause();
 if(!remain)remain=min*60;
 $('#timeUp').textContent='';end=Date.now()+remain*1000;$('#toggle').textContent='Tauko';display();
 timer=setInterval(()=>{remain=Math.max(0,Math.ceil((end-Date.now())/1000));display();if(!remain){pause();$('#timeUp').textContent='Aika päättyi. Viimeistele vastaus ja tarkista se.'}},200)
 };
 $('#reset').onclick=()=>{pause();remain=min*60;$('#toggle').textContent='Käynnistä';$('#timeUp').textContent='';display()};display();
}
function launch(ids){queue=ids;step=0;showTask()}
function showTask(){
 const i=last=queue[step],t=tasks[i];
 const turns=t.turns||(t.turn?[t.turn]:[]),lvl=middle?['B1 · YKI 3','B2 · YKI 4']:['C1 · YKI 5','C2 · YKI 6'];
 const box=(title,body)=>'<details><summary>'+title+'</summary>'+body+'</details>';
 let html=meta(t)+'<h2 id="modalTitle">'+t.title+'</h2>';
 if(t.id||t.topic!=null)html+='<p class="tags">'+(t.id?'<b>'+t.id+'</b>':'')+(t.topic!=null?icon('tag')+topics[t.topic]:'')+(t.focus&&t.focus.length?icon('chat')+'<span lang="en">'+t.focus.map(f=>focuses[f]).join(', ')+'</span>':'')+'</p>';
 if(queue.length>1)html+='<b>Tehtävä '+(step+1)+' / '+queue.length+'</b>';
 if(t.id)html+='<p class="lead">'+t.desc+'</p>';
 html+='<div class="timer row">'+icon('clock')+'<b id="digits" role="timer"></b><button id="toggle">Käynnistä</button><button id="reset" aria-label="Nollaa aika">'+svg('reset')+'</button></div><div role="status" id="timeUp"></div><p lang="en" class="prompt">'+t.prompt+'</p>';
 if(turns.length)html+='<ol id="turns" class="turns" lang="en"></ol><button class="outline" id="reveal">Vastasin – näytä jatkokysymys</button><p class="small" id="turnNote">Jatkokysymykset pysyvät piilossa ensimmäisen suorituksen ajan. Vastaa ensin ääneen ilman taukoa.</p>';
 if(t.type===1)html+='<p>Harjoittele käsin paperille tai kirjoita alle. Teksti häviää tehtävästä poistuttaessa.</p><textarea lang="en" spellcheck="false" autocorrect="off" rows="6" placeholder="Write your answer here…" aria-label="Vastaus englanniksi"></textarea><div id="count">0 sanaa</div>';
 if(t.audio)html+='<audio controls preload="metadata" src="'+media+t.audio+'.mp3"></audio><p class="small">Synteettinen harjoitusääni (tekstistä puheeksi).'+(t.voices?' '+t.voices:'')+' <a href="'+media+t.audio+'.mp3" target="_blank" rel="noopener">Avaa äänite erikseen</a></p>';
 if(t.type===3)html+='<div class="passage" lang="en">'+t.script+'</div>';
 if(t.q){
 const mix=()=>[0,1,2].map(j=>[Math.random(),j]).sort((a,b)=>a[0]-b[0]).map(p=>p[1]);
 html+='<form id="quiz">'+t.q.map(([q,...rest],k)=>'<fieldset><legend lang="en">'+(k+1)+'. '+q+'</legend>'+mix().map(j=>'<label lang="en"><input required type="radio" name="q'+k+'" value="'+j+'">'+rest[j]+'</label>').join('')+'<div class="result"></div></fieldset>').join('')+'<button class="primary">Tarkista vastaukset</button><p id="score" role="status"></p></form>';
 html+='<div id="after" hidden>'+(t.audio?box('Kuunteluteksti','<p lang="en" class="passage">'+t.script+'</p>'):'')+(t.trap?box('Tyypillinen kompastuskivi','<p>'+t.trap+'</p>'):'')+(t.next?box('Vaativampi jatkoharjoitus','<p>'+t.next+'</p>'):'')+'</div>';
 }else{
 html+=box('Arvioi oma vastauksesi',t.check.map(s=>'<label class="check"><input type="checkbox">'+s+'</label>').join('')+'<p class="small">Valitse yksi kohta ja kokeile sitä uudestaan eri esimerkillä.</p>');
 html+=box(turns.length?'Esimerkki ensivastauksesta':'Mallivastaus','<p class="passage" lang="en">'+t.sample+'</p>'+(t.why?'<p><b>Miksi malli toimii.</b> '+t.why+'</p>':''));
 if(t.contrast)html+=box(lvl[0].slice(0,2)+' vai '+lvl[1].slice(0,2)+'?','<div class="levels"><article><h3>'+lvl[0]+'</h3><blockquote lang="en">'+t.contrast[0]+'</blockquote></article><article><h3>'+lvl[1]+'</h3><blockquote lang="en">'+t.contrast[1]+'</blockquote></article></div><p>'+t.contrast[2]+'</p>');
 if(t.trap)html+=box('Tyypillinen kompastuskivi','<p>'+t.trap+'</p>');
 if(t.next)html+=box('Vaativampi jatkoharjoitus','<p>'+t.next+'</p>');
 }
 html+='<div class="end"><button class="primary" id="next">'+(queue.length===1?'Takaisin tehtäviin':step+1<queue.length?'Seuraava tehtävä':'Päätä treeni')+icon('arrow')+'</button></div>';
 view(html,'s'+t.type);clock(t.min);
 if(turns.length){
 let shown=0;const btn=$('#reveal');
 btn.onclick=()=>{
 $('#turns').insertAdjacentHTML('beforeend','<li>'+turns[shown++]+'</li>');$('#turnNote').hidden=true;
 if(shown<turns.length)btn.textContent='Näytä seuraava jatkokysymys ('+(shown+1)+' / '+turns.length+')';else btn.hidden=true;
 $('#turns').lastElementChild.scrollIntoView({block:'nearest'});
 };
 }
 if(t.type===1)$('textarea').oninput=e=>{let n=e.target.value.match(/\S+/g)?.length||0;$('#count').textContent=n+(n===1?' sana':' sanaa')};
 if(t.q){
 const quiz=$('#quiz');
 quiz.onchange=()=>{quiz.querySelectorAll('.result,#score').forEach(el=>el.textContent='')};
 quiz.onsubmit=e=>{
 e.preventDefault();let hits=0;
 t.q.forEach((q,k)=>{
 const correct=+quiz.elements['q'+k].value===q[4];if(correct)hits++;
 const out=quiz.querySelectorAll('.result')[k];out.className='result '+(correct?'right':'miss');
 out.innerHTML='<b>'+(correct?'Oikein.':'Oikea vastaus on “<span lang="en">'+q[q[4]+1]+'</span>”.')+'</b> '+q[5];
 });
 $('#score').textContent=hits+' / '+t.q.length+' oikein. Katso perustelut kysymysten alta.';
 $('#after').hidden=false;
 quiz.querySelector('.result').scrollIntoView({block:'center'});
 };
 }
 $('#next').onclick=()=>{if(++step<queue.length)showTask();else{modal.close();$('#harjoitukset').scrollIntoView();if(queue.length>1)notice('Treeni päättyi. Mitä kokeilet seuraavalla kerralla?')}};
}
$('#start').onclick=()=>{
 view('<div class="kicker">Ohjattu treeni</div><h2 id="modalTitle">Paljonko aikaa sinulla on?</h2><p>Valitse valmis harjoitussarja. Jokaisessa tehtävässä on oma ajastin.</p>'+['10 min · Puhe ja kuuntelu','20 min · Lukeminen ja kirjoittaminen','45 min · Kaikki neljä osakoetta'].map((a,i)=>'<button class="preset" data-set="'+i+'">'+a+icon('arrow')+'</button>').join(''));
 modal.querySelectorAll('.preset').forEach(b=>b.onclick=()=>launch(series[+b.dataset.set]));
};
$('#random').onclick=()=>{
 let ids=matches();
 if(!ids.length)return notice(favOnly&&!saved.size?'Suosikeissa ei ole tehtäviä. Merkitse ensin tehtävä kirjanmerkillä.':'Näillä rajauksilla ei löytynyt arvottavaa tehtävää.');
 if(ids.length>1)ids=ids.filter(i=>i!==last);
 launch([ids[Math.floor(Math.random()*ids.length)]]);
};
const levels=[
['Sinua pyydetään perustelemaan, miksi ehdotus kannattaa hyväksyä vain kokeiluna.',
'Esität kantasi sujuvasti ja sidot siihen ehdon. Vastaat myös yllättävään kysymykseen.',
'I’d support a trial, provided we agree in advance on how to measure success.',
'Vaihdat näkökulmaa ja painotusta kesken keskustelun luontevasti. Rajaat tarkasti, mihin sitoudut.',
'I’m happy to give the idea a hearing. What I’m reluctant to do is let a trial become policy by default.'],
['Valitusviestiin ei ole saatu vastausta. Pyydä ratkaisua asiallisesti.',
'Kirjoitat jäsennellysti ja muotoilet vastaanottajalle sopivan, perustellun pyynnön.',
'As I have not yet received a reply, could you confirm by Friday how you intend to resolve this?',
'Säätelet painokkuutta tarkasti. Tunnustat viiveen mahdollisen syyn luopumatta omasta tavoitteestasi.',
'While I appreciate that a full review may take time, I would welcome a firm date for a decision by Friday.'],
['Kuuntelet haastattelua, jossa johtaja arvioi pilotoitua muutosta.',
'Seuraat vaativaa keskustelua ja tunnistat ehdollisen kannan. Puhuja hyväksyy jatkon vain tietyin ehdoin.',
'We’re willing to continue, as long as participation holds up.',
'Poimit nopeasti myös vähättelyn ja epäsuoran kritiikin. Tässä termiä ”vapaaehtoinen” kyseenalaistetaan.',
'Voluntary is perhaps a generous description of how the team came to be involved.'],
['Lue kaksi huomiota julkisen palvelun uudistuksesta.',
'Tunnistat monimutkaisen väitteen rajauksen. Odotusaika lyheni vain niillä, jotka saivat ajan.',
'The figures show shorter waits for those who secured an appointment, but say little about access.',
'Havaitset niukastakin tekstistä ironian ja kirjoittajan etäisyyden sanavalintaan. Jono on kadonnut tilastoista.',
'The queue has, admirably, been abolished. It is now called a waiting list.']
];
function compare(i){
 selectTab($('#levelTabs'),i);const a=(middle?middleLevels:levels)[i];
 $('#compare').innerHTML='<p class="context">'+a[0]+'</p>'+[0,1].map(n=>'<article><h3>YKI '+((middle?3:5)+n)+' · '+(middle?'B':'C')+(n+1)+'</h3><p>'+a[n*2+1]+'</p><blockquote lang="en">'+a[n*2+2]+'</blockquote></article>').join('');
}
choices($('#levelTabs'),false,compare);compare(0);
const risks=[
['Puhe katkeaa, kun sana puuttuu','Selitä ensin, mitä asia tekee tai mihin sitä käytetään. Jatka ajatusta heti sen jälkeen.','“It’s the part of the ticket price you can get back if you cancel.”','Selitä sana refund käyttämättä sanoja refund ja money. Palaa sitten alkuperäiseen pyyntöön.'],
['Vastaväite yllättää haastattelussa','Poimi vastapuolen huoli ja muuta yhtä kohtaa omassa ehdotuksessasi. Harjoittele myös noin kahden minuutin esityksiä ja lyhyitä tilannevastauksia. Ylimmällä tasolla on sekä studio-osuus että haastattelu.','“That’s a fair point about cost. If we limited the trial to Sundays, would that address your concern?”','Vaihda huolenaiheeksi saavutettavuus ja muotoile vastaus uudelleen.'],
['Sävy lipsahtaa syyttäväksi','Erota havainto ja tulkinta toisistaan. Kirjoita sitten pyyntö, johon lukija voi vastata yhdellä viestillä.','“You ignored my request.” → “I have yet to hear back. Could you confirm receipt?”','Tee samasta viestistä yksi versio ystävälle ja toinen viralliselle vastaanottajalle.'],
['Kuulutuksessa tuttu sana vie harhaan','Merkitse muistiin, ketä ohje koskee. Kuuntele erityisesti korjauksia ja rajauksia. Noudata tehtävän ohjetta kuuntelukerroista.','“All passengers except those travelling on a through ticket must change.”','Päätä ensin, kenen ei tarvitse vaihtaa. Muotoile poikkeus sitten omin sanoin.'],
['Lukutaitotehtävässä menet tekstiä pidemmälle','Etsi väitteelle tarkka tuki tekstistä. Sanojen “may”, “only” ja “most” poisjääminen voi muuttaa koko vastauksen.','“Most applicants were invited.” ≠ “All applicants were invited.”','Etsi väärästä vaihtoehdosta yksi sana, joka tekee väitteestä liian vahvan.'],
['Viimeinen kirjoitustehtävä jää kesken','Harjoittele kaikkia kolmea tekstiä käsin. Merkitse alussa jokaiselle lukija, tavoite ja viimeinen aloitusaika. Jätä loppuun aikaa tarkistamiseen.','“Who is reading this? What should they do next?”','Kokeile 55 minuutin harjoitusta. Jaa teksteille 10, 15 ja 25 minuuttia. Tarkista lopuksi viisi minuuttia.'],
['Koepäivän järjestelyt unohtuvat','Tarkista järjestäjän kutsu, saapumisaika ja hyväksytty henkilöllisyystodistus. Ajokortti ei kelpaa. Varaa ylimmän tason testiin noin kuusi tuntia. Englannin koe tehdään kynällä ja paperilla.','', 'Harjoittele myös ilman puhelinta, rannekelloa ja oikolukua. Tarkista ajantasaiset säännöt OPH:n ohjeista.']
];
$('#risks').innerHTML=(middle?middleRisks:risks).map(([title,text,sample,tip])=>'<details><summary>'+title+'</summary><p>'+text+'</p>'+(sample?'<p class="example" lang="en">'+sample+'</p>':'')+'<p><b>Kokeile tätä. </b>'+tip+'</p></details>').join('');
