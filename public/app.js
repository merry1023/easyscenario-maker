const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CATS=['キャラ','世界観','舞台','設定','その他'],CF=['年齢','性格','一人称','口調','外見'];
let gc='キャラ',tmode='list',SV=null,svc=-1,PR=(()=>{try{return JSON.parse(localStorage.getItem('presets'))||[]}catch{return[]}})(),E=[],C=[],V=[],I=[],cat='すべて',OK,DEL,R=60;
try{I=JSON.parse(localStorage.getItem('ideas')||'[]')}catch{}
const sv=()=>{try{localStorage.setItem('db',JSON.stringify({E,C,V,I}))}catch{}};
const all=()=>{V.forEach((v,i)=>{if(v.r==null)v.r=i+1});wiki();chap();tl();ideas();ov();md()},done=()=>{sv();all();$('#dlg').close()};
const link=t=>t.split(/(\[\[.+?\]\])/).map(p=>{const m=p.match(/^\[\[(.+)\]\]$/);return m?(E.some(e=>e.name===m[1])?`<a href="#" data-e="${esc(m[1])}">${esc(m[1])}</a>`:esc(m[1])):esc(p)}).join('').replace(/\n/g,'<br>');
function form(h,F,ok,del){OK=ok;DEL=del;const k=(F.find(f=>f.k==='cat')||{}).v;
 $('#dlgb').innerHTML=`<h2>${h}</h2>`+F.map(f=>`<label${f.c?' class="cf"':''}${f.c&&k!=='キャラ'?' hidden':''}>${f.l}${f.o?`<select name="${f.k}">${f.o.map(o=>`<option${o===f.v?' selected':''}>${esc(o)}</option>`).join('')}</select>`:f.a?`<textarea name="${f.k}">${esc(f.v)}</textarea>`:`<input name="${f.k}" value="${esc(f.v)}">`}</label>`).join('')+`<p><button class="btn" id="ok">保存</button> ${del?'<button class="btn dn" id="del">削除</button>':''}</p>`;
 if(!$('#dlg').open)$('#dlg').showModal()}
const data=()=>Object.fromEntries([...$('#dlgb').querySelectorAll('[name]')].map(e=>[e.name,e.value]));
let stt='すべて',ch='すべて',tg='',so='登録順',dense=true,cur='';
const st=e=>{const t=e.tags||[];for(const k of['未回収','回収済み','未確定'])if(t.includes(k))return k;if(t.includes('設定のみ'))return'設定あり';if(t.includes('検討中')||/（検討中|【検討中/.test(e.text||''))return'検討中';return(e.text||'').includes('（設定')?'設定あり':'作中'},chs=e=>(e.tags||[]).filter(t=>/^(第.+話|閑話.*)$/.test(t)),wide=()=>matchMedia('(min-width:800px)').matches&&!$('#wiki').hidden;
function wiki(){const k=$('#q').value.toLowerCase();
 $('#cats').innerHTML=['すべて',...new Set(E.map(e=>e.cat))].map(c=>`<button data-c="${esc(c)}" class="${c===cat?'on':''}">${esc(c)}${c==='すべて'?'':'('+E.filter(e=>e.cat===c).length+')'}</button>`).join('');
 const CH=[...new Set(E.flatMap(chs))];
 $('#fc').innerHTML=['すべて',...CH].map(x=>`<option${x===ch?' selected':''}>${esc(x)}</option>`).join('');
 $('#fs').innerHTML=['すべて','作中','設定あり','検討中','未回収','回収済み','未確定'].map(x=>`<option${x===stt?' selected':''}>${esc(x)}</option>`).join('');
 let L=E.filter(e=>(cat==='すべて'||e.cat===cat)&&(stt==='すべて'||st(e)===stt)&&(ch==='すべて'||chs(e).includes(ch))&&(!tg||(e.tags||[]).includes(tg))&&(e.name+e.text+(e.tags||[]).join()).toLowerCase().includes(k));
 if(so==='名前順')L=[...L].sort((a,b)=>a.name.localeCompare(b.name,'ja'));
 const sm=e=>esc((e.text||e.f?.性格||'').replace(/\[\[|\]\]/g,'').slice(dense?0:0,dense?36:50)),bd=e=>`<span class="bd s-${st(e)}">${st(e)}</span>`;
 const item=e=>dense?`<div class="wr${e.name===cur?' sel':''}" data-e="${esc(e.name)}"><b>${esc(e.name)}</b>${bd(e)}<small>${sm(e)}</small></div>`:`<article class="card" data-e="${esc(e.name)}"><small>${esc(e.cat)}${e.f?.性別?'・'+esc(e.f.性別):''}</small> ${bd(e)}<h3>${esc(e.name)}</h3><p>${sm(e)}</p></article>`;
 const gs=[...new Set(L.map(e=>e.cat))];
 $('#wcount').innerHTML=`${L.length}件 / 全${E.length}件${tg?` ・タグ <button class="btn" data-rm="1">#${esc(tg)} ✕</button>`:''}`;
 $('#list').innerHTML=L.length?gs.map(g=>{const m=L.filter(e=>e.cat===g);return`<details class="g" open><summary>${esc(g)}（${m.length}）</summary>${dense?m.map(item).join(''):'<div class="grid">'+m.map(item).join('')+'</div>'}</details>`}).join(''):'<p>該当なし。条件をゆるめてください。</p>';
 $('#pr').innerHTML='<option value="">保存した条件…</option>'+allP().map((p,i)=>`<option value="${i}">${esc(p.n)}</option>`).join('');
 $('#vt').textContent=dense?'カード表示にする':'一覧表示にする';
 if(cur&&E.some(e=>e.name===cur)&&wide())show(cur);else if(!E.some(e=>e.name===cur)){cur='';$('#pane').innerHTML='<p class="hint">左の一覧から項目を選ぶと、ここに詳細が出ます。</p>'}}
function show(n){const e=E.find(x=>x.name===n);if(!e)return;const b=E.filter(x=>x!==e&&(x.text||'').includes(`[[${n}]]`));
 const f=Object.entries(e.f||{}).filter(([,v])=>v).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
 const h=`<small>${esc(e.cat)}</small><h2>${esc(e.name)}</h2>${f?`<dl>${f}</dl>`:''}<p>${link(e.text||'')}</p>${e.past?`<h3>過去設定</h3><p>${link(e.past)}</p>`:''}<p>${(e.tags||[]).map(t=>`<a href="#" class="tag" data-tg="${esc(t)}">#${esc(t)}</a>`).join('')}</p>${b.length?'<p>関連：'+b.map(x=>`<a href="#" data-e="${esc(x.name)}">${esc(x.name)}</a>`).join(' ')+'</p>':''}<p><button class="btn" data-x="${esc(n)}">編集</button></p>`;
 if(wide()){cur=n;$('#pane').innerHTML=`<span class="bd s-${st(e)}">${st(e)}</span> `+h;document.querySelectorAll('.wr').forEach(r=>r.classList.toggle('sel',r.dataset.e===n))}else{$('#dlgb').innerHTML=h;if(!$('#dlg').open)$('#dlg').showModal()}}
function editE(n){const e=E.find(x=>x.name===n)||{cat:'キャラ'};
 form(n?'項目を編集':'項目を追加',[{k:'name',l:'名前',v:e.name},{k:'cat',l:'カテゴリ',o:[...new Set([...CATS,e.cat])],v:e.cat},{k:'tags',l:'タグ（カンマ区切り）',v:(e.tags||[]).join(',')},{k:'text',l:'概要・説明（[[名前]]でリンク）',a:1,v:e.text},{k:'性別',l:'性別',o:['','男性','女性','その他','不明'],v:e.f?.性別,c:1},...CF.map(k=>({k,l:k,v:e.f?.[k],c:1})),{k:'past',l:'過去設定',a:1,v:e.past,c:1}],
 d=>{const o={name:d.name.trim(),cat:d.cat,tags:d.tags.split(/[,、\s]+/).filter(Boolean),text:d.text};if(!o.name||E.some(x=>x.name===o.name&&x.name!==n))return;
  if(d.cat==='キャラ'){o.f=Object.fromEntries(['性別',...CF].map(k=>[k,d[k]]));o.past=d.past}
  const i=E.findIndex(x=>x.name===n);i<0?E.push(o):E[i]=o;done()},n&&(()=>{E=E.filter(x=>x.name!==n);done()}))}
function chap(){$('#chlist').innerHTML=C.map((c,i)=>`<article class="card" data-h="${i}"><small>第${c.no}話</small> <span class="st">${esc(c.status)}</span><h3>${esc(c.title||'（タイトル未定）')}</h3><p>${link(c.summary||'（あらすじ未記入）')}</p>${(c.endings||[]).length?'<ul>'+c.endings.map(x=>`<li>${link(x)}</li>`).join('')+'</ul>':''}</article>`).join('')||'<p>まだありません</p>'}
function editC(i){const c=C[i]||{no:C.length+1,status:'未執筆'};
 form(C[i]?'章を編集':'章を追加',[{k:'no',l:'話数',v:c.no},{k:'title',l:'タイトル',v:c.title},{k:'status',l:'状態',o:['未執筆','構想中','脚本あり','完成'],v:c.status},{k:'summary',l:'あらすじ',a:1,v:c.summary},{k:'endings',l:'エンディング（1行に1つ）',a:1,v:(c.endings||[]).join('\n')}],
 d=>{const o={no:+d.no||1,title:d.title,status:d.status,summary:d.summary,endings:d.endings.split('\n').map(s=>s.trim()).filter(Boolean)};C[i]?C[i]=o:C.push(o);C.sort((a,b)=>a.no-b.no);done()},C[i]&&(()=>{C.splice(i,1);done()}))}
function tlg(){const by={};V.forEach((v,i)=>(by[v.r]??=[]).push(i));const mx=Math.max(R,...V.map(v=>v.r+10));let h='';
 for(let r=1;r<=mx;r++)h+=`<div class="tr"><div class="rn"><b>${r}</b><button data-ri="${r}" title="この行の下に空行を挿入">＋</button><button data-rd="${r}" title="空の行を削除"${by[r]?' disabled':''}>−</button></div><div class="rc" data-g="${r}">${(by[r]||[]).map(i=>`<article class="card ev" draggable="true" data-v="${i}"><small>${esc(V[i].when)}</small> <b>${esc(V[i].title)}</b></article>`).join('')}</div></div>`;
 $('#tlist').innerHTML=h}
function editV(i,at){const v=V[i]||{r:at||1};
 form(V[i]?'イベントを編集':'イベントを追加',[{k:'r',l:'行番号',v:v.r},{k:'when',l:'時期・日付（自由記入）',v:v.when},{k:'title',l:'タイトル',v:v.title},{k:'text',l:'内容（[[名前]]でリンク）',a:1,v:v.text}],
 d=>{if(!d.title.trim())return;const o={r:Math.max(1,Math.floor(+d.r)||1),when:d.when,title:d.title,text:d.text};V[i]?V[i]=o:V.push(o);done()},V[i]&&(()=>{V.splice(i,1);done()}))}
function ideas(){$('#ilist').innerHTML=I.map((i,n)=>`<div class="idea"><small>${esc(i.k)}</small><span>${esc(i.t)}</span><select data-s="${n}">${['検討中','採用','保留','ボツ'].map(s=>`<option${s===i.s?' selected':''}>${s}</option>`).join('')}</select><button class="btn" data-d="${n}">削除</button></div>`).join('')||'<p>まだありません</p>';md()}
const KN='一二三四五六七八九十',epn=s=>{const m=(s||'').match(/第([一二三四五六七八九十])話/);return m?KN.indexOf(m[1])+1:0},cut=t=>(t||'').replace(/\s*[（【](設定|検討中)[\s\S]*$/,'');
function md(){const g=i=>$('#'+i),keep=[g('oc').value,g('ol').value];
 g('oc').innerHTML='<option value="">すべての種類</option>'+[...new Set(E.map(e=>e.cat))].map(c=>`<option>${esc(c)}</option>`).join('');g('ol').innerHTML='<option value="0">すべての話</option>'+C.map(c=>`<option value="${c.no}">第${c.no}話まで</option>`).join('');g('oc').value=keep[0]||'';g('ol').value=keep[1]||'0';
 const F=g('op').value==='story',lim=+g('ol').value,cc=g('oc').value,tag=(e,t)=>(e.tags||[]).includes(t),
  f=e=>Object.entries(e.f||{}).filter(([,v])=>v).map(([k,v])=>`- ${k}: ${v}\n`).join(''),
  El=g('oE').checked?E.filter(e=>(!cc||e.cat===cc)&&(!F||!(tag(e,'設定のみ')||tag(e,'検討中')))&&!(lim&&chs(e).length&&chs(e).every(x=>epn(x)>lim))):[],
  Cl=g('oC').checked?C.filter(c=>!lim||c.no<=lim):[],
  Vl=g('oV').checked?[...V].filter(v=>(!F||vs(v)==='本編')&&!(lim&&epn(v.when)>lim)).sort((a,b)=>a.r-b.r):[],
  Il=g('oI').checked&&!F?I.filter(i=>i.s==='採用'):[],
  ps=[F?'【作中で描写された範囲の資料です。未公開の設定・検討中の案は含みません】':'【未公開の設定・検討中の案を含みます】'];
 if(El.length)ps.push('# 設定資料\n'+El.map(e=>`## ${e.name}（${e.cat}）\n${f(e)}${F?cut(e.text):e.text||''}${e.past&&!(F&&/（設定/.test(e.text))?'\n過去設定: '+(F?cut(e.past):e.past):''}`).join('\n\n'));
 if(Cl.length)ps.push('# 章\n'+Cl.map(c=>`## 第${c.no}話 ${c.title||''}［${c.status}］\n${F?cut(c.summary):c.summary||''}${(c.endings||[]).map(x=>'\n- '+x).join('')}`).join('\n\n'));
 if(Vl.length)ps.push('# 年表\n'+Vl.map(v=>`行${v.r} ${v.when||''} ${v.title}: ${F?cut(v.text):v.text||''}`).join('\n'));
 if(Il.length)ps.push('# 採用アイデア\n'+Il.map(i=>`- (${i.k}) ${i.t}`).join('\n'));
 g('md').value=ps.join('\n\n');g('ocnt').textContent=`約${g('md').value.length.toLocaleString()}字（設定${El.length}件・章${Cl.length}件・年表${Vl.length}件・アイデア${Il.length}件）`}
document.addEventListener('click',ev=>{const t=ev.target,q=s=>t.closest(s),a=q('[data-e]'),c=q('[data-c]'),d=q('[data-d]'),g=q('[data-g]'),v=q('[data-v]'),h=q('[data-h]'),x=q('[data-x]'),ri=q('[data-ri]'),rd=q('[data-rd]'),n=q('#nav button');
 if(a){ev.preventDefault();show(a.dataset.e)}
 else if(x)editE(x.dataset.x);
 else if(c){cat=c.dataset.c;wiki()}
 else if(v)editV(+v.dataset.v);
 else if(ri){V.forEach(e=>{if(e.r>+ri.dataset.ri)e.r++});sv();tl()}
 else if(rd){V.forEach(e=>{if(e.r>+rd.dataset.rd)e.r--});sv();tl()}
 else if(g)editV(undefined,+g.dataset.g);
 else if(h)editC(+h.dataset.h);
 else if(d){I.splice(+d.dataset.d,1);sv();ideas()}
 else if(n){document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b===n));['ov','wiki','chap','sv','tm','idea','out'].forEach(s=>$('#'+s).hidden=s!==n.dataset.t)}
 else switch(t.id){
  case'close':$('#dlg').close();break;
  case'ok':OK(data());break;
  case'del':DEL();break;
  case'newE':editE();break;
  case'newC':editC();break;
  case'add':{const v=$('#it').value.trim();if(v){I.unshift({t:v,k:$('#ik').value,s:'検討中'});$('#it').value='';sv();ideas()}break}
  case'showmd':md();break;
  case'showjs':$('#md').value=JSON.stringify({E,C,V,I,P:PR},null,1);break;
  case'loadjs':try{const o=JSON.parse($('#md').value);[E,C,V,I]=[o.E||[],o.C||[],o.V||[],o.I||[]];if(Array.isArray(o.P)){PR=o.P;ls('presets',JSON.stringify(PR))}sv();all()}catch{t.textContent='読み込み失敗'}break;
  case'chk':checkBase(true);break;
  case'copy':navigator.clipboard.writeText($('#md').value).then(()=>t.textContent='コピーしました').catch(()=>$('#md').select())}});
document.addEventListener('change',ev=>{const e=ev.target,s=e.dataset.s;
 if(s!==undefined){I[+s].s=e.value;sv();md()}
 else if(e.name==='cat')document.querySelectorAll('.cf').forEach(l=>l.hidden=e.value!=='キャラ')});
$('#q').oninput=wiki;
$('#tlist').onscroll=e=>{const l=e.target;if(tmode==='graph'&&l.scrollTop+l.clientHeight>l.scrollHeight-300){R+=40;tl()}};
document.addEventListener('dragstart',ev=>{const c=ev.target.closest('[data-v]');if(c)ev.dataTransfer.setData('text/plain',c.dataset.v)});
document.addEventListener('dragover',ev=>{const g=ev.target.closest&&ev.target.closest('[data-g]');if(g){ev.preventDefault();document.querySelectorAll('.over').forEach(x=>x.classList.remove('over'));g.classList.add('over')}});
document.addEventListener('drop',ev=>{const g=ev.target.closest&&ev.target.closest('[data-g]'),i=ev.dataTransfer.getData('text/plain');if(g&&V[i]){ev.preventDefault();V[+i].r=+g.dataset.g;sv();tl()}});
document.addEventListener('dragend',()=>document.querySelectorAll('.over').forEach(x=>x.classList.remove('over')));
const ls=(k,v)=>{try{localStorage.setItem(k,v)}catch{}},hs=t=>{let h=0;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return String(h)},load=o=>{[E,C,V,I]=[o.E||[],o.C||[],o.V||[],o.I||[]]};
function askAll(items){$('#dlgb').innerHTML='<h2>基本データが更新されています</h2><p class="hint">大元のデータが変更されています。種類ごとに、どちらを使うか選んでください（初期値はブラウザのデータを残す設定です）。</p>'+items.map((it,i)=>`<fieldset><legend><b>${it.l}</b></legend><p class="hint">${it.d}</p><label><input type="radio" name="bs${i}" value="b">新しい基本データを使う</label><br><label><input type="radio" name="bs${i}" value="l" checked>ブラウザのデータを使う</label></fieldset>`).join('')+'<p><button class="btn" id="bsok">決定</button></p>';
 $('#bsok').onclick=()=>{items.forEach((it,i)=>{document.querySelector(`input[name=bs${i}]:checked`).value==='b'?it.base():it.local()});$('#dlg').close()};
 if(!$('#dlg').open)$('#dlg').showModal()}
function checkBase(force){const g=u=>fetch(u,{cache:'no-store'}).then(r=>r.ok?r.text():null).catch(()=>null);
 return Promise.all([g('data/db.json'),g('data/scenario_text.md')]).then(([dt,mt])=>{const items=[];
  if(dt){let o;try{o=JSON.parse(dt)}catch{}const h=hs(dt);
   if(o){if(!localStorage.getItem('db')){load(o);ls('baseHash',h);sv();all()}
   else if(force||localStorage.getItem('baseHash')!==h)items.push({l:'設定資料（章・年表・アイデア箱を含む）',d:'「新しい基本データを使う」を選ぶと、ブラウザに保存した設定資料の編集内容は破棄されます（念のため db_backup に退避します）。',base(){try{ls('db_backup',localStorage.getItem('db')||'')}catch{}load(o);ls('baseHash',h);sv();all()},local(){ls('baseHash',h)}})}}
  if(mt){const h=hs(mt);
   if(!localStorage.getItem('svmd')){svLoad(mt,true);ls('svBaseHash',h)}
   else if(force||localStorage.getItem('svBaseHash')!==h)items.push({l:'シナリオ（mdファイル）',d:'「新しい基本データを使う」を選ぶと、ブラウザに読み込んだシナリオmdは置き換わります（念のため svmd_backup に退避します）。',base(){ls('svmd_backup',localStorage.getItem('svmd')||'');svLoad(mt,true);ls('svBaseHash',h)},local(){ls('svBaseHash',h)}})}
  if(items.length)askAll(items)})}
let db=null;try{db=JSON.parse(localStorage.getItem('db'))}catch{}
if(db)load(db);
all();checkBase();

document.addEventListener('click',ev=>{const t=ev.target,g=t.closest('[data-tg]');
 if(g){ev.preventDefault();tg=g.dataset.tg;if($('#dlg').open)$('#dlg').close();wiki()}
 else if(t.closest('[data-rm]')){tg='';wiki()}
 else if(t.id==='vt'){dense=!dense;wiki()}});
$('#fs').onchange=e=>{stt=e.target.value;wiki()};$('#fc').onchange=e=>{ch=e.target.value;wiki()};$('#fo').onchange=e=>{so=e.target.value;wiki()};

const goW=()=>{document.querySelector('#nav button[data-t=wiki]').click();ch='すべて';tg='';$('#q').value='';wiki()};
function ov(){const cs=[...new Set(E.map(e=>e.cat))],ss=['作中','設定あり','検討中','未回収','回収済み','未確定'],nm=new Set(E.map(e=>e.name)),deg={};
 const lk=e=>[...new Set([...((e.text||'')+(e.past||'')).matchAll(/\[\[(.+?)\]\]/g)].map(m=>m[1]))].filter(n=>n!==e.name&&nm.has(n));
 E.forEach(e=>lk(e).forEach(n=>{deg[n]=(deg[n]||0)+1;deg[e.name]=(deg[e.name]||0)+1}));
 const row=(e,x)=>`<div class="wr" data-go="${esc(e.name)}"><b>${esc(e.name)}</b>${x}</div>`,
  un=E.filter(e=>st(e)==='未回収'),top=[...E].sort((a,b)=>(deg[b.name]||0)-(deg[a.name]||0)).slice(0,10);
 const N=E.filter(e=>e.cat===gc),ns=new Set(N.map(e=>e.name)),pos={},W=900,H=560,cx=450,cy=280,R=200;
 const adj={};N.forEach(e=>{adj[e.name]=adj[e.name]||new Set();lk(e).filter(n=>ns.has(n)).forEach(n=>{adj[e.name].add(n);(adj[n]=adj[n]||new Set()).add(e.name)})});
 const dg=n=>adj[n].size,ord=[],vis=new Set();
 [...N].sort((a,b)=>dg(b.name)-dg(a.name)).forEach(e=>{if(vis.has(e.name))return;const q=[e.name];vis.add(e.name);while(q.length){const n=q.shift();ord.push(n);[...adj[n]].filter(m=>!vis.has(m)).sort((a,b)=>dg(b)-dg(a)).forEach(m=>{vis.add(m);q.push(m)})}});
 ord.forEach((n,i)=>{const a=i/ord.length*2*Math.PI-Math.PI/2;pos[n]=[cx+R*Math.cos(a),cy+R*Math.sin(a),Math.cos(a)]});
 const seen=new Set();let ln='';
 N.forEach(e=>lk(e).filter(n=>ns.has(n)).forEach(n=>{const k=[e.name,n].sort().join('|');if(seen.has(k))return;seen.add(k);const a=pos[e.name],b=pos[n];ln+=`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`}));
 const nd=N.map(e=>{const[x,y,c]=pos[e.name],d=lk(e).filter(n=>ns.has(n)).length+N.filter(o=>lk(o).includes(e.name)).length;return`<g data-go="${esc(e.name)}"><circle cx="${x}" cy="${y}" r="${5+Math.min(d,8)}"/><text x="${x+(R+0>0?(c>.15?14:c<-.15?-14:0):0)+Math.min(d,8)*(c>.15?1:c<-.15?-1:0)}" y="${y+(Math.abs(c)<=.15?(y<cy?-14:22):4)}" text-anchor="${c>.15?'start':c<-.15?'end':'middle'}">${esc(e.name)}</text></g>`}).join('');
 $('#ovb').innerHTML=`<h3>種類ごとの件数</h3><div class="stats">${cs.map(c=>`<div class="stat" data-oc="${esc(c)}"><b>${E.filter(e=>e.cat===c).length}</b>${esc(c)}</div>`).join('')}</div>
<h3>よく使う条件</h3><div class="stats">${allP().map((p,i)=>`<div class="stat" data-op="${i}">${esc(p.n)}</div>`).join('')}</div>
<h3>状態ごとの件数</h3><div class="stats">${ss.map(x=>`<div class="stat s-${x}" data-os="${x}"><b>${E.filter(e=>st(e)===x).length}</b>${x}</div>`).join('')}</div>
<div class="cols"><div><h3>未回収の伏線（${un.length}）</h3>${un.map(e=>row(e,`<small>${esc((e.text||'').replace(/\[\[|\]\]/g,'').slice(0,30))}</small>`)).join('')||'<p class="hint">なし</p>'}</div>
<div><h3>つながりの多い項目 TOP10</h3>${top.map(e=>row(e,`<small>${deg[e.name]||0}件とリンク</small>`)).join('')}</div></div>
<h3>つながりの図 <select id="gsel">${cs.map(c=>`<option${c===gc?' selected':''}>${esc(c)}</option>`).join('')}</select></h3>
<p class="hint">本文中の [[名前]] のリンクで、同じ種類の項目どうしを線で結んでいます。丸が大きいほどつながりが多く、クリックすると詳細が開きます。</p>
${N.length?`<svg id="gr" viewBox="0 0 ${W} ${H}">${ln}${nd}</svg>`:'<p class="hint">この種類の項目はありません</p>'}`}
document.addEventListener('click',ev=>{const t=ev.target,o=t.closest('[data-oc]'),q=t.closest('[data-os]'),g=t.closest('#ovb [data-go]');
 if(o){cat=o.dataset.oc;stt='すべて';goW()}else if(q){stt=q.dataset.os;cat='すべて';goW()}else if(g){cat='すべて';stt='すべて';goW();show(g.dataset.go)}});
document.addEventListener('change',ev=>{if(ev.target.id==='gsel'){gc=ev.target.value;ov()}});

function vg(v){return /予定|検討中|今後|最終局面/.test(v.when||'')?'今後':/^(第|閑話|転生)/.test(v.when||'')?'本編':'過去'}
function vs(v){const t=v.text||'';return t.startsWith('【検討')?'検討中':t.startsWith('【予定')?'予定':t.startsWith('【確定')?'確定':'本編'}
function tl(){$('#tv').textContent=tmode==='list'?'行グラフ表示（並べ替え用）':'一覧表示にする';$('#tbar').hidden=tmode!=='list';
 $('#tmh').textContent=tmode==='list'?'出来事を時系列の一覧で表示します（過去→本編→今後）。クリックで内容を編集できます。状態：確定＝決定済み／予定＝今後採用する方向／検討中＝案／本編＝作中で描写済み。':'行の空き部分をクリックでイベント追加／左の「＋」で下に空行を挿入／イベントをドラッグして移動。下へスクロールすると行が増えます。';
 if(tmode==='graph')return tlg();
 const k=$('#tq').value.toLowerCase(),fg=$('#tg').value,fs=$('#ts').value,
  L=V.map((v,i)=>({v,i})).filter(({v})=>(fg==='すべて'||vg(v)===fg)&&(fs==='すべて'||vs(v)===fs)&&(v.title+v.text+v.when).toLowerCase().includes(k)).sort((a,b)=>a.v.r-b.v.r),
  sn=t=>esc((t||'').replace(/【[^】]*】|\[\[|\]\]/g,'').slice(0,60));
 $('#tlist').innerHTML=`<p class="hint">${L.length}件 / 全${V.length}件</p>`+(['過去','本編','今後'].map(g=>{const m=L.filter(({v})=>vg(v)===g);return m.length?`<details class="g" open><summary>${g}（${m.length}）</summary>${m.map(({v,i})=>`<div class="wr" data-v="${i}"><span class="rn2">${v.r}</span><small class="wh">${esc(v.when)}</small><b>${esc(v.title)}</b><span class="bd s-${vs(v)}">${vs(v)}</span><small>${sn(v.text)}</small></div>`).join('')}</details>`:''}).join('')||'<p>該当なし。条件をゆるめてください。</p>')}
document.addEventListener('click',ev=>{const t=ev.target;
 if(t.id==='tv'){tmode=tmode==='list'?'graph':'list';tl()}
 else if(t.id==='newV')editV(undefined,Math.max(0,...V.map(v=>v.r))+1)});
['tq','tg','ts'].forEach(i=>$('#'+i).addEventListener('input',tl));tl();

$('#obar').addEventListener('change',md);

function allP(){return[{n:'未回収の伏線',stt:'未回収'},{n:'検討中の案',stt:'検討中'},{n:'未公開の設定を含む項目',stt:'設定あり'},...PR]}
function applyP(i){const p=allP()[i];if(!p)return;cat=p.cat||'すべて';stt=p.stt||'すべて';ch=p.ch||'すべて';tg=p.tg||'';so=p.so||'登録順';$('#q').value=p.k||'';$('#fo').value=so;wiki()}
function savDlg(){const d=[cat!=='すべて'&&'種類:'+cat,stt!=='すべて'&&'状態:'+stt,ch!=='すべて'&&'話:'+ch,tg&&'タグ:#'+tg,$('#q').value&&'検索:「'+$('#q').value+'」',so!=='登録順'&&'並び:'+so].filter(Boolean);
 $('#dlgb').innerHTML=`<h2>今の条件を保存</h2><p class="hint">${d.length?esc(d.join(' ／ ')):'条件が何も選ばれていません（すべて表示）'}</p><input id="pn" placeholder="条件の名前（例：第一章の伏線）"><p><button class="btn" id="psok">保存</button> <button class="btn" id="pcl">閉じる</button></p>`+(PR.length?'<h3>保存済みの条件</h3>'+PR.map((p,i)=>`<div class="wr"><b>${esc(p.n)}</b><button class="btn" data-pd="${i}">削除</button></div>`).join(''):'');if(!$('#dlg').open)$('#dlg').showModal()}
document.addEventListener('click',ev=>{const t=ev.target,o=t.closest('[data-op]'),x=t.closest('[data-pd]');
 if(t.id==='prs')savDlg();else if(t.id==='pcl')$('#dlg').close();
 else if(t.id==='psok'){const n=$('#pn').value.trim();if(!n)return;PR=PR.filter(p=>p.n!==n);PR.push({n,cat,stt,ch,tg,so,k:$('#q').value});ls('presets',JSON.stringify(PR));$('#dlg').close();wiki();ov()}
 else if(x){PR.splice(+x.dataset.pd,1);ls('presets',JSON.stringify(PR));savDlg();wiki();ov()}
 else if(o){document.querySelector('#nav button[data-t=wiki]').click();applyP(+o.dataset.op)}});
document.addEventListener('change',ev=>{if(ev.target.id==='pr'&&ev.target.value!=='')applyP(+ev.target.value)});

function svParse(txt){const arcs=[],chs=[];let arc='',c=null;
 txt.split(/\r?\n/).forEach(l=>{if(/^# /.test(l)){arc=l.slice(2).trim();arcs.push(arc)}else if(/^## /.test(l)){c={title:l.slice(3).trim(),arc,lines:[]};chs.push(c)}else if(c)c.lines.push(l)});
 chs.forEach(c=>{const st=[{nodes:[]}],cur=()=>st[st.length-1].nodes;let last=null,bl=0,m;c.nodes=st[0].nodes;
  c.lines.forEach(l=>{
   if(m=l.match(/^\[(\d+)\] if\((.*)\)\{$/)){const b={t:'if',n:m[1],br:[{c:m[2],nodes:[]}]};cur().push(b);st.push({b,nodes:b.br[0].nodes});last=null}
   else if(m=l.match(/^\}elif\((.*)\)\{$/)){const t=st[st.length-1];if(t.b){t.nodes=[];t.b.br.push({c:m[1],nodes:t.nodes})}last=null}
   else if(l==='}else{'){const t=st[st.length-1];if(t.b){t.nodes=[];t.b.br.push({c:'それ以外',nodes:t.nodes})}last=null}
   else if(l==='}'){if(st.length>1)st.pop();last=null}
   else if(m=l.match(/^\[(\d+)\] ([\s\S]*)$/)){last={t:'b',n:m[1],x:m[2]};cur().push(last);bl=0}
   else if(l.trim()==='')bl++;
   else if(last){last.x+='\n'.repeat(bl+1)+l;bl=0}});delete c.lines});
 return{arcs,chs}}
function svWalk(ns,f){ns.forEach(n=>n.t==='b'?f(n):n.br.forEach(b=>svWalk(b.nodes,f)))}
const svJ=x=>x.replace(/→\[(\d+)\]/g,(a,k)=>`<a href="#" data-jmp="${+k}">${a}</a>`);
function svNodes(ns,ci){return ns.map(n=>{if(n.t==='b'){const x=n.x,id=`b-${ci}-${+n.n}`,nm=`<i class="svn">${n.n}</i>`,m=x.match(/^([^:\n]{1,24}):｢ ([\s\S]*)｣$/);
  if(m){const h=Math.abs([...m[1]].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7))%360;return`<div class="svb sd" id="${id}">${nm}<b style="color:hsl(${h} 75% 72%)">${esc(m[1])}</b><span>${svJ(esc(m[2]))}</span></div>`}
  return x.startsWith('〈')?`<div class="svb sx${x.startsWith('〈テロップ〉')?' tel':''}" id="${id}">${nm}${svJ(esc(x))}</div>`:`<div class="svb sn" id="${id}">${nm}<span>${svJ(esc(x))}</span></div>`}
  return`<details class="svif" open id="b-${ci}-${+n.n}"><summary><i class="svn">${n.n}</i>分岐（${n.br.length}）</summary>${n.br.map(b=>`<div class="svbr"><div class="svcd">${esc(b.c)}</div>${svNodes(b.nodes,ci)}</div>`).join('')}</details>`}).join('')}
function svToc(hits){const q=$('#svq').value.trim();
 if(q){$('#svt').innerHTML=`<p class="hint">「${esc(q)}」の検索結果：${hits.length}件${hits.length>200?'（先頭200件）':''}</p>`+hits.slice(0,200).map(h=>`<div class="wr" data-sh="${h.ci}|${+h.n}"><small class="wh">${esc(SV.chs[h.ci].title.slice(0,10))}</small><small>${esc(h.x.replace(/\s+/g,' ').slice(0,40))}</small></div>`).join('');return}
 let last=null;$('#svt').innerHTML=SV.chs.map((c,i)=>(c.arc!==last?(last=c.arc,`<h4>${esc(c.arc||'（章の区分なし）')}</h4>`):'')+`<div class="wr${i===svc?' sel':''}" data-sc="${i}"><b>${esc(c.title)}</b></div>`).join('')}
function svOpen(ci,num){svc=ci;$('#svc').innerHTML=`<h2>${esc(SV.chs[ci].title)}</h2>`+svNodes(SV.chs[ci].nodes,ci);$('#svc').classList.toggle('nox',!$('#svd').checked);svToc(svHits());
 if(num){svGo(num)}else $('#svc').scrollTop=0}
function svGo(num){let el=document.getElementById(`b-${svc}-${num}`);if(!el)return;for(let d=el.closest('details');d;d=d.parentElement&&d.parentElement.closest('details'))d.open=true;el.scrollIntoView({block:'center'});el.classList.add('flash');setTimeout(()=>el.classList.remove('flash'),1600)}
function svHits(){const q=$('#svq').value.trim().toLowerCase(),r=[];if(!q||!SV)return r;SV.chs.forEach((c,ci)=>svWalk(c.nodes,n=>{if(n.x.toLowerCase().includes(q))r.push({ci,n:n.n,x:n.x})}));return r}
function svLoad(txt,save){const o=svParse(txt);if(!o.chs.length){$('#svi').textContent='話が見つかりませんでした。シナリオエディタの「シナリオ文章のみ mdファイルで出力」で書き出したファイルを選んでください。';return}
 SV=o;if(save)ls('svmd',txt);let n=0;o.chs.forEach(c=>svWalk(c.nodes,()=>n++));$('#svi').textContent=`${o.chs.length}話・${n.toLocaleString()}ブロックを読み込みました`;svOpen(0)}
document.addEventListener('click',ev=>{const t=ev.target,a=t.closest('[data-sc]'),h=t.closest('[data-sh]'),j=t.closest('[data-jmp]');
 if(a)svOpen(+a.dataset.sc);else if(h){const[c,n]=h.dataset.sh.split('|');svOpen(+c,+n)}else if(j){ev.preventDefault();svGo(+j.dataset.jmp)}});
$('#svf').addEventListener('change',e=>{const f=e.target.files[0];if(f)f.text().then(x=>svLoad(x,true))});
$('#svd').addEventListener('change',e=>$('#svc').classList.toggle('nox',!e.target.checked));
$('#svq').addEventListener('input',()=>{if(SV)svToc(svHits())});
try{const x=localStorage.getItem('svmd');if(x)svLoad(x,false)}catch{}

$('#chlist').addEventListener('wheel',e=>{const el=e.currentTarget,d=e.deltaY*(e.deltaMode===1?40:1);
 if(e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||el.scrollWidth<=el.clientWidth)return;
 const max=el.scrollWidth-el.clientWidth;if((d<0&&el.scrollLeft<=0)||(d>0&&el.scrollLeft>=max-1))return;
 e.preventDefault();el.scrollLeft+=d},{passive:false});
