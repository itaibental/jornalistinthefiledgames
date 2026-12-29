{
const KEY='photoEthics.v1';
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let S={name:'',g:'m',res:{},v:2};
let fast=false;
const H=window.claude&&window.claude.hot;
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function load(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
const g=s=>s.replace(/\{N\}/g,S.name).replace(/\{([^{}|]*)\|([^{}|]*)\}/g,(m,a,b)=>S.g==='f'?b:a);
const G=s=>esc(g(s));
const show=id=>{for(const s of document.querySelectorAll('.scr'))s.classList.toggle('on',s.id===id)};
const total=D.reduce((n,d)=>n+d.s.length,0);
const LV={2:['✅ זו הבחירה האתית הנכונה','good','⚖️ הכרעה מאוזנת: יש לה מחיר, אבל היא משרתת את הציבור בצורה הטובה ביותר'],1:['⚠️ הכרעה במחיר כבד','mid','זו לא הבחירה האתית הנכונה, אבל יש בה היגיון'],0:['⛔ חציית קו אדום','bad','זו לא הבחירה האתית הנכונה']};
const SV={P:'הציבור',S:'המערכת: העורך, הבעלים, השלטון או החוק',I:'האדם שהסיפור נוגע בו',M:'את עצמך: קריירה, קליקים ונוחות'};
const SVs={P:'הציבור',S:'המערכת',I:'האדם בסיפור',M:'את עצמך'};
function cnt(first){let b=0,h=0,r=0,p=0;for(const v of first){if(v===2)b++;else if(v===1)h++;else if(v===0)r++;p+=v||0}return{b,h,r,p}}
function stats(){let b=0,h=0,r=0,p=0,n=0,done=0;const sv={P:0,S:0,I:0,M:0};for(const d of D){const x=S.res[d.id];if(!x)continue;const c=cnt(x.first);b+=c.b;h+=c.h;r+=c.r;p+=c.p;n+=x.first.length;(x.serv||[]).forEach(k=>sv[k]!=null&&sv[k]++);if(x.done)done++}return{b,h,r,p,n,done,sv}}
const initial=n=>n.replace(/^(ה|ר\.\s*)/,'').trim().charAt(0)||'?';

/* login */
const nm=$('nm');
nm.addEventListener('input',()=>$('start').disabled=!nm.value.trim());
for(const b of document.querySelectorAll('.seg [data-g]'))b.addEventListener('click',()=>{S.g=b.dataset.g;for(const x of document.querySelectorAll('.seg [data-g]'))x.setAttribute('aria-pressed',x===b)});
$('lf').addEventListener('submit',e=>{e.preventDefault();const v=nm.value.trim();if(!v)return;S.name=v;save();renderList();show('list')});

/* list */
function renderList(){
 const st=stats();
 $('mename').textContent=S.name;$('meav').innerHTML=avatarSVG('me_'+S.g,'#00a884');
 $('mesc').innerHTML=`<span class="okc">⚖️ ${st.b} מאוזנות</span><span class="midc">⚠️ ${st.h} במחיר כבד</span><span class="badc">⛔ ${st.r} קווים אדומים</span><span>${st.done}/${D.length} תמונות</span>`;
 $('meprog').style.width=(st.done/D.length*100)+'%';
 $('rows').innerHTML=D.map((d,i)=>{
  const r=S.res[d.id];let pv,right;
  if(r&&r.done){const n=d.s.length,c=cnt(r.first),pc=Math.round(c.p/(2*n)*100);pv=c.b===n?`<span class="okc">⚖️ כל ההכרעות מאוזנות · קרבה לביצוע אתי ${pc}%</span>`:`<span class="${c.r?'badc':'midc'}">קרבה לביצוע אתי ${pc}%${c.r?' · ⛔ '+c.r+(c.r===1?' קו אדום':' קווים אדומים'):''} · אפשר לשחק שוב</span>`;right=''}
  else{pv=`<span>${G(d.s[0].m[0])}</span>`;right=`<span class="badge">${d.s[0].m.length}</span>`}
  return `<button class="row" data-id="${d.id}"><div class="av thumb"><img src="${PH[d.img]}" alt=""></div><div class="t"><div class="top"><span class="nm">${i+1}. ${esc(d.topic)}</span><span class="tm">${String(8+Math.floor(i/3)).padStart(2,'0')}:${String((i*7)%60).padStart(2,'0')}</span></div><span class="tag">${esc(d.name)} · ${d.s.length} החלטות${r&&r.done&&r.end?' · '+esc(endLabel(d,r.end)):''}</span><div class="pv">${pv}${right}</div></div></button>`}).join('');
 const nx=D.find(d=>!(S.res[d.id]&&S.res[d.id].done));
 $('nextBtn').textContent=nx?(st.done?'לשיחה הבאה':'לשיחה הראשונה'):'לסיכום ולדירוג';
 $('nextBtn').onclick=()=>nx?openChat(nx.id):renderSummary();
}
$('rows').addEventListener('click',e=>{const b=e.target.closest('.row');if(b)openChat(b.dataset.id)});
$('toSum').onclick=()=>renderSummary();

/* sound */
let AC=null;
function ac(){if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{AC=new C()}catch(e){return null}}if(AC.state==='suspended')try{AC.resume()}catch(e){}return AC}
addEventListener('pointerdown',()=>{if(S.snd!==false)ac()},true);
function tone(c,f,t,d,type,v){const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+0.05)}
function sfx(k){if(S.snd===false)return;const c=ac();if(!c)return;try{const t=c.currentTime+0.02;
 if(k===2)[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(c,f,t+i*0.09,0.28,'triangle',0.2));
 else if(k===1){tone(c,440,t,0.22,'triangle',0.16);tone(c,370,t+0.2,0.32,'triangle',0.16)}
 else{tone(c,233,t,0.28,'sawtooth',0.11);tone(c,175,t+0.25,0.45,'sawtooth',0.11)}}catch(e){}}
function setSndBtn(){const b=$('snd');b.setAttribute('aria-pressed',S.snd!==false);b.textContent=S.snd===false?'🔕':'🔔'}
$('snd').onclick=()=>{S.snd=S.snd===false;save();setSndBtn();if(S.snd)sfx(2)};
/* speech */
const SS=window.speechSynthesis,canTTS=!!(SS&&window.SpeechSynthesisUtterance);
let heVoice=null,voicesLoaded=false,warned=false;
function pickVoice(){if(!canTTS)return;let vs=[];try{vs=SS.getVoices()||[]}catch(e){}if(vs.length)voicesLoaded=true;heVoice=vs.find(v=>/^(he|iw)([-_]|$)/i.test(v.lang))||null}
if(canTTS){pickVoice();try{SS.addEventListener('voiceschanged',pickVoice)}catch(e){}}
function toast(t){const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),6000)}
const clean=t=>t.replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu,'').replace(/[\[\]]/g,'').replace(/\s+/g,' ').trim();
function speak(t,now){if(!canTTS){toast('הדפדפן הזה לא תומך בהקראה קולית. אפשר לנסות בכרום או בספארי.');return}
 pickVoice();if(voicesLoaded&&!heVoice&&!warned){warned=true;toast('לא מצאתי קול בעברית במכשיר הזה, ולכן ההקראה עלולה לא לעבוד. אפשר להוסיף קול עברי בהגדרות ההקראה של המכשיר.')}
 try{if(now)SS.cancel();const u=new SpeechSynthesisUtterance(clean(t));u.lang='he-IL';if(heVoice)u.voice=heVoice;u.rate=1;SS.speak(u)}catch(e){toast('ההקראה לא הצליחה במכשיר הזה.')}}
function stopSpeak(){if(canTTS)try{SS.cancel()}catch(e){}}
function setTTSBtn(){const b=$('tts');b.setAttribute('aria-pressed',!!S.tts);b.textContent=S.tts?'🔊':'🔇'}
$('tts').onclick=()=>{S.tts=!S.tts;save();setTTSBtn();if(S.tts){toast('ההקראה הקולית פועלת. כל הודעה חדשה תוקרא בקול.');speak('ההקראה הקולית פועלת',true)}else stopSpeak()};
/* chat engine */
let run=0,clock=0;
const sleep=ms=>new Promise(r=>setTimeout(r,fast?Math.min(ms,120):ms));
const wall=$('wall');
const tstr=()=>{const d=new Date(clock);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const scroll=()=>{wall.scrollTop=wall.scrollHeight};
function add(html){wall.insertAdjacentHTML('beforeend',html);scroll();return wall.lastElementChild}
const said=[];
function bubble(dir,text){clock+=60000*(1+Math.floor(Math.random()*2));const media=/^\[|^🎙️|^📎|^📧/.test(text);const k=said.push(g(text))-1;
 add(`<div class="msg ${dir}${media?' media':''}">${G(text)}<span class="meta">${dir==='in'&&canTTS?`<button class="spk" data-say="${k}" aria-label="הקראת ההודעה">🔈</button>`:''}${tstr()}${dir==='out'?'<span class="tk">✓✓</span>':''}</span></div>`);
 if(dir==='in'&&S.tts)speak(g(text))}
function photoBubble(d){clock+=60000;add(`<div class="msg in photo"><button class="pimg" data-zoom="${d.img}" aria-label="הגדלת התמונה"><img src="${PH[d.img]}" alt="${esc(d.alt)}"></button><span class="cap">📷 ${esc(d.ptype)}</span><span class="meta">${tstr()}</span></div>`)}
async function typed(text,my){if(text==='[[PHOTO]]'){const t=add(`<div class="typing" aria-label="שולח תמונה"><i></i><i></i><i></i></div>`);$('cstat').textContent='שולח/ת תמונה...';await sleep(1200);t.remove();if(my!==run)return false;$('cstat').textContent='מחובר/ת';photoBubble(cur.d);await sleep(900);return my===run}const t=add(`<div class="typing" aria-label="מקליד"><i></i><i></i><i></i></div>`);$('cstat').textContent='מקליד/ה...';
 await sleep(Math.min(700+g(text).length*18,2300));t.remove();if(my!==run)return false;$('cstat').textContent='מחובר/ת';bubble('in',text);await sleep(350);return my===run}
let cur=null;
function openChat(id){
 const d=D.find(x=>x.id===id);run++;cur={d,stage:0,first:[],serv:[],wrong:new Set()};
 clock=Date.now()-3600000;
 $('cav').style.background='';$('cav').innerHTML=avatarSVG(d.av,d.col);$('cname').textContent=d.name;$('cstat').textContent=d.sub;
 wall.innerHTML=`<div class="day">היום</div><div class="topic">🔒 התמונה: ${esc(d.topic)}</div><div class="topic">📷 סוג הצילום: ${esc(d.ptype)}</div><div class="topic">⚖️ ${G('בכל הכרעה {שקול|שקלי}: כמה התמונה חשובה לציבור, מול הנזק שהיא עלולה לגרום')}</div>`;
 $('opts').hidden=true;$('inbar').hidden=false;setTTSBtn();setSndBtn();stopSpeak();said.length=0;show('chat');stage();
}
async function stage(){
 const my=run,c=cur,s=c.d.s[c.stage];c.wrong=new Set();
 for(const m of s.m){if(!await typed(m,my))return}
 await new Promise(r=>setTimeout(r,3000));if(my!==run)return;
 options();
}
function options(){
 const c=cur,s=c.d.s[c.stage];
 if(!c.order)c.order={};
 if(!c.order[c.stage]){const a=[0,1,2];for(let i=2;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}c.order[c.stage]=a}
 $('opts').innerHTML=`<div class="qrow"><div class="q">${G(`החלטה ${c.stage+1} מתוך ${c.d.s.length} · {בחר|בחרי} תשובה:`)}</div>${canTTS?'<button id="sayOpts">🔊 הקראת התשובות</button>':''}</div>`+c.order[c.stage].map((i,n)=>`<button class="opt" style="animation-delay:${fast?0:150+n*160}ms" data-i="${i}"${c.wrong.has(i)?' disabled':''}>${c.wrong.has(i)?'↩ ':''}${G(s.o[i][0])}</button>`).join('');
 const op=$('opts');op.classList.add('fade');op.hidden=false;$('inbar').hidden=true;op.scrollTop=0;void op.offsetHeight;requestAnimationFrame(()=>{op.classList.remove('fade');scroll()});
}
$('opts').addEventListener('click',async e=>{
 if(e.target.closest('#sayOpts')){const c=cur,s=c.d.s[c.stage];speak(c.order[c.stage].filter(i=>!c.wrong.has(i)).map((i,n)=>'תשובה '+(n+1)+'. '+g(s.o[i][0])).join(' '),true);return}
 const b=e.target.closest('.opt');stopSpeak();if(!b||b.disabled)return;
 const my=run,c=cur,i=+b.dataset.i,o=c.d.s[c.stage].o[i];
 for(const x of $('opts').querySelectorAll('.opt'))x.disabled=true;$('opts').classList.add('fade');await sleep(400);if(my!==run)return;
 $('opts').hidden=true;$('inbar').hidden=false;
 bubble('out',o[0]);await sleep(500);if(my!==run)return;
 if(!await typed(o[3],my))return;
 if(c.first[c.stage]===undefined){c.first[c.stage]=o[1];c.serv[c.stage]=o[6]}
 c.wrong.add(i);
 const nxt=c.stage<c.d.s.length-1?'להמשך השיחה':'לסיום השיחה',other=g('{נסה|נסי} דרך אחרת');
 if(o[1]===2)openFb(o,'',nxt,'next',null);
 else if(o[1]===1)openFb(o,g('אפשר להמשיך, או לחזור ולראות מה הייתה עולה הכרעה אחרת.'),nxt,'next',other);
 else openFb(o,g('זה קו אדום, ולכן צריך לבחור דרך אחרת כדי להמשיך.'),other,'retry',null);
});
let fbAct=null;
let fbText='';
function openFb(o,ask,label,act,alt){fbAct=act;const lv=LV[o[1]],ben=g(o[4]),cost=g(o[5]),srv=SV[o[6]],pro=g(o[2]);
 fbText=lv[0].replace(/^\S+\s/,'')+'. מבט מקצועי: '+pro+' '+lv[2].replace(/^\S+\s/,'')+'. מה הרווחת: '+ben+'. מה זה עלה: '+cost+'. שירתת בעיקר את '+srv+'.'+(ask?' '+ask:'');
 $('fbspk').hidden=!canTTS;if(S.tts)speak(fbText,true);$('fbm').className='modal on '+lv[1];
 $('fbh').textContent=lv[0];$('fbsub').textContent=lv[2];
 const ER={2:['שירתה את האתיקה','קרובה מאוד לביצוע אתי'],1:['שירתה את האתיקה חלקית','באמצע הדרך לביצוע אתי'],0:['לא שירתה את האתיקה','רחוקה מביצוע אתי']}[o[1]];
 $('fbmeter').innerHTML=`<b>הדירוג האתי של הבחירה</b><div class="mt">${[0,1,2].map(k=>`<i class="${k<=o[1]?'on':''}"></i>`).join('')}</div><span>${ER[0]}: ${ER[1]}</span>`;
 fbText=fbText.replace('. מה הרווחת','. הדירוג האתי: '+ER[0]+'. מה הרווחת');sfx(o[1]);
 $('fbcb').innerHTML=`<div class="ben"><b>✅ מה הרווחת</b>${esc(ben)}</div><div class="cost"><b>❌ מה זה עלה</b>${esc(cost)}</div><div class="srv"><b>👥 את מי שירתת בעיקר</b>${esc(srv)}</div>`;
 $('fbp').innerHTML='<b>🔎 מבט מקצועי: </b>'+esc(pro);$('fbp2').innerHTML=ask?'<b>'+esc(ask)+'</b>':'';$('fbp2').hidden=!ask;
 $('fbgo').textContent=label;$('fbalt').hidden=!alt;if(alt)$('fbalt').textContent=alt;$('fbx').focus()}
function closeFb(a){if(!fbAct)return;stopSpeak();a=a||fbAct;fbAct=null;$('fbm').className='modal';doAct(a)}
$('fbx').onclick=()=>closeFb();$('fbspk').onclick=()=>speak(fbText,true);$('fbgo').onclick=()=>closeFb();$('fbalt').onclick=()=>closeFb('retry');
$('fbm').addEventListener('click',e=>{if(e.target.id==='fbm')closeFb()});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(fbAct)closeFb();$('zm').classList.remove('on')}});
function doAct(a){const c=cur;
 if(a==='retry'){add(`<div class="sys">⏪ חוזרים רגע אחורה, ובוחרים דרך אחרת...</div>`);options();}
 else if(a==='next'){if(c.stage<c.d.s.length-1){c.stage++;stage()}else finish()}}
wall.addEventListener('click',async e=>{
 const sp=e.target.closest('[data-say]');if(sp){speak(said[+sp.dataset.say],true);return}
 const zm=e.target.closest('[data-zoom]');if(zm){openZoom(zm.dataset.zoom);return}
 const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,c=cur;
 if(a==='list'){renderList();show('list')}
 else if(a==='again'){openChat(c.d.id)}
 else if(a==='nextchat'){const nx=nextChat(c.d.id);nx?openChat(nx.id):renderSummary()}
 else if(a==='sum'){renderSummary()}
});
function nextChat(id){const i=D.findIndex(d=>d.id===id);for(let k=1;k<=D.length;k++){const d=D[(i+k)%D.length];if(!(S.res[d.id]&&S.res[d.id].done))return d}return null}
function endKey(first,n){const k=cnt(first);if(k.r>0)return'bad';if(k.b>=Math.ceil(n*0.6))return'good';return'mid'}
function endLabel(d,key){const e=d.e[key];if(e&&e.l)return e.l;return key==='good'?'📰 פרסום אחראי':key==='mid'?'⚠️ פשרה במחיר כבד':'📢 פרסום כמו ש'+d.ed+' '+(d.ed==='העורכת'?'רצתה':'רצה')}
async function finish(){
 const my=run,c=cur,d=c.d,n=d.s.length,key=endKey(c.first,n),E=d.e[key];
 if(!await typed(E.m,my))return;
 const k=cnt(c.first),pc=Math.round(k.p/(2*n)*100);
 const prev=S.res[d.id];S.res[d.id]={first:c.first.slice(),serv:c.serv.slice(),done:true,end:key,plays:(prev&&prev.plays||0)+1};save();
 const nx=nextChat(d.id),cls=key==='good'?'good':key==='bad'?'bad':'mid';
 sfx(key==='good'?2:key==='bad'?0:1);
 add(`<div class="fb ${cls} outcome"><div class="otag">ההכרעה על התמונה</div><h3>${esc(endLabel(d,key))}</h3><img class="othumb" src="${PH[d.img]}" alt=""><div class="cb"><div><b>✅ מה הרווחת</b>${G(E.g)}</div><div class="cost"><b>💥 מה גרמת</b>${G(E.c)}</div></div><p>קרבה לביצוע אתי ${pc}% · ⚖️ ${k.b} מאוזנות · ⚠️ ${k.h} במחיר כבד · ⛔ ${k.r} ${k.r===1?'קו אדום':'קווים אדומים'} (לפי הבחירה הראשונה)</p><p>${key==='good'?G('כל הכבוד {N}! שקלת היטב את העניין הציבורי מול הנזק.'):G('ההכרעה נקבעה לפי הבחירות הראשונות שלך. אפשר לשחק שוב ולראות איך מגיעים להכרעה אחרת.')}</p>
 <div class="btns">${key!=='good'?`<button class="btn" data-a="again">לשחק את השיחה שוב</button>`:''}<button class="btn${key!=='good'?' alt':''}" data-a="${nx?'nextchat':'sum'}">${nx?'לתמונה הבאה':'לדירוג שלי'}</button><button class="btn alt" data-a="list">לכל התמונות</button></div></div>`);
}
/* zoom */
function openZoom(id){const d=D.find(x=>x.img===id);$('zimg').src=PH[id];$('zimg').alt=d?d.alt:'';$('zcap').textContent=d?d.topic+' · '+d.ptype:'';$('zm').classList.add('on');$('zx').focus()}
$('zx').onclick=()=>$('zm').classList.remove('on');$('zm').addEventListener('click',e=>{if(e.target.id==='zm')$('zm').classList.remove('on')});
$('back').onclick=()=>{run++;stopSpeak();renderList();show('list')};
$('fast').onclick=()=>{fast=!fast;$('fast').style.background=fast?'#ffffff33':'';$('fast').setAttribute('aria-pressed',fast)};

/* summary */
function rank(p){if(p>=85)return g('{עיתונאי|עיתונאית} שהציבור יכול לסמוך {עליו|עליה}');if(p>=65)return'הכרעות טובות, עם כמה מחירים כבדים';if(p>=45)return'הרבה הכרעות היו על חשבון הציבור. כדאי לשחק שוב';return'כדאי לחזור לתקנון האתיקה ולשחק שוב'}
function renderSummary(){
 run++;const st=stats(),dec=st.n,p=dec?Math.round(st.p/(2*dec)*100):0;
 const fails=D.filter(d=>S.res[d.id]&&S.res[d.id].done&&S.res[d.id].first.some(v=>v<2)).sort((x,y)=>cnt(S.res[x.id].first).p/S.res[x.id].first.length-cnt(S.res[y.id].first).p/S.res[y.id].first.length);
 const left=D.length-st.done;
 const bars=['P','I','S','M'].map(k=>{const w=dec?Math.round(st.sv[k]/dec*100):0;return `<div class="sbar"><span>${esc(SVs[k])}</span><div><i style="width:${w}%" class="sv${k}"></i></div><b>${w}%</b></div>`}).join('');
 $('sbody').innerHTML=`<div class="hero"><div>${esc(S.name)}</div><div style="font-size:15px;opacity:.9">קרבה לביצוע אתי</div><div class="pct">${dec?p+'%':'–'}</div><div class="rank">${dec?esc(rank(p)):G('עוד לא שיחקת. {בחר|בחרי} שיחה ונתחיל!')}</div></div>
 <div class="nums"><div><b class="okc">${st.b}</b><span>⚖️ הכרעות מאוזנות</span></div><div><b class="midc">${st.h}</b><span>⚠️ במחיר כבד</span></div><div><b class="badc">${st.r}</b><span>⛔ קווים אדומים</span></div></div>
 ${dec?`<div class="box"><h3>את מי שירתת?</h3><p style="margin:0;font-size:14px;color:var(--muted)">לפי הבחירה הראשונה בכל הכרעה</p>${bars}</div>`:''}
 <div class="box"><h3>${fails.length?'שיחות שכדאי לשחק שוב':(st.done?'כל ההכרעות שלך היו מאוזנות 🎉':'שיחות עם מחיר כבד יופיעו כאן')}</h3>${fails.map(d=>{const k=cnt(S.res[d.id].first);return `<div class="fr"><div class="x"><b>${esc(d.topic)}</b><small>${esc(d.name)} · ${k.r?'⛔ '+k.r+' ':''}${k.h?'⚠️ '+k.h:''}</small></div><button class="btn" data-open="${d.id}">לשחק שוב</button></div>`}).join('')}</div>
 ${st.done?`<div class="box"><h3>ההכרעות שלך על התמונות</h3>${D.filter(d=>S.res[d.id]&&S.res[d.id].done).map(d=>`<div class="fr"><div class="x"><b>${esc(d.topic)}</b><small>${esc(endLabel(d,S.res[d.id].end||endKey(S.res[d.id].first,d.s.length)))}</small></div><button class="btn alt" data-open="${d.id}">שוב</button></div>`).join('')}</div>`:''}
 ${left?`<div class="box"><h3>${left===1?'נשארה עוד תמונה אחת':'נשארו עוד '+left+' תמונות'}</h3><button class="btn" data-a2="next">${G('{המשך|המשיכי} לשחק')}</button></div>`:''}
 <div class="box"><h3>איך מחושב הדירוג</h3><p style="margin:0;font-size:14px;color:var(--muted)">לכל תשובה יש תועלת ויש מחיר. הכרעה מאוזנת שווה 2 נקודות, הכרעה במחיר כבד שווה נקודה, וחציית קו אדום שווה 0. נספרת הבחירה הראשונה בכל הכרעה. אחרי קו אדום צריך לבחור דרך אחרת, ואחרי מחיר כבד אפשר להמשיך או לנסות דרך אחרת. סה"כ ${total} הכרעות.</p><div class="btns" style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn alt" data-a2="name">החלפת שם</button><button class="btn alt" data-a2="reset">איפוס ההתקדמות</button></div></div>`;
 show('summary');
}
$('sbody').addEventListener('click',e=>{
 const o=e.target.closest('[data-open]');if(o)return openChat(o.dataset.open);
 const b=e.target.closest('[data-a2]');if(!b)return;const a=b.dataset.a2;
 if(a==='next'){const nx=D.find(d=>!(S.res[d.id]&&S.res[d.id].done));nx&&openChat(nx.id)}
 else if(a==='name'){nm.value=S.name;$('start').disabled=false;for(const x of document.querySelectorAll('.seg [data-g]'))x.setAttribute('aria-pressed',x.dataset.g===S.g);show('login')}
 else if(a==='reset'){$('modal').classList.add('on')}
});
$('mNo').onclick=()=>$('modal').classList.remove('on');
$('mYes').onclick=()=>{S.res={};save();$('modal').classList.remove('on');renderSummary()};
$('sback').onclick=()=>{renderList();show('list')};

$('intro').textContent=`${D.length} תמונות, ${total} הכרעות. בסוף כל שיחה מתקבלת הכרעה: לפרסם או לא, ומה זה גרם. ההתקדמות נשמרת בדפדפן הזה.`;
/* boot */
function start(d){
 const s=(d&&d.name)?d:load();
 if(s&&s.name){S={name:s.name,g:s.g||'m',res:s.v===2?(s.res||{}):{},tts:!!s.tts,snd:s.snd!==false,v:2};for(const d of D){const r=S.res[d.id];if(r&&(!r.first||r.first.length!==d.s.length))delete S.res[d.id]}renderList();show('list')}
 if(H&&H.snapshot)H.snapshot(()=>S);
}
if(H&&H.ready)H.ready(start);else start(H&&H.data);
window.__S=()=>S;
}
