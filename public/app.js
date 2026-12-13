const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let E=[],C=[],cat='すべて',I=[];
try{I=JSON.parse(localStorage.getItem('ideas')||'[]')}catch{}
const save=()=>{try{localStorage.setItem('ideas',JSON.stringify(I))}catch{}};
const link=t=>t.split(/(\[\[.+?\]\])/).map(p=>{const m=p.match(/^\[\[(.+)\]\]$/);return m?(E.some(e=>e.name===m[1])?`<a href="#" data-e="${esc(m[1])}">${esc(m[1])}</a>`:esc(m[1])):esc(p)}).join('').replace(/\n/g,'<br>');
function wiki(){const k=$('#q').value.toLowerCase();
 $('#cats').innerHTML=['すべて',...new Set(E.map(e=>e.cat))].map(c=>`<button data-c="${esc(c)}" class="${c===cat?'on':''}">${esc(c)}</button>`).join('');
 const L=E.filter(e=>(cat==='すべて'||e.cat===cat)&&(e.name+e.text+(e.tags||[]).join()).toLowerCase().includes(k));
 $('#list').innerHTML=L.map(e=>`<article class="card" data-e="${esc(e.name)}"><small>${esc(e.cat)}</small><h3>${esc(e.name)}</h3><p>${esc(e.text.replace(/\[\[|\]\]/g,'').slice(0,50))}…</p></article>`).join('')||'<p>該当なし</p>'}
function chap(){$('#chlist').innerHTML=C.map(c=>`<article class="card ch"><small>第${c.no}話</small> <span class="st">${esc(c.status)}</span><h3>${esc(c.title||'（タイトル未定）')}</h3><p>${link(c.summary||'（あらすじ未記入）')}</p>${(c.endings||[]).length?'<ul>'+c.endings.map(x=>`<li>${link(x)}</li>`).join('')+'</ul>':''}</article>`).join('')}
function ideas(){$('#ilist').innerHTML=I.map((i,n)=>`<div class="idea"><small>${esc(i.k)}</small><span>${esc(i.t)}</span><select data-s="${n}">${['検討中','採用','保留','ボツ'].map(s=>`<option${s===i.s?' selected':''}>${s}</option>`).join('')}</select><button class="btn" data-d="${n}">削除</button></div>`).join('')||'<p>まだありません</p>';md()}
function md(){$('#md').value='# 設定資料\n'+E.map(e=>`## ${e.name}（${e.cat}）\n${e.text}`).join('\n\n')+'\n\n# 章\n'+C.map(c=>`## 第${c.no}話 ${c.title||''}［${c.status}］\n${c.summary||''}${(c.endings||[]).map(x=>'\n- '+x).join('')}`).join('\n\n')+'\n\n# 採用アイデア\n'+I.filter(i=>i.s==='採用').map(i=>`- (${i.k}) ${i.t}`).join('\n')}
function show(n){const e=E.find(x=>x.name===n);if(!e)return;const b=E.filter(x=>x!==e&&x.text.includes(`[[${n}]]`));
 $('#dlgb').innerHTML=`<small>${esc(e.cat)}</small><h2>${esc(e.name)}</h2><p>${link(e.text)}</p><p>${(e.tags||[]).map(t=>`<span class="tag">#${esc(t)}</span>`).join('')}</p>${b.length?'<p>関連：'+b.map(x=>`<a href="#" data-e="${esc(x.name)}">${esc(x.name)}</a>`).join(' ')+'</p>':''}`;
 if(!$('#dlg').open)$('#dlg').showModal()}
document.addEventListener('click',ev=>{const t=ev.target,a=t.closest('[data-e]'),c=t.closest('[data-c]'),d=t.closest('[data-d]'),n=t.closest('#nav button');
 if(a){ev.preventDefault();show(a.dataset.e)}
 else if(c){cat=c.dataset.c;wiki()}
 else if(d){I.splice(+d.dataset.d,1);save();ideas()}
 else if(n){document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b===n));['wiki','chap','idea','out'].forEach(s=>$('#'+s).hidden=s!==n.dataset.t)}
 else if(t.id==='close')$('#dlg').close();
 else if(t.id==='add'){const v=$('#it').value.trim();if(v){I.unshift({t:v,k:$('#ik').value,s:'検討中'});$('#it').value='';save();ideas()}}
 else if(t.id==='copy')navigator.clipboard.writeText($('#md').value).then(()=>t.textContent='コピーしました').catch(()=>$('#md').select())});
document.addEventListener('change',ev=>{const s=ev.target.dataset.s;if(s!==undefined){I[+s].s=ev.target.value;save();md()}});
$('#q').oninput=wiki;
Promise.all(['entries','chapters'].map(f=>fetch(`data/${f}.json`).then(r=>r.json()))).then(([e,c])=>{E=e;C=c;wiki();chap();ideas()}).catch(()=>{$('#list').textContent='データの読み込みに失敗しました'});
