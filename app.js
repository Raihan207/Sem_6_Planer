const $=s=>document.querySelector(s), view=$('#view'), modal=$('dialog'), key='daymark6v1'
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
const now=()=>iso(new Date()), day=d=>new Date(d+'T12:00:00'), add=(d,n)=>{let x=day(d);x.setDate(x.getDate()+n);return iso(x)}
const fmt=(d,opt={day:'numeric',month:'short'})=>day(d).toLocaleDateString('en-GB',opt)
let state={e:[7,10],limit:4,topics:[],log:{},diary:{}},page=0,date=now(),chosen=1,timer
function tell(t){let el=$('#toast');el.hidden=false;el.textContent=t;clearTimeout(timer);timer=setTimeout(()=>el.hidden=true,3400)}
try{state=JSON.parse(localStorage.getItem(key))||state}catch{tell('Browser storage unavailable. Export before leaving.')}
function save(){try{localStorage.setItem(key,JSON.stringify(state));return true}catch{tell('Could not save. Export a backup now.');return false}}
const course=n=>courses.find(c=>c.num===n), topics=()=>state.topics.filter(t=>course(t.n)), hist=id=>state.log[id]||[], done=t=>hist(t.id).length>=4
const units=c=>c.units.map((u,i)=>({...u,id:'u'+c.num+'_'+i,n:c.num,name:u.short}))
const all=()=>[...courses.flatMap(units),...topics()]
function due(t){let h=hist(t.id);return h.length?[start,add(h.at(-1),[0,1,3,7][h.length]||0)].sort().pop():t.date||now()}
const label=t=>['Study','Review 1','Review 2','Review 3','Complete'][hist(t.id).length]
const start='2027-01-01', beforeStart=()=>now()<start
function removeTopic(id){
 const t=topics().find(item=>item.id===id)
 if(!t||!confirm('Remove "'+t.name+'" and its review history?'))return
 state.topics=state.topics.filter(item=>item.id!==id)
 delete state.log[id]
 if(modal.open)modal.close()
 const saved=save()
 render()
 if(saved)tell('Class topic removed')
}
function plan(){
 let a=all().filter(t=>t.date||hist(t.id).length), pending=a.filter(t=>!done(t)), slots=[],loads=Object.fromEntries(courses.map(c=>[c.num,units(c).reduce((sum,t)=>sum+hist(t.id).length,0)]))
 let tasks=pending.map(t=>({...t,when:due(t)}))
 for(let i=0;i<7;i++){
 let d=add(now(),i),used=a.filter(t=>hist(t.id).includes(d)),list=[],seen=new Set(used.map(t=>t.n))
 let ready=tasks.filter(t=>d>=start&&t.when<=d).sort((a,b)=>a.when.localeCompare(b.when)||Number(!!b.date)-Number(!!a.date)||hist(b.id).length-hist(a.id).length||loads[a.n]-loads[b.n]||a.n-b.n)
 while(ready.length&&list.length+used.length<state.limit){
 let index=ready.findIndex(t=>!seen.has(t.n))
 if(index<0){seen.clear();index=0}
 let t=ready.splice(index,1)[0];seen.add(t.n);loads[t.n]++;list.push(t);tasks.splice(tasks.indexOf(t),1)
 }
 slots.push({d,used,list})
 }
 return slots
}
function tick(id){

 let t=all().find(t=>t.id===id), h=hist(id)
 if(h.length===4||h.at(-1)===now())h.pop()
 else h.push(now())
 state.log[id]=h;const saved=save();render();if(saved)tell(done(t)?'Review cycle complete':h.length?'Next review • '+fmt(due(t)):'Marked pending')
}
const local=location.protocol==='file:', pdfLink=t=>local?'../'+t.path:t.id+'.pdf'
function toggleStudy(id){
 const h=hist(id)
 if(!h.length)return tick(id)
 if(h.length>1&&!confirm('Mark this as unstudied and reset its reviews?'))return
 delete state.log[id]
 const saved=save()
 render()
 if(saved)tell('Marked as pending')
}
function row(t,editable=true,record=false){
 const h=hist(t.id),todayDone=h.at(-1)===now(),checked=record?h.length>0:todayDone,c=course(t.n)
 const status=record?(done(t)?'Fully revised':checked?'Studied':'Pending'):checked?'Done today':label(t)
 const action=record?'toggleStudy':'tick'
 const review=record&&h.length&&!todayDone&&!done(t)?`<button class="link reviewBtn" onclick="tick('${t.id}')">✓ Log review ${h.length}</button>`:record&&todayDone&&h.length>1?`<button class="link" onclick="tick('${t.id}')">Undo review</button>`:''
 return `<div class="task ${checked?'finished':''}">${editable?`<button role="checkbox" aria-checked="${checked}" aria-label="${checked?'Undo':'Complete'} ${esc(t.name)}" class="tick ${checked?'done':''}" onclick="${action}('${t.id}')">${checked?'✓':''}</button>`:''}
 <div class="grow"><small>${c.name}${t.date?' · '+fmt(t.date):''}</small><div class="row spread"><h3>${esc(t.name)}</h3><span class="tag ${checked?'green':h.length?'review':''}">${status}</span></div>
 ${h.length?`<small class="history">✓ ${fmt(h[0])} studied · ${h.length-1}/3 reviews${done(t)?'':' · Next '+fmt(due(t))}</small>`:''}
 <div class="actions">${t.path?`<a target="_blank" href="${pdfLink(t)}">Read PDF ↗</a>`:`<button class="link" onclick="topic('${t.id}')">Edit</button><button type="button" class="link remove" onclick="removeTopic('${t.id}')">Remove</button>`}${review}</div></div></div>`
}
let filterMode=0
function classWork(){
 const items=topics().slice().reverse(),studied=items.filter(t=>hist(t.id).length),pct=items.length?Math.round(100*studied.length/items.length):0
 const visible=items.filter(t=>!filterMode||(filterMode===1?!hist(t.id).length:hist(t.id).length))
 return `<div class="card work"><div class="row spread"><h2>Class work</h2><b class="score">${studied.length} / ${items.length} studied</b></div>
 <div class="bar"><i style="width:${pct}%"></i></div>
 ${items.length?`<div class="filters">${['All','Pending','Studied'].map((f,i)=>`<button aria-pressed="${filterMode===i}" onclick="filterMode=${i};home()">${f} ${[items.length,items.length-studied.length,studied.length][i]}</button>`).join('')}</div>`:''}
 ${visible.map(t=>row(t,true,true)).join('')||`<div class="empty">${items.length?(filterMode===1?'All class work studied.':'Tick a topic to see it here.'):'<strong>What did you cover in class?</strong><p>Add a topic, then tick it when you’ve studied it.</p><button onclick="topic()">＋ Add your first topic</button>'}</div>`}</div>`
}
function journal(d,large=false){return `<div class="card stack"><div class="row spread"><h2>Daily diary</h2><small id="saved">${fmt(d)}</small></div><textarea aria-label="Diary" rows="${large?11:5}" placeholder="What did you learn? What still feels unclear? What's the first thing to try tomorrow?" oninput="state.diary['${d}']=this.value;$('#saved').textContent=save()?'Saved locally':'Unsaved'">${esc(state.diary[d]||'')}</textarea>${large?'':'<button class="link" onclick="go(3)">Browse past entries →</button>'}</div>`}
function home(){
 let slots=plan(),s=slots[0],a=courses.flatMap(units),count=a.filter(t=>hist(t.id).length).length,finished=a.filter(done).length
 view.innerHTML=`<div class="hero"><svg viewBox="0 0 500 200" preserveAspectRatio="none" aria-hidden="true"><circle cx="340" cy="83" r="51" fill="#fff3c6"/><path d="M0 200L137 108 195 140 293 70 352 123 440 55 500 107V200" fill="#b8b2f0"/><path d="M40 200L160 135 230 165 354 96 430 154 500 121V200" fill="#8e84d9"/><path d="M110 200Q172 142 267 172T500 125V200" fill="#6158af"/><path d="M210 200Q331 198 418 151L500 167V200" fill="#323768"/><path d="M204 56l12 6 13-9m19-17 9 5 10-8" stroke="#54518c" stroke-width="3" fill="none"/></svg><div><span class="label">SEMESTER 06 &nbsp; / &nbsp; TODAY</span><h2>${beforeStart()?'Track your class work':s.list.length?s.list.length+' session'+(s.list.length===1?'':'s')+' left today':"You're caught up"}</h2><p>${beforeStart()?s.used.length+(s.used.length===1?' session':' sessions')+' completed today':s.used.length+' done today · '+s.list.length*25+' min remaining'}</p><p class="space">${beforeStart()?'Automatic planning starts 1 January 2027.':'Your plan follows your lectures.'}</p></div></div>
 <div class="grid"><div>${classWork()}<div class="card"><div class="row spread"><h2>Today's plan</h2><button class="link" onclick="go(1)">Full week →</button></div><small>25 minutes per session · ${state.limit} planned per day</small>${s.list.map(t=>row(t)).join('')||'<p class="space">No work due. Only class topics and chapters you start appear here.</p>'}${s.used.length?'<h3 class="space">Completed today</h3>'+s.used.map(t=>row(t)).join(''):''}</div>
 </div>
 <div><div class="card"><div class="row spread"><h2>Chapter progress</h2><b>${Math.round(100*count/a.length)}%</b></div><div class="bar"><i style="width:${100*count/a.length}%"></i></div><small>${count} of ${a.length} chapters studied · ${finished} fully revised</small><button class="link space" onclick="go(4)">Change daily goal →</button></div>${journal(now())}</div></div>`
}
function week(){
 let slots=plan(),s=slots.find(x=>x.d===date)||slots[0]
 view.innerHTML=`<div class="card"><h2>Next seven days</h2><div class="week">${slots.map(x=>`<button class="${x===s?'on':''}" onclick="date='${x.d}';week()">${fmt(x.d,{weekday:'short'})}<b>${day(x.d).getDate()}</b><em>${x.list.length*25}m</em></button>`).join('')}</div><h2>${fmt(s.d)}</h2>${s.list.map(t=>row(t,s===slots[0])).join('')||'<p>No pending sessions.</p>'}</div><p class="muted">Scheduling starts on 1 January 2027. Add class topics or tick a chapter in Subjects to schedule reviews. Each completion schedules the next review after 1, 3 or 7 days. Missed work stays in the queue. The plan rotates subjects and updates when you tick a session.</p>`
}
function library(){
 let c=course(chosen)
 view.innerHTML=`<div class="card stack"><label>All 8 subjects<select onchange="chosen=+this.value;library()">${options(chosen)}</select></label><div class="row spread"><span class="tag">${c.code} · In plan</span><a target="_blank" href="${local?'../'+c.folder+'/Syllabus.pdf':c.url}">MU syllabus ↗</a></div><small>Tick a chapter when studied. Use Log review on later days. Your study tick stays visible.</small></div><div class="cards">${units(c).map((t,i)=>`<div class="card"><span class="label">UNIT 0${i+1} / ${hist(t.id).length} OF 4 SESSIONS</span>${row(t,true,true)}<p class="muted space">${t.title}</p><details class="space"><summary>Test yourself</summary><p>${t.q}</p><details><summary>Show answer</summary><p>${t.a}</p></details></details></div>`).join('')}</div>`
}
function diary(){
 let entries=Object.keys(state.diary).filter(d=>state.diary[d]?.trim()).sort().reverse()
 view.innerHTML=`<div class="grid"><div><div class="card row spread"><input aria-label="Entry date" type="date" value="${date}" onchange="date=this.value||now();diary()"><button onclick="date=now();diary()">Today</button></div>${journal(date,true)}<div class="card"><h2>Study record</h2>${all().filter(t=>hist(t.id).includes(date)).map(t=>'<p>'+esc(t.name)+' · '+course(t.n).code+'</p>').join('')||'<small>No sessions recorded.</small>'}</div></div><div class="card stack"><h2>Previous entries</h2>${entries.map(d=>`<button onclick="date='${d}';diary()">${d} · ${esc(state.diary[d].slice(0,32))}</button>`).join('')||'<small>Your entries will appear here.</small>'}</div></div>`
}
function options(n,list=courses){return list.map(c=>`<option value="${c.num}" ${c.num===n?'selected':''}>${c.name}</option>`).join('')}
function topic(id){
 let t=state.topics.find(t=>t.id===id)
 modal.innerHTML=`<form class="stack"><h2>${t?'Edit':'Add'} class topic</h2><label>What did you cover?<input name="title" maxlength="180" required autofocus value="${esc(t?.name||'')}" placeholder="e.g. Confusion matrix"></label><label>Subject<select name="course">${options(t?.n||chosen)}</select></label><label>Lecture date<input type="date" required name="date" max="${beforeStart()?start:now()}" value="${t?.date||now()}"></label><small>Your college plan starts on 1 January 2027. Tick each topic after studying it yourself.</small><div class="row"><button class="primary">Save topic</button><button type="button" onclick="modal.close()">Cancel</button>${t?'<button type="button" id="remove">Remove</button>':''}</div></form>`
 modal.showModal()
 if(t)$('#remove').onclick=()=>removeTopic(id)
 modal.querySelector('form').onsubmit=e=>{e.preventDefault();let f=new FormData(e.target),name=f.get('title').trim();if(!name)return
 let obj={name,n:+f.get('course'),date:f.get('date'),id:id||'t'+Date.now()}
 if(t)Object.assign(t,obj);else state.topics.push(obj)
 filterMode=0;modal.close();save();go(0);tell('Class topic saved')}
}
function settings(){
 view.innerHTML=`<div class="grid"><div class="card stack"><h2>Study preferences</h2><p>College plan · 1 January 2027 onwards. Only logged topics and chapters you start can enter the queue.</p><p>Elective 3 · Internet of Things and Applications<br>Elective 4 · UI and UX Design</p><label>Daily workload<select onchange="state.limit=+this.value;save()">${[1,2,3,4,5,6,7,8].map(i=>`<option value="${i}" ${i===state.limit?'selected':''}>${i} × 25 minutes</option>`).join('')}</select></label><small>Saved automatically.</small><h2>How to study</h2><p>Spend 5 minutes recalling yesterday’s ideas. Use 15 minutes to work through the example or lab. In the last 5 minutes answer the self-test without notes. Record mistakes in the diary.</p><p>Tick Class work or Subjects when studied. On later days, use Log review or tick the scheduled review in Today’s plan. The four sessions are spaced by 1, 3 and 7 days from each actual completion. You can review early on a later day.</p></div><div class="card stack"><h2>Backups</h2><p>Data stays in this browser at this address. Export before switching devices, moving the file or clearing browser data. Keep the backup private.</p><button class="primary" onclick="backup()">Export JSON backup</button><label>Restore from file<input type="file" accept=".json" onchange="restore(this.files[0])"></label><small>Restoring replaces the current data after confirmation. No cloud sync.</small></div></div>`
}
function backup(){
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));a.download='Daymark-'+now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
async function restore(file){
 if(!file)return
 try{
 let x=JSON.parse(await file.text()),valid=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&iso(day(d))===d
 if(!Array.isArray(x.e)||x.e.length!==2||![7,8,9].includes(x.e[0])||![10,11,12].includes(x.e[1])||!Number.isInteger(x.limit)||x.limit<1||x.limit>8||!Array.isArray(x.topics)||!x.topics.every(t=>typeof t.id==='string'&&/^t\d+$/.test(t.id)&&typeof t.name==='string'&&valid(t.date)&&Number.isInteger(t.n)&&t.n>=1&&t.n<=12)||x.diary.constructor!==Object||x.log.constructor!==Object||!Object.entries(x.diary).every(([d,v])=>valid(d)&&typeof v==='string')||!Object.values(x.log).every(h=>Array.isArray(h)&&h.length<=4&&h.every(valid)))throw Error()
 if(confirm('Replace all current Daymark records with this backup?')){state=x;save();go(0)}
 }catch{tell('This file is not a valid Daymark backup.')}
}
const titles=['Today','Week','Subjects','Diary','Settings']
function render(){
 state.e=[7,10]
 $('nav').innerHTML=titles.map((t,i)=>`<button class="${i===page?'on':''}" onclick="go(${i})"><b>${['◫','▦','▤','✎','⚙'][i]}</b>${t}</button>`).join('')
 $('h1').textContent=page?titles[page]:"Today's overview";[home,week,library,diary,settings][page]()
}
function go(i){page=i;date=now();render();scrollTo(0,0)}
let today=now()
function clock(){ $('#clock').textContent=new Date().toLocaleString('en-GB',{weekday:'long',day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});if(today!==now()){today=now();if(page<=2)go(page)}}
window.addEventListener('storage',e=>{if(e.key===key&&e.newValue){state=JSON.parse(e.newValue);if(document.activeElement.tagName!=='TEXTAREA')render()}})
clock();setInterval(clock,1000);render()

