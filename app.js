{

/* ===== 行程資料（要改行程只改這一段） =====
   類型 type：food 吃 / sight 逛 / stay 住 / move 移動 / misc 其他
   交通 how：bus 遊覽車 / walk 步行 / cable 纜車 / fly 飛機
   must 必去、free 自理、map 自訂地圖搜尋字 */
const DAYS=[
 {date:"2027-01-16",wd:"六",title:"出發！定山溪溫泉之夜",area:"札幌",
  meals:["溫暖的家","機上簡餐","飯店自助餐"],
  note:"班機若延誤，晚餐改發每人 ¥2,000 代金。",stops:[
  {t:"12:30",name:"桃園機場出發",type:"move",how:"fly",note:"酷航，午餐吃機上簡餐"},
  {t:"17:20",name:"抵達新千歲機場",type:"move",how:"fly"},
  {t:"18:00",name:"前往定山溪（約 66km）",type:"move",how:"bus"},
  {t:"晚上",name:"定山溪鹿之湯溫泉飯店",type:"stay",how:"bus",map:"定山渓鹿の湯",note:"晚餐飯店自助餐，第一晚泡溫泉"}]},

 {date:"2027-01-17",wd:"日",title:"小樽運河＋天狗山纜車",area:"小樽",
  meals:["飯店早餐","壽司或定食（¥2,000）","飯店自助餐"],
  note:"下午從小樽往十勝要開約 186km，車程很長。",stops:[
  {t:"上午",name:"定山泉源公園足湯",type:"sight",how:"walk",map:"定山源泉公園",note:"泡腳，順便找可愛的河童雕像"},
  {t:"上午",name:"小樽運河、北一硝子館、蒸氣鐘、音樂盒堂",type:"sight",how:"bus",must:1,map:"小樽運河",note:"紅磚倉庫群沿著運河排開。<b>每人送一顆夢不思議泡芙</b>"},
  {t:"中午",name:"午餐：壽司或定食套餐",type:"food",note:"餐標 ¥2,000"},
  {t:"下午",name:"小樽天狗山纜車",type:"sight",how:"cable",must:1,map:"小樽天狗山ロープウエイ",note:"北海道三大夜景之一。停駛時退大人 ¥600、不佔床小孩 ¥300"},
  {t:"傍晚",name:"前往十勝（約 186km）",type:"move",how:"bus"},
  {t:"晚上",name:"十勝笹井溫泉飯店",type:"stay",how:"bus",map:"十勝川温泉 笹井ホテル",note:"世界少見的植物性 MORU 溫泉「美人湯」。晚餐飯店自助餐"}]},

 {date:"2027-01-18",wd:"一",title:"熱氣球＋丹頂鶴＋阿寒湖雪盆",area:"十勝",
  meals:["飯店早餐","海鮮陶板燒＋小火鍋（¥2,000）","飯店季節饗宴"],stops:[
  {t:"清晨",name:"熱氣球體驗（贈送）",type:"sight",must:1,note:"天候不佳無法搭乘時，改送每人十勝護手乳或溫泉保養品"},
  {t:"上午",name:"池田葡萄酒城",type:"sight",how:"bus",map:"池田町ブドウ・ブドウ酒研究所",note:"休館時改去旭川男山酒造或十勝村馬匹資料館"},
  {t:"中午",name:"午餐：海鮮陶板燒＋小火鍋",type:"food",note:"餐標 ¥2,000"},
  {t:"下午",name:"丹頂鶴自然公園",type:"sight",how:"bus",must:1,map:"釧路市丹頂鶴自然公園"},
  {t:"下午",name:"路經釧路濕原",type:"move",how:"bus",map:"釧路湿原"},
  {t:"傍晚",name:"阿寒湖、愛努村落、幸運之森商店街",type:"sight",how:"bus",map:"阿寒湖アイヌコタン"},
  {t:"傍晚",name:"冬季限定：雪盆戲雪",type:"sight",must:1,note:"雪不夠厚或風雪太大時退 ¥500；自己放棄不退費"},
  {t:"晚上",name:"阿寒溫泉飯店",type:"stay",how:"bus",map:"阿寒湖温泉",note:"晚餐飯店季節饗宴"}]},

 {date:"2027-01-19",wd:"二",title:"屈斜路湖・摩周湖・網走・層雲峽",area:"道東",
  meals:["飯店早餐","日式小火鍋（¥2,000）",["晚餐自理"]],
  note:"今天車程最長（約 225km 以上）。晚餐自理，到旭川再找吃的。",stops:[
  {t:"上午",name:"屈斜路湖 砂湯體驗",type:"sight",how:"bus",map:"屈斜路湖 砂湯",note:"挖開湖邊沙子就有溫泉冒出來"},
  {t:"上午",name:"摩周湖",type:"sight",how:"bus",map:"摩周湖第一展望台",note:"「神祕之湖」，常起霧"},
  {t:"中午",name:"午餐：日式小火鍋",type:"food",note:"餐標 ¥2,000"},
  {t:"下午",name:"網走 鄂霍次克海流冰館",type:"sight",how:"bus",map:"オホーツク流氷館",note:"有零下 15℃ 的流冰體驗室，頂樓是天都山展望台"},
  {t:"傍晚",name:"層雲峽 銀河・流星瀑布",type:"sight",how:"bus",must:1,map:"銀河の滝 流星の滝",note:"米其林綠指南二星景點"},
  {t:"晚上",name:"晚餐自理",type:"food",free:1,note:"旭川可以吃成吉思汗烤肉或旭川拉麵"},
  {t:"晚上",name:"旭川 ART SPA 水療飯店",type:"stay",how:"bus",map:"アートホテルズ旭川"}]},

 {date:"2027-01-20",wd:"三",title:"旭山動物園＋白色燈樹節＋三大蟹",area:"旭川",
  meals:["飯店早餐","拉麵村代金 ¥1,000","三大蟹吃到飽（¥7,500）"],
  note:"旭山動物園若休園，改去札幌圓山動物園或小樽水族館。",stops:[
  {t:"上午",name:"旭山動物園",type:"sight",how:"bus",must:1,map:"旭山動物園",note:"雪白的北極熊、可愛的企鵝"},
  {t:"中午",name:"旭川拉麵村",type:"food",how:"bus",map:"あさひかわラーメン村",note:"午餐發 ¥1,000 代金，自己挑一家"},
  {t:"下午",name:"免稅店",type:"sight",how:"bus",note:"約 152km 車程後抵達"},
  {t:"傍晚",name:"札幌白色燈樹節",type:"sight",how:"bus",must:1,map:"さっぽろホワイトイルミネーション 札幌駅前通",note:"1 月大通公園會場已結束，看的是札幌站前大道、南一條大道兩區"},
  {t:"晚上",name:"三大蟹無限暢吃＋自助餐＋酒水暢飲",type:"food",must:1,note:"餐標 ¥7,500，<b>用餐時間只有 70 分鐘</b>"},
  {t:"晚上",name:"札幌 Holiday Inn 或 IBIS",type:"stay",how:"bus",map:"札幌 ホリデイ・イン"}]},

 {date:"2027-01-21",wd:"四",title:"北海道神宮＋Outlet，回家",area:"札幌",
  meals:["飯店早餐",["午餐自理"],"機上簡餐"],stops:[
  {t:"上午",name:"北海道神宮",type:"sight",how:"bus",map:"北海道神宮"},
  {t:"中午",name:"三井 Outlet Park 札幌北廣島",type:"sight",how:"bus",map:"三井アウトレットパーク 札幌北広島",note:"<b>午餐自理</b>。休館時改去 RERA 購物中心"},
  {t:"下午",name:"前往新千歲機場（約 35km）",type:"move",how:"bus"},
  {t:"18:40",name:"起飛，22:20 抵達桃園",type:"move",how:"fly",note:"晚餐吃機上簡餐"}]}
];

const HOTELS=[
 ["定山溪 鹿之湯溫泉飯店","1/16 · 1 晚","溫泉飯店，晚餐自助餐。","定山渓鹿の湯"],
 ["十勝 笹井溫泉飯店","1/17 · 1 晚","植物性 MORU 溫泉美人湯，晚餐自助餐。","十勝川温泉 笹井ホテル"],
 ["阿寒溫泉飯店","1/18 · 1 晚","阿寒湖畔溫泉區，晚餐季節饗宴。","阿寒湖温泉"],
 ["旭川 ART SPA 水療飯店","1/19 · 1 晚","附 SPA 的城市飯店。這晚晚餐自理。","アートホテルズ旭川"],
 ["札幌 Holiday Inn 或 IBIS","1/20 · 1 晚","保證 IHG Holiday Inn 或 Accor IBIS 其中一家，以說明會為準。","札幌 ホテル"]
];

const TODO=[
 ["出發前",["參加說明會，確認航班、飯店與集合時間","確認費用包含／不包含、小費與保險","需要的話在開票前加購行李","吃素或過敏先告訴業務"]],
 ["要帶的東西",["護照","日圓現金","防寒外套、手套、毛帽","防滑雪靴或冰爪","行動電源（放手提）","購物袋（Outlet／免稅店）"]],
 ["當地",["Day 4 晚餐自理（旭川）","Day 5 三大蟹只有 70 分鐘，先拿螃蟹","Day 6 午餐自理（Outlet）"]]
];

/* ===== 以下是畫面程式 ===== */
const S="#3E3A39";
const ILL=[
 `<svg viewBox="0 0 120 80" aria-hidden="true"><g class="a-bob"><path d="M8 24l24-3 12-11h5l-6 11 13 1 4-4h4l-3 7 3 7h-4l-4-4-13 1 6 11h-5L32 29l-24-3z" fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/></g><path d="M40 50h70v6q0 18-35 18T40 56z" fill="#d9d3cb" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M44 54q31 7 62 0" fill="#A8D3E6" stroke="${S}" stroke-width="2.5"/><circle class="a-puff" cx="62" cy="44" r="5" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle class="a-puff a-puff2" cx="78" cy="42" r="6" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle class="a-puff" cx="94" cy="44" r="5" fill="#fff" stroke="${S}" stroke-width="2.5" style="animation-delay:-.9s"/></svg>`,
 `<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M0 64q30-5 60 0t60 0v16H0z" fill="#A8D3E6" stroke="${S}" stroke-width="3"/><path d="M8 62V38l20-14 20 14v24z" fill="#F2A497" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M6 38l22-16 22 16" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><rect x="22" y="46" width="12" height="16" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M56 6L118 40" stroke="${S}" stroke-width="2.5"/><g class="a-sway"><path d="M88 23v8" stroke="${S}" stroke-width="2.5"/><rect x="78" y="31" width="22" height="16" rx="4" fill="#F6D27A" stroke="${S}" stroke-width="3"/><rect x="83" y="35" width="12" height="6" rx="2" fill="#fff" stroke="${S}" stroke-width="2"/></g></svg>`,
 `<svg viewBox="0 0 120 80" aria-hidden="true"><g class="a-bob"><path d="M34 6a20 20 0 0 1 20 20c0 13-13 20-20 27c-7-7-20-14-20-27a20 20 0 0 1 20-20z" fill="#F6D27A" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M34 6c-7 7-8 30 0 47M34 6c7 7 8 30 0 47" fill="none" stroke="${S}" stroke-width="2.5"/><rect x="28" y="57" width="12" height="9" rx="2" fill="#F2A497" stroke="${S}" stroke-width="3"/></g><path d="M66 72h50" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M84 72l2-14M92 72l-2-14" stroke="${S}" stroke-width="2.5"/><path d="M76 50q10-10 26-6l10-2l-8 6q-6 10-20 10q-6-2-8-8z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M98 46q4-18 2-26" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="101" cy="20" r="4" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="101" cy="17" r="2" fill="#F2A497"/><path d="M104 20l8 2" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M76 50q4 6 12 6" fill="none" stroke="${S}" stroke-width="2.5"/></svg>`,
 `<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M4 72V18l26 6v48zM116 72V14l-28 8v50z" fill="#cfe3ec" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M4 18l26 6v6L4 26zM116 14l-28 8v6l28-8z" fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 30h12v42H30z" fill="#A8D3E6" stroke="${S}" stroke-width="3"/><path d="M34 36v30M38 40v26" stroke="#fff" stroke-width="2" class="a-bob"/><path d="M76 26h12v46H76z" fill="#A8D3E6" stroke="${S}" stroke-width="3"/><path d="M80 32v34M84 36v30" stroke="#fff" stroke-width="2" class="a-bob" style="animation-delay:-1.2s"/><path d="M42 72h34" stroke="${S}" stroke-width="3"/><path d="M42 66q17-5 34 0v6H42z" fill="#A8D3E6" stroke="${S}" stroke-width="3" stroke-linejoin="round"/></svg>`,
 `<svg viewBox="0 0 120 80" aria-hidden="true"><g class="a-bob"><circle cx="22" cy="20" r="7" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="58" cy="20" r="7" fill="#fff" stroke="${S}" stroke-width="3"/><ellipse cx="40" cy="38" rx="24" ry="22" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="32" cy="34" r="2.5" fill="${S}"/><circle cx="48" cy="34" r="2.5" fill="${S}"/><ellipse cx="40" cy="46" rx="9" ry="7" fill="#FFFCF6" stroke="${S}" stroke-width="2.5"/><ellipse cx="40" cy="43" rx="3.5" ry="2.5" fill="${S}"/></g><g class="a-sway-b"><ellipse cx="92" cy="62" rx="18" ry="11" fill="#F2A497" stroke="${S}" stroke-width="3"/><path d="M76 56l-8-10l6-2M108 56l8-10l-6-2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M78 70l-6 6M84 72l-3 6M100 72l3 6M106 70l6 6" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="86" cy="56" r="2" fill="${S}"/><circle cx="98" cy="56" r="2" fill="${S}"/></g></svg>`,
 `<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M10 22q34-8 68 0v7H10z" fill="#F2A497" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M16 36h56" stroke="${S}" stroke-width="3"/><path d="M24 28v46M64 28v46" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M10 74h70" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M10 20q34-8 68 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><g class="a-bob"><path d="M78 46l18-2 9-8h4l-5 8 10 1 3-3h3l-2 5 2 5h-3l-3-3-10 1 5 8h-4l-9-8-18-2z" fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/></g></svg>`
];
const HOW={walk:["步行","p-walk"],cable:["纜車","p-cable"],bus:["遊覽車","p-bus"],fly:["飛機","p-fly"]};
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const mapUrl=(q,area)=>/^https?:/.test(q)?q:"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(q+(area?" "+area:""));
function twToday(){const n=new Date();const t=new Date(n.getTime()+n.getTimezoneOffset()*6e4+8*36e5);return Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())}

if(document.getElementById("count"))(function(){
  const start=Date.UTC(2027,0,16),end=Date.UTC(2027,0,21),today=twToday(),d=Math.round((start-today)/864e5);
  const c=document.getElementById("count");
  if(d>0)document.getElementById("countN").textContent=d;
  else if(today<=end){
    const n=Math.round((today-start)/864e5)+1,left=Math.round((end-today)/864e5);
    c.innerHTML=left>0?`<span>旅行第 ${n} 天・還剩</span><b>${left}</b><span>天</span>`:`<span>旅行第 ${n} 天・</span><b>最後一天</b>`;
  }
  else c.innerHTML=`<span>旅程完成，下次見</span>`;
})();

const todayI=DAYS.findIndex(d=>Date.UTC(...d.date.split("-").map((v,i)=>i===1?v-1:+v))===twToday());
let day=todayI>=0?todayI:Math.min(store.get("hk27-day",0),DAYS.length-1);
function renderTabs(){
  document.getElementById("days").innerHTML=DAYS.map((d,i)=>`<button role="tab" id="d${i}" aria-selected="${i===day}" data-i="${i}"><b>${d.date.slice(5).replace("-","/")}</b><small>Day ${i+1}・${d.wd}${i===todayI?"・今天":""}</small></button>`).join("");
  document.querySelectorAll("#days button").forEach(b=>b.onclick=()=>{
    if(+b.dataset.i===day)return;
    day=+b.dataset.i;store.set("hk27-day",day);renderTabs();renderDay(true);
    document.getElementById("d"+day).classList.add("boing");
  });
}
function stopHTML(s,i,area){
  const h=s.how&&HOW[s.how];
  const badges=[s.must?'<span class="badge b-must">必去</span>':"",s.free?'<span class="badge b-free">自理</span>':""].join("");
  const showMap=s.map||(s.type==="sight");
  const meta=(h||s.cost||showMap)?`<div class="meta">${h?`<span class="pill ${h[1]}">${h[0]}</span>`:""}${s.cost?`<span class="cost">${esc(s.cost)}</span>`:""}${showMap?`<a class="maplink" href="${mapUrl(s.map||s.name,s.map?"":area)}" target="_blank" rel="noopener">地圖 ›</a>`:""}</div>`:"";
  return `<li class="st ${s.type}${s.must?" must":""}" style="animation-delay:${i*45}ms"><time>${s.t}</time><span class="dot" aria-hidden="true"></span>
   <div class="card"><div class="row"><div class="nm">${esc(s.name)}</div>${badges?`<div class="badges">${badges}</div>`:""}</div>
   ${meta}${s.note?`<div class="note">${s.note}</div>`:""}</div></li>`;
}
function renderDay(anim){
  const d=DAYS[day],v=document.getElementById("dayview");
  const ml=["早餐","午餐","晚餐"];
  const meals=`<div class="meals">${d.meals.map((m,i)=>Array.isArray(m)?`<div class="self"><small>${ml[i]}</small>${esc(m[0])}</div>`:`<div><small>${ml[i]}</small>${esc(m)}</div>`).join("")}</div>`;
  v.innerHTML=`<div class="dayhead"><div><div class="d">Day ${day+1} · ${d.date.replaceAll("-","/")}（${d.wd}）</div><h3>${d.title}</h3></div>${ILL[day]||""}</div>
  ${meals}${d.note?`<div class="daynote">${d.note}</div>`:""}
  <ol class="tl">${d.stops.map((s,i)=>stopHTML(s,i,d.area)).join("")}</ol>`;
  if(anim){v.classList.remove("bounce");void v.offsetWidth;v.classList.add("bounce")}
}
const HICON=`<svg viewBox="0 0 72 72" class="a-bob" aria-hidden="true"><path d="M10 40h52v6q0 18-26 18T10 46z" fill="#d9d3cb" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M14 44q22 6 44 0" fill="#A8D3E6" stroke="${S}" stroke-width="2.5"/><path d="M26 34q-4-6 0-12t0-12M36 34q-4-6 0-12t0-12M46 34q-4-6 0-12t0-12" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/></svg>`;
const HCITY=`<svg viewBox="0 0 72 72" class="a-bob" aria-hidden="true"><rect x="16" y="14" width="40" height="50" rx="4" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M24 24h8M40 24h8M24 34h8M40 34h8M24 44h8M40 44h8" stroke="${S}" stroke-width="3" stroke-linecap="round"/><rect x="30" y="52" width="12" height="12" fill="#B9DAA5" stroke="${S}" stroke-width="3"/><path d="M8 64h56" stroke="${S}" stroke-width="3" stroke-linecap="round"/></svg>`;
if(document.getElementById("hotels"))document.getElementById("hotels").innerHTML=HOTELS.map((h,i)=>`<article class="hotel"><div class="ill">${i<3?HICON:HCITY}</div><div class="info"><h3>${esc(h[0])}</h3><span class="nights">${esc(h[1])}</span><p>${esc(h[2])}</p><a class="btn" href="${mapUrl(h[3])}" target="_blank" rel="noopener">開地圖</a></div></article>`).join("");

function renderList(){
  const done=store.get("hk27-todo",{});
  const total=TODO.reduce((a,g)=>a+g[1].length,0),n=TODO.reduce((a,g,gi)=>a+g[1].filter((_,j)=>done[gi+"-"+j]).length,0);
  document.getElementById("list").innerHTML=`<div class="prog"><div class="bar"><i style="width:${Math.round(n/total*100)}%"></i></div><span>${n} / ${total}</span></div>
  ${TODO.map((g,gi)=>`<div class="grp"><h3>${g[0]}<small>${g[1].filter((_,j)=>done[gi+"-"+j]).length}/${g[1].length}</small></h3><ul>
   ${g[1].map((it,j)=>`<li><label><input type="checkbox" id="t${gi}-${j}" data-k="${gi}-${j}"${done[gi+"-"+j]?" checked":""}><span>${esc(it)}</span></label></li>`).join("")}</ul></div>`).join("")}
  <button class="reset" id="reset">全部清除</button>`;
  document.querySelectorAll("#list input").forEach(c=>c.onchange=()=>{done[c.dataset.k]=c.checked;store.set("hk27-todo",done);renderList();document.getElementById(c.id).focus()});
  let armed=false;const r=document.getElementById("reset");
  r.onclick=()=>{if(!armed){armed=true;r.textContent="再按一次確認清除";setTimeout(()=>{armed=false;r.textContent="全部清除"},3000);return}store.set("hk27-todo",{});renderList()};
}


if(document.getElementById("days")){renderTabs();renderDay(false)}
if(document.getElementById("list"))renderList();
const gt=document.getElementById("goTodayTxt");
if(gt&&todayI>=0)gt.textContent=`今天是 Day ${todayI+1}：${DAYS[todayI].title}`;
const gd=document.getElementById("goTodo");
if(gd){const done=store.get("hk27-todo",{}),total=TODO.reduce((a,g)=>a+g[1].length,0),n=Object.values(done).filter(Boolean).length;gd.textContent=`已完成 ${n} / ${total}`}
}
