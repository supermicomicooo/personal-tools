'use strict';
const cards=[
{id:'guitar',icon:'🎸',title:'练习吉他',time:'10 分钟',desc:'练习指法、和弦，或者弹一首喜欢的曲子。'},
{id:'brief',icon:'🔭',title:'阅读今日简报',time:'10 分钟',desc:'打开今日前沿学习简报，阅读感兴趣的新发现。'},
{id:'rss',icon:'📰',title:'阅读 RSS 订阅',time:'10 分钟',desc:'打开 NetNewsWire，阅读感兴趣的订阅信息。'},
{id:'wash',icon:'💧',title:'洗脸刷牙',time:'5 分钟',desc:'洗脸、刷牙、喝水，拉开窗帘。'},
{id:'read',icon:'📖',title:'随机阅读',time:'10 分钟',desc:'随手拿一本书，阅读几页。'},
{id:'trash',icon:'☀️',title:'下楼丢垃圾',time:'5–10 分钟',desc:'拿上垃圾出门，顺便接触室外自然光。'},
{id:'music',icon:'🎧',title:'听音乐',time:'5 分钟',desc:'播放一首喜欢的音乐，活动一下身体。'},
{id:'cat',icon:'🐈',title:'和猫玩耍',time:'5 分钟',desc:'摸摸猫，或者拿逗猫棒陪它们玩。'},
{id:'english',icon:'🗣️',title:'英语练习',time:'5 分钟',desc:'听一段英文音频，模仿几个英文句子。'},
{id:'breakfast',icon:'🥪',title:'点早餐外卖',time:'3 分钟',desc:'打开外卖软件，给自己选一份早餐。'},
{id:'window',icon:'🌿',title:'观察窗外',time:'3 分钟',desc:'坐在窗边，观察天空、树木和外面的世界。'}];
const $=id=>document.getElementById(id), key='morning-quest.v1';
const localDate=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const fresh=()=>({date:localDate(),drawn:[],done:[],med:false});
let state=fresh(), storageOK=true;
function read(){try{const raw=localStorage.getItem(key);if(!raw)return fresh();const s=JSON.parse(raw);if(s.date!==localDate()||!Array.isArray(s.drawn)||!Array.isArray(s.done))return fresh();const drawn=[...new Set(s.drawn.filter(id=>cards.some(c=>c.id===id)))];return {date:s.date,drawn,done:[...new Set(s.done.filter(id=>drawn.includes(id)))],med:s.med===true};}catch(e){storageOK=false;return state.date===localDate()?state:fresh();}}
function save(){try{localStorage.setItem(key,JSON.stringify(state));storageOK=true;}catch(e){storageOK=false;}showStatus();}
function showStatus(){ $('status').textContent=storageOK?'':'本地存储不可用，刷新页面可能丢失记录。'; }
function sync(){state=read();render();}
function ensureToday(){if(state.date!==localDate())state=read();}
function appendRow(parent,c,done,interactive){const li=document.createElement('li');if(done)li.className='done';const ico=document.createElement('span');ico.textContent=done?'✓':c.icon;ico.setAttribute('aria-hidden','true');li.append(ico);const title=document.createElement('span');title.className='item-title';title.textContent=c.title;li.append(title);if(interactive&&!done){const b=document.createElement('button');b.type='button';b.textContent='完成';b.setAttribute('aria-label',`完成${c.title}`);b.addEventListener('click',()=>complete(c.id));li.append(b);}else{const meta=document.createElement('span');meta.className='item-meta';meta.textContent=done?'已完成':c.time;li.append(meta);}parent.append(li);}
function render(){const current=cards.find(c=>c.id===state.drawn.at(-1));$('date').textContent=new Intl.DateTimeFormat('zh-CN',{month:'long',day:'numeric',weekday:'long'}).format(new Date());$('number').textContent=current?`QUEST NO. ${String(cards.indexOf(current)+1).padStart(2,'0')}`:'THE UNKNOWN';$('remaining').textContent=`${cards.length-state.drawn.length} 张待抽`;$('task-icon').textContent=current?.icon||'';$('task-title').textContent=current?.title||'今天从什么开始？';$('task-time').textContent=current?.time||'给自己一点随机性';$('task-desc').textContent=current?.desc||'醒来以后，先做一件简单的小事。';$('draw').textContent=state.drawn.length===cards.length?'今日卡牌已全部抽取':current?'✦ 再抽一张':'✦ 抽取晨间卡牌';$('draw').disabled=state.drawn.length===cards.length;$('complete').hidden=!current;$('complete').disabled=!current||state.done.includes(current.id);$('complete').textContent=current&&state.done.includes(current.id)?'✓ 已完成':'完成这张卡';$('med').checked=state.med;$('count').textContent=`已完成 ${state.done.length} / ${cards.length}`;$('bar').style.width=`${100*state.done.length/cards.length}%`;document.querySelector('.progress').setAttribute('aria-valuenow',String(state.done.length));$('history').replaceChildren();for(const id of state.drawn)appendRow($('history'),cards.find(c=>c.id===id),state.done.includes(id),true);$('empty').hidden=state.drawn.length>0;showStatus();}
function complete(id){ensureToday();if(state.drawn.includes(id)&&!state.done.includes(id)){state.done.push(id);save();}render();}
$('draw').addEventListener('click',()=>{ensureToday();const pool=cards.filter(c=>!state.drawn.includes(c.id));if(!pool.length){render();return;}state.drawn.push(pool[Math.floor(Math.random()*pool.length)].id);save();render();const card=document.querySelector('.card');card.classList.remove('reveal');void card.offsetWidth;card.classList.add('reveal');});
$('complete').addEventListener('click',()=>complete(state.drawn.at(-1)));
$('med').addEventListener('change',e=>{ensureToday();state.med=e.target.checked;save();render();});
for(const c of cards)appendRow($('deck'),c,false,false);
sync();window.addEventListener('pageshow',sync);window.addEventListener('focus',sync);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync();});window.addEventListener('storage',e=>{if(e.key===key)sync();});setInterval(()=>{if(state.date!==localDate())sync();},30000);
if('serviceWorker' in navigator && location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{console.warn('Offline setup unavailable');}));}
