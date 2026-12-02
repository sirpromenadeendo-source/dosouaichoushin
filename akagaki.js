// ═══════════════════════════════════════════════════
// 断面朱書き（土層台帳・江戸 共通）
//   画面（朱書きの編集画面）とスタイルをページに差し込み、window.AK を用意する。
//   ページごとの違いは、このファイルより前に window.AK_CONFIG で渡す。
// ═══════════════════════════════════════════════════
(function(){
  const st=document.createElement('style');st.textContent=`
.ak-modal{display:none;position:fixed;inset:0;z-index:1100;background:#f3f5f8;flex-direction:column}
.ak-modal.open{display:flex}
.ak-bar{background:#2c5f8a;color:#fff;padding:8px 12px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.ak-bar .ak-title{font-weight:700;font-size:15px}
.ak-bar .ak-sp{flex:1}
.ak-hbtn{background:rgba(255,255,255,.14);color:#fff;border:1px solid rgba(255,255,255,.35);border-radius:8px;padding:7px 11px;cursor:pointer;font-size:13px;font-weight:700}
.ak-hbtn.main{background:#2ecc71;border-color:#2ecc71}
.ak-edit{flex:1;display:flex;min-height:0;position:relative}
.ak-side{position:absolute;left:0;top:0;bottom:0;z-index:5;width:300px;max-width:86vw;background:#fff;border-right:1px solid #d5dbe3;overflow:auto;padding:10px 12px;font-size:13px;box-shadow:4px 0 18px rgba(0,0,0,.25);transform:translateX(-105%);transition:transform .2s}
.ak-modal.side-open .ak-side{transform:none}
.ak-chipbar{position:absolute;left:10px;right:10px;bottom:10px;z-index:2;display:none;flex-wrap:wrap;gap:6px;align-items:center}
.ak-chipbar.show{display:flex}
.ak-chipbar .cb{min-width:40px;padding:7px 12px;border-radius:18px;border:1px solid #e3b4ae;background:rgba(255,255,255,.95);color:#c4200f;font-weight:800;font-size:15px;cursor:pointer}
.ak-chipbar .cb.on{background:#e0301e;border-color:#e0301e;color:#fff}
.ak-chipbar .lbl{color:#fff;font-size:12px;background:rgba(0,0,0,.45);padding:4px 8px;border-radius:6px}
.ak-stage{flex:1;position:relative;overflow:hidden;background:#2b3440}
#akCv{position:absolute;inset:0;width:100%;height:100%;touch-action:none;display:block}
.ak-field{margin-bottom:8px}
.ak-field label{display:block;font-size:11px;color:#5b6878;margin-bottom:2px;font-weight:700}
.ak-field input,.ak-field select{width:100%;padding:7px 8px;border:1px solid #d5dbe3;border-radius:6px;font-size:14px;background:#fff}
.ak-row2{display:flex;gap:8px}.ak-row2 .ak-field{flex:1}
.ak-side h3{font-size:13px;margin:12px 0 6px;color:#2c5f8a;border-bottom:1px solid #d5dbe3;padding-bottom:4px}
.ak-unit{font-size:17px;font-weight:800;color:#2c5f8a;margin-bottom:6px}
.ak-hint{font-size:11.5px;color:#5b6878;line-height:1.5}
.ak-lay{display:flex;gap:8px;align-items:flex-start;padding:5px 4px;border-bottom:1px solid #eef1f5;cursor:pointer;border-radius:6px}
.ak-lay.on{background:#fdecea}
.ak-chip{flex:none;min-width:32px;text-align:center;border:1px solid #d5dbe3;border-radius:14px;padding:2px 8px;background:#fff;font-weight:700}
.ak-lay.on .ak-chip{background:#e0301e;border-color:#e0301e;color:#fff}
.ak-note{font-size:11.5px;color:#334;line-height:1.4}
.ak-btn{background:#e8edf3;color:#1d2733;border:0;border-radius:8px;padding:7px 11px;cursor:pointer;font-size:13px}
.ak-btn.warn{background:#fff;color:#a12;border:1px solid #e3b4b4}
.ak-status{font-size:12px;margin-top:6px}
.ak-ok{color:#2e7d4f}.ak-ng{color:#b26a00}
.ak-tools{position:absolute;left:10px;top:10px;display:flex;flex-wrap:wrap;gap:6px;z-index:2;max-width:calc(100% - 20px)}
.ak-tool{background:rgba(255,255,255,.94);border:1px solid #c9d1db;border-radius:8px;padding:7px 10px;cursor:pointer;color:#1d2733;font-size:14px}
.ak-tool.on{background:#2c5f8a;color:#fff;border-color:#2c5f8a}
.ak-tool.shu.on{background:#e0301e;border-color:#e0301e}
.ak-zoom{position:absolute;right:10px;bottom:10px;background:rgba(0,0,0,.45);color:#fff;font-size:12px;padding:3px 8px;border-radius:6px}
.ak-drop{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;color:#dfe6ee}
.ak-drop button{font-size:16px;padding:12px 20px;background:#2c5f8a;color:#fff;border:0;border-radius:8px;cursor:pointer;font-weight:700}

/* 一覧・写真バンドの断面サムネイル */
.ak-strip{display:flex;flex-wrap:wrap;gap:6px;align-items:stretch}
.ak-card{width:96px;border:1px solid #e3b4ae;border-radius:6px;overflow:hidden;background:#fff;cursor:pointer;flex:none}
.ak-card img{width:96px;height:64px;object-fit:cover;display:block;background:#dde3ea}
.ak-card span{display:block;font-size:11px;font-weight:700;color:#c4200f;padding:2px 5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ak-add{width:96px;min-height:84px;border:2px dashed #e0301e;border-radius:6px;background:#fff;color:#c4200f;font-weight:700;font-size:12px;cursor:pointer;flex:none}
.ak-area{padding:10px;border-top:1px solid #d0dde8;margin-top:6px}
.ak-area-title{font-size:12px;font-weight:bold;color:#c4200f;margin-bottom:8px}
.pb-secs{flex:none;background:#fff;border:1px solid #f0c9c3;border-radius:6px;padding:6px}
.pb-inline{display:flex;flex-direction:column;gap:6px}
.pb-inline-head{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.pb-inline-head .ttl{font-size:14px;color:#c4200f;font-weight:700}
.pb-inline-head .sec{border:1px solid #e3b4ae;background:#fff;color:#c4200f;border-radius:16px;padding:5px 12px;font-size:13px;font-weight:700;cursor:pointer}
.pb-inline-head .sec.on{background:#e0301e;border-color:#e0301e;color:#fff}
.pb-inline-head .sec.add{border-style:dashed}
.pb-inline-head .msg{font-size:13px;color:#334;margin-left:4px;flex:1;min-width:160px}
.pb-inline-head .msg b{color:#c4200f}
.pb-inline-head .tool{border:1px solid #cfe0ee;background:#fff;color:#2c5f8a;border-radius:6px;padding:6px 10px;font-size:13px;font-weight:700;cursor:pointer}
.pb-inline-head .tool:disabled{opacity:.4}
.pb-row.ak-inline{background:#2b3440;display:block;overflow:hidden}
.pb-row.ak-inline canvas{display:block;touch-action:none;cursor:crosshair}
.pb-secs{border:none;background:transparent;padding:0}
.pb-secs .ak-card{width:168px}.pb-secs .ak-card img{width:168px;height:112px}.pb-secs .ak-card span{font-size:13px;padding:4px 6px}
.pb-secs .ak-add{width:168px;min-height:140px;font-size:14px}
.pb-secs .pk-title{font-size:11px;color:#c4200f;margin-bottom:5px;font-weight:700}
/* メモ写真ビューア */
.pv-modal{display:none;position:fixed;inset:0;z-index:1050;background:rgba(0,0,0,.9);flex-direction:column}
.pv-modal.open{display:flex}
.pv-bar{background:#1a3f60;padding:8px 10px;display:flex;gap:8px;justify-content:flex-end}
.pv-body{flex:1;overflow:auto;display:flex}
.pv-body img{margin:auto;display:block;max-width:none}
`;document.head.appendChild(st);
  document.body.insertAdjacentHTML('beforeend',`

<div class="ak-modal" id="akModal">
  <div class="ak-bar">
    <span class="ak-title" id="akTitle">断面朱書き</span>
    <span class="ak-sp"></span>
    <button class="ak-hbtn main" id="akSave">💾 保存</button>
    <button class="ak-hbtn" id="akPng">画像書き出し</button>
    <button class="ak-hbtn" id="akJson">データ書き出し</button>
    <button class="ak-hbtn" id="akClose">閉じる</button>
  </div>
  <div class="ak-edit">
    <aside class="ak-side">
      <div style="text-align:right;margin-bottom:4px"><button class="ak-btn" id="akSideClose">✕ 閉じる</button></div>
      <div class="ak-unit" id="akUnit"></div>
      <div class="ak-row2">
        <div class="ak-field"><label>断面名（SPL）</label><select id="akSection"></select></div>
        <div class="ak-field"><label>日付</label><input type="date" id="akDate"></div>
      </div>
      <div class="ak-field"><label>記録者</label><input id="akRecorder"></div>
      <div class="ak-hint" id="akFile"></div>

      <h3>層番号</h3>
      <div class="ak-hint">層を選んで写真をタップすると番号を置けます。層はこの遺構で土層台帳に入力した全層です。</div>
      <div id="akLayers" style="margin-top:6px"></div>
      <div style="display:flex;gap:6px;margin-top:6px">
        <input id="akExtraNo" placeholder="未登録の番号" style="flex:1;padding:6px 8px;border:1px solid #d5dbe3;border-radius:6px;font-size:13px">
        <button class="ak-btn" id="akExtraBtn">使う</button>
      </div>

      <h3>セクションポイント（SP）</h3>
      <div class="ak-hint">「SP」ツールで写真上のSPA→SPA′の順にタップします。将来、断面オルソ画像に重ねるときの基準になります。</div>
      <div class="ak-status" id="akSp"></div>

      <h3>写真・削除</h3>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button class="ak-btn" id="akRetake">📷 撮り直す</button>
        <button class="ak-btn" id="akRepick">🖼 選び直す</button>
        <button class="ak-btn warn" id="akDelete">この断面を削除</button>
      </div>
      <div class="ak-status" id="akStatus"></div>
    </aside>
    <section class="ak-stage" id="akStage">
      <canvas id="akCv"></canvas>
      <div class="ak-tools">
        <button class="ak-tool" id="akSideBtn" title="断面名・日付・記録者・SP・撮り直し">☰ 情報</button>
        <button class="ak-tool shu on" data-tool="solid">実線</button>
        <button class="ak-tool shu" data-tool="dashed">破線（推定）</button>
        <button class="ak-tool" data-tool="label">層番号</button>
        <button class="ak-tool" data-tool="sp">SP</button>
        <button class="ak-tool" data-tool="erase">消す</button>
        <button class="ak-tool" data-tool="pan">移動</button>
        <button class="ak-tool" id="akUndo">↶ 戻す</button>
        <button class="ak-tool" id="akRedo">↷ やり直す</button>
        <button class="ak-tool" id="akFit">全体表示</button>
        <button class="ak-tool" id="akPenOnly" title="オンにするとペンだけで描き、指は移動・拡大に使います">ペンのみ：自動</button>
      </div>
      <div class="ak-drop" id="akDrop">
        <div>断面の写真を撮るか、選んでください</div>
        <div style="display:flex;gap:10px"><button id="akPickCam">📷 撮影</button><button id="akPickLib">🖼 選択</button></div>
        <div class="ak-hint" style="color:#b9c4d0">できるだけ断面の正面から撮ると、朱書きが分かりやすくなります。</div>
      </div>
      <div class="ak-chipbar" id="akChipbar"></div>
      <div class="ak-zoom" id="akZoomTag"></div>
    </section>
  </div>
</div>
<input type="file" id="akFileCam" accept="image/*" capture="environment" style="display:none">
<input type="file" id="akFileLib" accept="image/*" style="display:none">

`);
})();
window.AK=(()=>{
  // ページごとの違い（標準の土層台帳／江戸）は AK_CONFIG で差し替える。既定は標準の土層台帳。
  const C=Object.assign({
    unitKey:u=>{const c=u.ikoType+String(u.ikoNum||'').padStart(2,'0');const f=(u.futai||'').trim();return f?`${c}__${f}`:c;},
    unitLabel:u=>u.ikoType+String(u.ikoNum||'').padStart(2,'0')+((u.futai||'').trim()),
    featureName:u=>{   // PIX4Dcatch作業記録台帳に合わせ桁そろえなし（SD03→SD3）
      const n=parseInt(u.ikoNum,10);let s=(u.ikoType||'')+(isNaN(n)?(u.ikoNum||''):n);
      const f=(u.futai||'').trim(); if(f&&/^[A-Za-z0-9-]+$/.test(f)) s+=f;   // 英数字の付帯施設のみ付ける
      return s;
    },
    unitFields:u=>({ikoType:u.ikoType,ikoNum:String(u.ikoNum||'').padStart(2,'0'),futai:(u.futai||'').trim()}),
    unitReady:u=>!!(u&&u.ikoType&&u.ikoNum),
    sectionNames:()=>MASTERS.spl.filter(v=>v!==''),
    layersFor:sec=>{
      const key=C.unitKey(sec), seen=new Map();
      records.forEach(r=>{
        if(C.unitKey({ikoType:r.ikoType,ikoNum:r.ikoNum,futai:r.futai})!==key||!r.soban)return;
        const note=r.allText||[r.colorName&&r.colorName+'色',r.doshu].filter(Boolean).join('');
        if(!seen.has(r.soban))seen.set(r.soban,{no:String(r.soban),note});
      });
      return [...seen.values()].sort((a,b)=>(parseInt(a.no)||0)-(parseInt(b.no)||0));
    },
    currentUnit:()=>({ikoType:_d('ikoType').value,ikoNum:_d('ikoNum').value,futai:_d('futai').value}),
    onChange:()=>{if(typeof refreshPhotoPanel==='function')refreshPhotoPanel();if(typeof renderList==='function')renderList();}
  },window.AK_CONFIG||{});
  const SHU='#e0301e', STORE='sections';
  const g=id=>document.getElementById(id);
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  let list=[];                     // 全断面（写真Blob込み）
  const thumbUrls=new Map();       // id -> {t:updatedAt,url}
  let rec=null,img=null,ann=null,undoSt=[],redoSt=[],dirty=false;
  let tool='solid',curLayer=null,extraNos=[],penOnly='auto',sawPen=false;
  const view={s:1,tx:0,ty:0};
  const cv=g('akCv'),ctx=cv.getContext('2d');

  /* ---------- 識別子 ---------- */
  const pad2=n=>String(n||'').padStart(2,'0');
  function unitKeyOf(u){return C.unitKey(u);}
  function unitLabel(u){return C.unitLabel(u);}
  function featureName(u){return C.featureName(u);}
  function sectionId(r){return `${featureName(r)}_S_S${r.section||''}`;}

  /* ---------- DB ---------- */
  let _akdb=null;
  function akDB(){   // 土層台帳のデータベース（dosodaicho）の sections ストア。標準・江戸のどちらのページからも使う
    if(_akdb)return Promise.resolve(_akdb);
    return new Promise((res,rej)=>{const r=indexedDB.open('dosodaicho',2);
      r.onupgradeneeded=()=>{const db=r.result;if(!db.objectStoreNames.contains('data'))db.createObjectStore('data');if(!db.objectStoreNames.contains('sections'))db.createObjectStore('sections',{keyPath:'id'});};
      r.onsuccess=()=>{_akdb=r.result;res(_akdb);};r.onerror=()=>rej(r.error);});
  }
  async function store(mode){const db=await akDB();const t=db.transaction(STORE,mode);return {t,s:t.objectStore(STORE)};}
  async function dbAll(){const {s}=await store('readonly');return new Promise((res,rej)=>{const q=s.getAll();q.onsuccess=()=>res(q.result||[]);q.onerror=()=>rej(q.error);});}
  async function dbPut(v){const {t,s}=await store('readwrite');s.put(v);return new Promise((res,rej)=>{t.oncomplete=()=>res();t.onerror=()=>rej(t.error);});}
  async function dbDel(id){const {t,s}=await store('readwrite');s.delete(id);return new Promise((res,rej)=>{t.oncomplete=()=>res();t.onerror=()=>rej(t.error);});}
  async function dbClear(){const {t,s}=await store('readwrite');s.clear();return new Promise((res,rej)=>{t.oncomplete=()=>res();t.onerror=()=>rej(t.error);});}

  async function load(){ try{ list=await dbAll(); }catch(e){ console.warn('朱書きの読込エラー',e); list=[]; } }
  function forUnit(key){return list.filter(s=>s.unitKey===key).sort((a,b)=>(a.section||'').localeCompare(b.section||'')||a.updatedAt-b.updatedAt);}
  function sig(key){return forUnit(key).map(s=>s.id+':'+s.updatedAt).join(',');}
  function thumbURL(s){
    if(!s.thumb)return '';
    const c=thumbUrls.get(s.id); if(c&&c.t===s.updatedAt)return c.url;
    if(c)URL.revokeObjectURL(c.url);
    const url=URL.createObjectURL(s.thumb); thumbUrls.set(s.id,{t:s.updatedAt,url}); return url;
  }

  /* ---------- 層（土層台帳から） ---------- */
  function layersFor(u){return C.layersFor(u)||[];}

  /* ---------- 共通 ---------- */
  const newId=()=>'S'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const today=()=>{const d=new Date();return `${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;};
  const emptyAnn=()=>({strokes:[],labels:[],sp:{A:null,B:null}});
  const snap=()=>JSON.stringify(ann);
  let saveTimer=null;
  function setDirty(){   // 変更したら少し待って自動保存（確認ダイアログは出さない）
    dirty=true;clearTimeout(saveTimer);
    if(rec&&rec.photo){g('akStatus').innerHTML='<span class="ak-ng">保存中…</span>';saveTimer=setTimeout(()=>saveNow(),800);}
  }
  function pushUndo(){undoSt.push(snap());if(undoSt.length>100)undoSt.shift();redoSt=[];setDirty();}
  const lsGet=k=>{try{return localStorage.getItem(k);}catch(_){return null;}};
  const lsSet=(k,v)=>{try{localStorage.setItem(k,v);}catch(_){}};
  async function blobToImage(blob){
    if(window.createImageBitmap){try{return await createImageBitmap(blob,{imageOrientation:'from-image'});}catch(_){}}
    return new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=URL.createObjectURL(blob);});
  }
  async function downscale(file,maxSide){
    const im=await blobToImage(file);const k=Math.min(1,maxSide/Math.max(im.width,im.height));
    const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
    c.getContext('2d').drawImage(im,0,0,c.width,c.height);
    return new Promise(r=>c.toBlob(r,'image/jpeg',0.9));
  }
  function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1500);}

  /* ---------- 描画 ---------- */
  const lwFor=(W,H)=>Math.max(2,Math.max(W,H)/450);
  function roundRect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  function drawAnn(c,a,W,H,minLabel){   // minLabel：小さく表示するとき層番号の最小の大きさ（写真の画素）   // c は写真の画素座標に変換済み
    const w=lwFor(W,H);
    for(const st of a.strokes){
      if(st.pts.length<2)continue;
      c.save();c.strokeStyle=SHU;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';
      if(st.style==='dashed')c.setLineDash([w*3.2,w*2.6]);
      c.beginPath();c.moveTo(st.pts[0][0],st.pts[0][1]);for(let i=1;i<st.pts.length;i++)c.lineTo(st.pts[i][0],st.pts[i][1]);c.stroke();c.restore();
    }
    const fs=w*7.5, fl=Math.max(w*4.8,minLabel||0);   // fl：層番号の文字（小さめ）
    for(const L of a.labels){
      c.save();c.font=`bold ${fl}px sans-serif`;c.textAlign='center';c.textBaseline='middle';
      const tw=Math.max(c.measureText(L.no).width+fl*0.6,fl*1.35);
      c.fillStyle='rgba(255,255,255,.9)';c.strokeStyle=SHU;c.lineWidth=w*0.6;
      roundRect(c,L.x-tw/2,L.y-fl*0.68,tw,fl*1.36,fl*0.68);c.fill();c.stroke();
      c.fillStyle='#c4200f';c.fillText(L.no,L.x,L.y+fl*0.04);c.restore();
    }
    for(const [k,lab] of [['A','SPA'],['B','SPA′']]){
      const p=a.sp[k];if(!p)continue;const r=w*3.2;
      c.save();c.strokeStyle='#1d5fd6';c.lineWidth=w*0.9;
      c.beginPath();c.arc(p[0],p[1],r,0,Math.PI*2);c.stroke();
      c.beginPath();c.moveTo(p[0]-r*1.6,p[1]);c.lineTo(p[0]+r*1.6,p[1]);c.moveTo(p[0],p[1]-r*1.6);c.lineTo(p[0],p[1]+r*1.6);c.stroke();
      c.font=`bold ${fs*0.8}px sans-serif`;c.fillStyle='#1d5fd6';c.textBaseline='bottom';
      c.lineWidth=w*1.6;c.strokeStyle='rgba(255,255,255,.9)';c.strokeText(lab,p[0]+r*1.2,p[1]-r*1.2);c.fillText(lab,p[0]+r*1.2,p[1]-r*1.2);
      c.restore();
    }
  }
  let live=null;
  function draw(){
    const d=window.devicePixelRatio||1;
    ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);
    if(!img){g('akZoomTag').textContent='';return;}
    ctx.setTransform(d*view.s,0,0,d*view.s,d*view.tx,d*view.ty);
    ctx.drawImage(img,0,0);drawAnn(ctx,ann,img.width,img.height);
    if(live&&live.pts.length>1){
      const w=lwFor(img.width,img.height);
      ctx.save();ctx.strokeStyle=SHU;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';
      if(live.style==='dashed')ctx.setLineDash([w*3.2,w*2.6]);
      ctx.beginPath();ctx.moveTo(live.pts[0][0],live.pts[0][1]);for(const p of live.pts.slice(1))ctx.lineTo(p[0],p[1]);ctx.stroke();ctx.restore();
    }
    g('akZoomTag').textContent=Math.round(view.s*100)+'%';
  }
  function resize(){const r=g('akStage').getBoundingClientRect(),d=window.devicePixelRatio||1;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);draw();}
  function fit(){
    if(!img){draw();return;}
    const r=g('akStage').getBoundingClientRect(),pad=16,top=g('akStage').querySelector('.ak-tools').offsetHeight+16;
    const s=Math.min((r.width-pad*2)/img.width,(r.height-top-pad)/img.height);
    view.s=s;view.tx=(r.width-img.width*s)/2;view.ty=top+((r.height-top-pad)-img.height*s)/2;draw();
  }
  window.addEventListener('resize',()=>{if(g('akModal').classList.contains('open')){resize();fit();}});
  const toImg=(px,py)=>[(px-view.tx)/view.s,(py-view.ty)/view.s];

  /* ---------- 画面 ---------- */
  function renderSide(){
    const u=rec;
    g('akUnit').textContent=`${unitLabel(u)}　${rec.section?rec.section+'断面':''}`;
    g('akTitle').textContent=`断面朱書き　${sectionId(rec)}`;
    g('akFile').textContent='断面ID・書き出し名：'+sectionId(rec)+'_shugaki';
    const sel=g('akSection');
    const opts=C.sectionNames().slice();
    if(rec.section&&!opts.includes(rec.section))opts.unshift(rec.section);
    const used=new Set(forUnit(rec.unitKey).filter(s=>s.id!==rec.id).map(s=>s.section));
    sel.innerHTML=opts.map(v=>`<option value="${esc(v)}"${v===rec.section?' selected':''}>${esc(v)}${used.has(v)?'（使用済み）':''}</option>`).join('');
    renderLayers();updateSp();
  }
  function renderLayers(){
    const lays=layersFor(rec);
    const nos=lays.map(L=>L.no);
    ann.labels.forEach(L=>{if(!nos.includes(L.no)&&!extraNos.includes(L.no))extraNos.push(L.no);});
    const all=[...lays,...extraNos.filter(n=>!nos.includes(n)).map(n=>({no:n,note:'（土層台帳に未登録）'}))];
    if(!all.some(L=>L.no===curLayer))curLayer=all.length?all[0].no:null;
    g('akLayers').innerHTML=all.length?all.map(L=>`<div class="ak-lay${L.no===curLayer?' on':''}" data-no="${esc(L.no)}"><span class="ak-chip">${esc(L.no)}</span><span class="ak-note">${esc(L.note)}</span></div>`).join('')
      :'<div class="ak-hint" style="color:#b26a00">この遺構の層はまだ土層台帳にありません。下の欄で番号を使うか、先に層を入力してください。</div>';
    g('akLayers').querySelectorAll('.ak-lay').forEach(el=>el.onclick=()=>{curLayer=el.dataset.no;setTool('label');renderLayers();});
    // 写真の上に出す層番号の選択（「層番号」ツールのとき）
    g('akChipbar').innerHTML=all.length?'<span class="lbl">層番号</span>'+all.map(L=>`<button class="cb${L.no===curLayer?' on':''}" data-no="${esc(L.no)}">${esc(L.no)}</button>`).join('')
      :'<span class="lbl">層がまだありません（☰ 情報 から番号を追加できます）</span>';
    g('akChipbar').querySelectorAll('.cb').forEach(b=>b.onclick=()=>{curLayer=b.dataset.no;renderLayers();});
  }
  function updateSp(){
    const a=ann.sp.A,b=ann.sp.B;
    g('akSp').innerHTML=`SPA：${a?'<span class="ak-ok">指定済み</span>':'<span class="ak-ng">未指定</span>'}　SPA′：${b?'<span class="ak-ok">指定済み</span>':'<span class="ak-ng">未指定</span>'}`;
  }
  function setTool(t){tool=t;document.querySelectorAll('.ak-tool[data-tool]').forEach(b=>b.classList.toggle('on',b.dataset.tool===t));g('akChipbar').classList.toggle('show',t==='label');}
  const sideOpen=v=>g('akModal').classList.toggle('side-open',v);
  g('akSideBtn').onclick=()=>sideOpen(!g('akModal').classList.contains('side-open'));
  g('akSideClose').onclick=()=>sideOpen(false);

  async function openRec(r,opt){
    rec=r;ann=r.ann?JSON.parse(JSON.stringify(r.ann)):emptyAnn();undoSt=[];redoSt=[];extraNos=[];dirty=false;live=null;
    g('akDate').value=r.date||today();g('akRecorder').value=r.recorder||'';
    img=r.photo?await blobToImage(r.photo):null;
    if(!g('akModal').classList.contains('open'))BackNav.push(onBack);
    g('akModal').classList.add('open');g('akModal').classList.remove('side-open');
    renderSide();
    g('akDrop').style.display=img?'none':'flex';
    g('akStatus').innerHTML=r.updatedAt?'<span class="ak-ok">保存済み</span>':'';
    setTool('solid');
    if(opt&&opt.no){if(!layersFor(rec).some(L=>L.no===opt.no)&&!extraNos.includes(opt.no))extraNos.push(opt.no);curLayer=opt.no;renderLayers();setTool('label');}
    requestAnimationFrame(()=>{resize();fit();});
  }
  function open(id,opt){const s=list.find(x=>x.id===id);if(s)openRec(s,opt);}
  function newFor(u,viaCamera){
    if(!C.unitReady(u)){alert('先に遺構を選んでください');return;}
    const key=unitKeyOf(u);
    const used=new Set(forUnit(key).map(s=>s.section));
    const section=u.section||C.sectionNames().find(v=>!used.has(v))||'A';
    const last=JSON.parse(lsGet('akagaki.last')||'{}');
    openRec({id:newId(),unitKey:key,...C.unitFields(u),section,
      recorder:last.recorder||'',date:today(),site:(g('genbaName')?.value||'').trim(),photo:null,thumb:null,ann:emptyAnn(),updatedAt:0});
    if(viaCamera)g('akFileCam').click();   // 専用撮影：そのままカメラを開く
  }
  function newFromInput(){
    newFor(C.currentUnit(),true);
  }
  function hide(){clearTimeout(saveTimer);g('akModal').classList.remove('open');rec=null;img=null;dirty=false;}
  async function flush(){if(dirty&&rec&&rec.photo)await saveNow();}
  async function close(){await flush();BackNav.done();hide();}
  async function onBack(){await flush();hide();}   // 端末の「戻る」
  // アプリを閉じる・画面を切り替えるときも保存しておく
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush();});

  /* ---------- 写真 ---------- */
  async function onFile(e){
    const f=e.target.files[0];e.target.value='';if(!f||!rec)return;
    const blob=await downscale(f,3200);
    rec.photo=blob;img=await blobToImage(blob);
    pushUndo();ann.strokes=[];ann.labels=[];ann.sp={A:null,B:null};
    g('akDrop').style.display='none';updateSp();fit();
  }
  g('akFileCam').onchange=onFile;g('akFileLib').onchange=onFile;
  g('akPickCam').onclick=()=>g('akFileCam').click();
  g('akPickLib').onclick=()=>g('akFileLib').click();
  const confirmReplace=async()=>!img||await UI.confirm('写真を替えると、描いた朱書きは消えます。よろしいですか？',{okText:'替える',danger:true});
  g('akRetake').onclick=async()=>{if(await confirmReplace())g('akFileCam').click();};
  g('akRepick').onclick=async()=>{if(await confirmReplace())g('akFileLib').click();};

  /* ---------- 入力欄 ---------- */
  g('akSection').onchange=()=>{rec.section=g('akSection').value;setDirty();renderSide();};
  g('akDate').oninput=()=>{rec.date=g('akDate').value;setDirty();};
  g('akRecorder').oninput=()=>{rec.recorder=g('akRecorder').value;setDirty();};
  g('akExtraBtn').onclick=()=>{const v=g('akExtraNo').value.trim();if(!v)return;if(!extraNos.includes(v))extraNos.push(v);curLayer=v;g('akExtraNo').value='';setTool('label');renderLayers();};

  /* ---------- ツール ---------- */
  document.querySelectorAll('.ak-tool[data-tool]').forEach(b=>b.onclick=()=>setTool(b.dataset.tool));
  g('akPenOnly').onclick=()=>{penOnly=penOnly==='auto'?'on':penOnly==='on'?'off':'auto';g('akPenOnly').textContent='ペンのみ：'+({auto:'自動',on:'オン',off:'オフ'})[penOnly];};
  const penOnlyActive=()=>penOnly==='on'||(penOnly==='auto'&&sawPen);
  function undo(){if(!undoSt.length)return;redoSt.push(snap());ann=JSON.parse(undoSt.pop());updateSp();setDirty();draw();}
  function redo(){if(!redoSt.length)return;undoSt.push(snap());ann=JSON.parse(redoSt.pop());updateSp();setDirty();draw();}
  g('akUndo').onclick=undo;g('akRedo').onclick=redo;g('akFit').onclick=fit;

  /* ---------- ポインタ ---------- */
  const pointers=new Map();let gesture=null,panStart=null,penErasing=false;
  cv.addEventListener('contextmenu',e=>e.preventDefault());
  cv.addEventListener('pointerdown',e=>{
    if(!img)return;
    if(g('akModal').classList.contains('side-open')){g('akModal').classList.remove('side-open');return;}  // 情報欄を閉じるだけ
    if(e.pointerType==='pen')sawPen=true;
    try{cv.setPointerCapture(e.pointerId);}catch(_){}
    pointers.set(e.pointerId,{x:e.offsetX,y:e.offsetY});
    if(pointers.size===2){live=null;startGesture();return;}
    const drawsWithThis=!(penOnlyActive()&&e.pointerType==='touch');
    if(tool==='pan'||!drawsWithThis){panStart={x:e.offsetX,y:e.offsetY,tx:view.tx,ty:view.ty};return;}
    // ペンのサイドボタン（S Penなど）を押しながら、またはペンの消しゴム端で触れると「消す」
    if(e.pointerType==='pen'&&(e.buttons&(2|32))){penErasing=true;eraseAt(e.offsetX,e.offsetY);return;}
    const [ix,iy]=toImg(e.offsetX,e.offsetY);
    if(tool==='solid'||tool==='dashed'){live={style:tool,pts:[[ix,iy]]};}
    else if(tool==='label'){if(!curLayer){alert('先に層を選んでください');return;}pushUndo();ann.labels.push({no:curLayer,x:+ix.toFixed(1),y:+iy.toFixed(1)});draw();}
    else if(tool==='sp'){pushUndo();const p=[+ix.toFixed(1),+iy.toFixed(1)];if(!ann.sp.A||ann.sp.B){ann.sp.A=p;ann.sp.B=null;}else ann.sp.B=p;updateSp();draw();}
    else if(tool==='erase'){eraseAt(e.offsetX,e.offsetY);}
  });
  cv.addEventListener('pointermove',e=>{
    if(!pointers.has(e.pointerId))return;
    pointers.set(e.pointerId,{x:e.offsetX,y:e.offsetY});
    if(gesture){moveGesture();return;}
    if(panStart){view.tx=panStart.tx+(e.offsetX-panStart.x);view.ty=panStart.ty+(e.offsetY-panStart.y);draw();return;}
    if(live){
      let evs=e.getCoalescedEvents?e.getCoalescedEvents():[];if(!evs||!evs.length)evs=[e];
      for(const ev of evs){const [ix,iy]=toImg(ev.offsetX,ev.offsetY);const l=live.pts[live.pts.length-1];if(Math.hypot(ix-l[0],iy-l[1])*view.s>1.5)live.pts.push([ix,iy]);}
      draw();
    }
    if((tool==='erase'&&e.buttons)||penErasing)eraseAt(e.offsetX,e.offsetY);
  });
  function endPointer(e){
    pointers.delete(e.pointerId);penErasing=false;
    if(gesture&&pointers.size<2){gesture=null;panStart=null;return;}
    if(live){if(live.pts.length>1){pushUndo();ann.strokes.push({style:live.style,pts:simplify(live.pts,0.6/view.s)});}live=null;draw();}
    panStart=null;
  }
  cv.addEventListener('pointerup',endPointer);cv.addEventListener('pointercancel',endPointer);
  cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.offsetX,e.offsetY,Math.exp(-e.deltaY*0.0015));},{passive:false});
  function zoomAt(px,py,k){const ns=Math.min(20,Math.max(0.02,view.s*k));k=ns/view.s;view.tx=px-(px-view.tx)*k;view.ty=py-(py-view.ty)*k;view.s=ns;draw();}
  function startGesture(){const [a,b]=[...pointers.values()];gesture={d:Math.hypot(a.x-b.x,a.y-b.y),cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,s:view.s,tx:view.tx,ty:view.ty};}
  function moveGesture(){
    const [a,b]=[...pointers.values()];const d=Math.hypot(a.x-b.x,a.y-b.y),cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;
    const ns=Math.min(20,Math.max(0.02,gesture.s*d/gesture.d)),k=ns/gesture.s;
    view.s=ns;view.tx=cx-(gesture.cx-gesture.tx)*k;view.ty=cy-(gesture.cy-gesture.ty)*k;draw();
  }
  function segDist(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((x-a[0])*dx+(y-a[1])*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy);}
  function eraseAt(px,py){
    const [ix,iy]=toImg(px,py),r=14/view.s;let hit=false;
    const li=ann.labels.findIndex(L=>Math.hypot(L.x-ix,L.y-iy)<r*2.2);
    if(li>=0){pushUndo();ann.labels.splice(li,1);hit=true;}
    else{const si=ann.strokes.findIndex(st=>st.pts.some((p,i)=>i>0&&segDist(ix,iy,st.pts[i-1],p)<r));if(si>=0){pushUndo();ann.strokes.splice(si,1);hit=true;}}
    if(!hit){for(const k of ['A','B']){const p=ann.sp[k];if(p&&Math.hypot(p[0]-ix,p[1]-iy)<r*2){pushUndo();ann.sp[k]=null;updateSp();hit=true;}}}
    if(hit)draw();
  }
  function simplify(pts,eps){   // Ramer–Douglas–Peucker
    const fx=p=>[+p[0].toFixed(1),+p[1].toFixed(1)];
    if(pts.length<3)return pts.map(fx);
    const keep=new Uint8Array(pts.length);keep[0]=keep[pts.length-1]=1;const st=[[0,pts.length-1]];
    while(st.length){const [s,e]=st.pop();let md=0,mi=-1;for(let i=s+1;i<e;i++){const d=segDist(pts[i][0],pts[i][1],pts[s],pts[e]);if(d>md){md=d;mi=i;}}if(md>eps){keep[mi]=1;st.push([s,mi],[mi,e]);}}
    return pts.filter((_,i)=>keep[i]).map(fx);
  }
  document.addEventListener('keydown',e=>{
    if(!g('akModal').classList.contains('open')||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?redo():undo();}
  });

  /* ---------- 保存・削除 ---------- */
  function makeThumb(im,a){
    const k=360/Math.max(im.width,im.height);
    const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
    const x=c.getContext('2d');x.setTransform(k,0,0,k,0,0);x.drawImage(im,0,0);drawAnn(x,a,im.width,im.height);
    return new Promise(r=>c.toBlob(r,'image/jpeg',0.8));
  }
  async function saveNow(){
    clearTimeout(saveTimer);saveTimer=null;
    if(!rec||!rec.photo||!img)return false;
    const r=rec,im=img,aStr=snap();
    r.ann=JSON.parse(aStr);r.date=g('akDate').value;r.recorder=g('akRecorder').value.trim();
    if(!r.site)r.site=(g('genbaName')?.value||'').trim();
    r.sectionId=sectionId(r);r.photoSize={w:im.width,h:im.height};
    r.thumb=await makeThumb(im,r.ann);r.updatedAt=Date.now();
    try{await dbPut(r);}catch(e){if(rec===r)g('akStatus').innerHTML='<span class="ak-ng">保存できませんでした</span>';return false;}
    const i=list.findIndex(s=>s.id===r.id);if(i>=0)list[i]=r;else list.push(r);
    lsSet('akagaki.last',JSON.stringify({recorder:r.recorder}));
    if(rec===r&&snap()===aStr){dirty=false;g('akStatus').innerHTML='<span class="ak-ok">保存しました（自動）</span>';}
    refreshOutside();
    return true;
  }
  g('akSave').onclick=async()=>{
    if(!rec.photo){alert('先に写真を撮ってください');return;}
    if(await saveNow())alert('保存しました');
  };
  g('akDelete').onclick=async()=>{
    if(!(await UI.confirm('この断面の朱書きを削除しますか？（元に戻せません）',{okText:'削除',danger:true})))return;
    clearTimeout(saveTimer);
    if(list.some(s=>s.id===rec.id)){await dbDel(rec.id);list=list.filter(s=>s.id!==rec.id);}
    dirty=false;BackNav.done();hide();refreshOutside();
  };
  g('akClose').onclick=close;
  function refreshOutside(){C.onChange();}

  /* ---------- 書き出し ---------- */
  function fitText(x,t,maxW){if(x.measureText(t).width<=maxW)return t;while(t.length&&x.measureText(t+'…').width>maxW)t=t.slice(0,-1);return t+'…';}
  g('akPng').onclick=async()=>{
    if(!img){alert('写真がありません');return;}
    const W=img.width,H=img.height,u=Math.max(W,H)/1000;
    const head=Math.round(70*u),rowH=Math.round(30*u);
    const usedNos=new Set(ann.labels.map(L=>L.no));
    const lays=layersFor(rec).filter(L=>usedNos.size===0||usedNos.has(L.no));
    const tableH=lays.length?Math.round(18*u)+rowH*(lays.length+1):0;
    const c=document.createElement('canvas');c.width=W;c.height=head+H+tableH+Math.round(16*u);
    const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);
    x.fillStyle='#2c5f8a';x.fillRect(0,0,W,head);
    x.fillStyle='#fff';x.textBaseline='middle';x.font=`bold ${Math.round(26*u)}px sans-serif`;
    x.fillText(`${unitLabel(rec)} ${rec.section?rec.section+'断面':''}　朱書き　（${sectionId(rec)}）`,20*u,head*0.38);
    x.font=`${Math.round(17*u)}px sans-serif`;
    x.fillText(`${rec.site||(g('genbaName')?.value||'')}　${g('akDate').value||''}　記録者：${g('akRecorder').value||''}`,20*u,head*0.76);
    x.save();x.translate(0,head);x.drawImage(img,0,0);drawAnn(x,ann,W,H);x.restore();
    if(lays.length){
      let y=head+H+Math.round(18*u);x.textBaseline='middle';
      x.fillStyle='#e8edf3';x.fillRect(20*u,y,W-40*u,rowH);
      x.fillStyle='#1d2733';x.font=`bold ${Math.round(16*u)}px sans-serif`;
      x.fillText('層',30*u,y+rowH/2);x.fillText('土層台帳の記載',110*u,y+rowH/2);y+=rowH;
      x.font=`${Math.round(16*u)}px sans-serif`;
      for(const L of lays){
        x.strokeStyle='#d5dbe3';x.beginPath();x.moveTo(20*u,y+rowH);x.lineTo(W-20*u,y+rowH);x.stroke();
        x.fillStyle='#c4200f';x.fillText(L.no,30*u,y+rowH/2);
        x.fillStyle='#1d2733';x.fillText(fitText(x,L.note||'',W-140*u),110*u,y+rowH/2);y+=rowH;
      }
    }
    c.toBlob(b=>download(b,sectionId(rec)+'_shugaki.png'),'image/png');
  };
  function exportObj(r,a,size){
    return {format:'danmen-akagaki/0.2',sectionId:sectionId(r),id:r.id,site:r.site||'',
      unitKey:r.unitKey,...C.unitFields(r),feature:featureName(r),section:r.section,
      recorder:r.recorder||'',date:r.date||'',photoSize:size,
      layers:layersFor(r),strokes:a.strokes,labels:a.labels,sp:a.sp,
      note:'座標は写真の画素単位（左上原点）。spは写真上のSPA・SPA′の位置。layersは土層台帳の層番と記載文。'};
  }
  g('akJson').onclick=()=>{
    rec.date=g('akDate').value;rec.recorder=g('akRecorder').value.trim();
    download(new Blob([JSON.stringify(exportObj(rec,ann,img?{w:img.width,h:img.height}:null),null,1)],{type:'application/json'}),sectionId(rec)+'_shugaki.json');
  };

  /* ---------- 注記表用の合成画像 ---------- */
  async function compositeURL(s,maxSide){
    if(!s.photo)return '';
    const im=await blobToImage(s.photo);const k=Math.min(1,maxSide/Math.max(im.width,im.height));
    const c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);
    const x=c.getContext('2d');x.setTransform(k,0,0,k,0,0);x.drawImage(im,0,0);drawAnn(x,s.ann||emptyAnn(),im.width,im.height);
    return c.toDataURL('image/jpeg',0.85);
  }

  /* ---------- JSONバックアップ ---------- */
  const blobToDataURL=b=>new Promise((res,rej)=>{if(!b)return res(null);const r=new FileReader();r.onload=()=>res(r.result);r.onerror=()=>rej(r.error);r.readAsDataURL(b);});
  function dataURLToBlob(u){
    if(!u)return null;const [h,d]=u.split(',');const mime=(h.match(/data:([^;]+)/)||[])[1]||'image/jpeg';
    const bin=atob(d);const a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:mime});
  }
  // pred を渡すと、その条件に合う断面だけを書き出し・置き換え・削除する（標準と江戸で互いの朱書きに触らないため）
  async function exportAll(pred){
    const out=[];for(const s of list.filter(pred||(()=>true))){out.push({...s,photo:await blobToDataURL(s.photo),thumb:await blobToDataURL(s.thumb)});}return out;
  }
  async function clearAll(pred){
    if(!pred){await dbClear();list=[];return;}
    for(const s of list.filter(pred))await dbDel(s.id);
    list=list.filter(s=>!pred(s));
  }
  async function importAll(arr,pred){
    await clearAll(pred);
    for(const s of arr){if(pred&&!pred(s))continue;const v={...s,photo:dataURLToBlob(s.photo),thumb:dataURLToBlob(s.thumb)};await dbPut(v);list.push(v);}
  }

  /* ---------- 一覧タブ用 ---------- */
  function listArea(key,u){
    const area=document.createElement('div');area.className='ak-area';
    const secs=forUnit(key).filter(s=>!u.section||s.section===u.section);
    area.innerHTML=`<div class="ak-area-title">🖍 断面朱書き（${secs.length}）</div>`;
    const strip=document.createElement('div');strip.className='ak-strip';
    secs.forEach(s=>{const c=document.createElement('div');c.className='ak-card';c.innerHTML=`<img src="${thumbURL(s)}" alt=""><span>${esc(s.section)}断面　${esc(sectionId(s))}</span>`;c.onclick=()=>open(s.id);strip.appendChild(c);});
    const add=document.createElement('button');add.className='ak-add';add.textContent='＋ 断面朱書き（撮影）';add.onclick=()=>newFor(u,true);strip.appendChild(add);
    area.appendChild(strip);return area;
  }
  function bandStrip(code){
    const secs=forUnit(code);
    const box=document.createElement('div');box.className='pb-secs';
    box.innerHTML=`<div class="pk-title">🖍 断面朱書き（${secs.length}）</div>`;
    const strip=document.createElement('div');strip.className='ak-strip';
    secs.forEach(s=>{const c=document.createElement('div');c.className='ak-card';c.innerHTML=`<img src="${thumbURL(s)}" alt=""><span>${esc(s.section)}断面</span>`;c.onclick=()=>open(s.id);strip.appendChild(c);});
    const add=document.createElement('button');add.className='ak-add';add.textContent='＋ 断面朱書き（撮影）';add.onclick=newFromInput;strip.appendChild(add);
    box.appendChild(strip);return box;
  }

  /* ---------- 入力タブ：層を入力しながら朱書き写真に層番号を置く ---------- */
  const bmpCache=new Map();          // id -> {photo, bmp}
  const inlineSel={};                // unitKey -> 表示中の断面id
  let inlineUndo=null;               // {id, labels}
  async function bitmapFor(s){const c=bmpCache.get(s.id);if(c&&c.photo===s.photo)return c.bmp;const b=await blobToImage(s.photo);bmpCache.set(s.id,{photo:s.photo,bmp:b});return b;}
  async function saveSection(s){
    const im=await bitmapFor(s);
    s.thumb=await makeThumb(im,s.ann);s.updatedAt=Date.now();s.sectionId=sectionId(s);
    await dbPut(s);const i=list.findIndex(x=>x.id===s.id);if(i>=0)list[i]=s;else list.push(s);
  }
  function inlinePanel(code,soban){
    const secs=forUnit(code);
    const box=document.createElement('div');box.className='pb-inline';
    if(!secs.length){
      box.innerHTML=`<div class="pb-inline-head"><span class="ttl">🖍 断面朱書き</span><span class="msg">まず断面の写真を撮って、層の線を引いてください</span></div>`;
      const add=document.createElement('button');add.className='ak-add';add.style.cssText='width:auto;min-height:0;padding:14px 18px';add.textContent='＋ 断面の写真を撮る';add.onclick=newFromInput;
      box.appendChild(add);return box;
    }
    let sel=secs.find(x=>x.id===inlineSel[code])||secs[secs.length-1];inlineSel[code]=sel.id;
    const placed=sel.ann.labels.some(L=>L.no===soban);
    const head=document.createElement('div');head.className='pb-inline-head';
    head.innerHTML=`<span class="ttl">🖍</span>`+secs.map(x=>`<button class="sec${x.id===sel.id?' on':''}" data-id="${x.id}">${esc(x.section)}断面</button>`).join('')+
      `<button class="sec add">＋ 撮影</button><span class="msg">${soban?`<b>第${esc(soban)}層</b>：${placed?'配置済み（タップで移動）':'写真をタップして位置を指定'}`:'層番を入れると、写真に層番号を置けます'}</span>`+
      `<button class="tool" data-act="undo"${inlineUndo&&inlineUndo.id===sel.id?'':' disabled'}>↶ 取り消し</button><button class="tool" data-act="open">🔍 拡大して描く</button>`;
    head.querySelectorAll('.sec[data-id]').forEach(b=>b.onclick=()=>{inlineSel[code]=b.dataset.id;refreshOutside();});
    head.querySelector('.sec.add').onclick=newFromInput;
    head.querySelector('[data-act=open]').onclick=()=>open(sel.id,soban?{no:soban}:null);
    head.querySelector('[data-act=undo]').onclick=async()=>{
      if(!inlineUndo||inlineUndo.id!==sel.id)return;sel.ann.labels=inlineUndo.labels;inlineUndo=null;await saveSection(sel);refreshOutside();
    };
    box.appendChild(head);
    const row=document.createElement('div');row.className='pb-row ak-inline';
    const cvs=document.createElement('canvas');row.appendChild(cvs);box.appendChild(row);
    let tf=null;
    async function paint(){
      const bmp=await bitmapFor(sel);const d=window.devicePixelRatio||1;
      const W=row.clientWidth,H=row.clientHeight;if(!W||!H)return;
      cvs.width=Math.round(W*d);cvs.height=Math.round(H*d);cvs.style.width=W+'px';cvs.style.height=H+'px';
      const k=Math.min(W/bmp.width,H/bmp.height),ox=(W-bmp.width*k)/2,oy=(H-bmp.height*k)/2;tf={k,ox,oy,w:bmp.width,h:bmp.height};
      const c=cvs.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cvs.width,cvs.height);
      c.setTransform(k*d,0,0,k*d,ox*d,oy*d);c.drawImage(bmp,0,0);drawAnn(c,sel.ann,bmp.width,bmp.height,13/k);
      const L=sel.ann.labels.find(x=>x.no===soban);   // 今の層番を目立たせる
      if(L){const r=Math.max(lwFor(bmp.width,bmp.height)*4.8,13/k)*1.1;c.beginPath();c.arc(L.x,L.y,r,0,Math.PI*2);c.lineWidth=2/k;c.strokeStyle='#ffd400';c.stroke();}
    }
    let down=null;
    cvs.addEventListener('contextmenu',e=>e.preventDefault());
    cvs.addEventListener('pointerdown',e=>{down={x:e.offsetX,y:e.offsetY};});
    cvs.addEventListener('pointerup',async e=>{
      if(!down||!tf)return;const moved=Math.hypot(e.offsetX-down.x,e.offsetY-down.y);down=null;if(moved>12)return;
      if(!soban){alert('先に層番を入れてください');return;}
      const x=(e.offsetX-tf.ox)/tf.k,y=(e.offsetY-tf.oy)/tf.k;if(x<0||y<0||x>tf.w||y>tf.h)return;
      inlineUndo={id:sel.id,labels:JSON.parse(JSON.stringify(sel.ann.labels))};
      const L=sel.ann.labels.find(q=>q.no===soban);
      if(L){L.x=+x.toFixed(1);L.y=+y.toFixed(1);}else sel.ann.labels.push({no:soban,x:+x.toFixed(1),y:+y.toFixed(1)});
      await saveSection(sel);refreshOutside();
    });
    if(window.ResizeObserver){const ro=new ResizeObserver(()=>paint());ro.observe(row);}else setTimeout(paint,0);
    return box;
  }

  return {load,forUnit,sig,open,inlinePanel,newFor,newFromInput,listArea,bandStrip,compositeURL,exportAll,importAll,clearAll,sectionId};
})();
window.addEventListener('load',()=>{AK.load().then(()=>(window.AK_CONFIG&&window.AK_CONFIG.onLoad?window.AK_CONFIG.onLoad():(typeof refreshPhotoPanel==='function'&&refreshPhotoPanel(),typeof renderList==='function'&&renderList())));});
