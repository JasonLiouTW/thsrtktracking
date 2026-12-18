// 即時時速圖：x=時間或里程（可選範圍）；y=時速。只記錄有效定位，無效區間斷線。
// 線色依方向：往北藍、往南綠、停止白（與時速數字相同）
const spdLog=[],GAP=3000,KEEP=6*3600*1000;   // 相鄰兩點相隔 >3 秒視為中斷；最多保留 6 小時
const TR=[5,15,30,60,0],MR=[5,10,50,100,0];  // 時間範圍（分）／里程範圍（km）；0＝最大
const DIRC={'1':'#4ADE80','-1':'#5C9CFF','0':'#FFFFFF'};
let cMode='time',ri={time:0,mile:0},cssC=null;
const curR=()=>(cMode==='time'?TR:MR)[ri[cMode]];
function pushSpeed(t,kmh,ch,dir){spdLog.push([t,kmh,ch,dir]);const cut=t-KEEP;while(spdLog.length&&spdLog[0][0]<cut)spdLog.shift()}
function renderChartBtns(){const r=curR();$('cmode').textContent='⇄ '+t(cMode==='time'?'ax_time':'ax_mile');
 $('crng').textContent=t('rng_label')+'：'+(r===0?t('rng_max'):cMode==='time'?t('rng_min',r):r+' km')}
function toggleChartMode(){cMode=cMode==='time'?'mile':'time';renderChartBtns();drawChart()}
function cycleRange(){const a=cMode==='time'?TR:MR;ri[cMode]=(ri[cMode]+1)%a.length;renderChartBtns();drawChart()}
function clearChart(){spdLog.length=0;drawChart()}
function drawChart(){
 const cv=$('spdchart');if(!cv||!cv.getContext)return;
 const W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;
 if(!cssC){const s=getComputedStyle(document.documentElement);cssC={mute:s.getPropertyValue('--mute').trim()||'#93A5B3',rule:s.getPropertyValue('--rule').trim()||'#2A3B48'}}
 const dpr=window.devicePixelRatio||1;if(cv.width!==Math.round(W*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
 const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
 const now=Date.now(),mile=cMode==='mile',R=curR();
 let pts,xmin,xmax,backMin=0;
 if(!mile){   // 時間軸：最近 R 分鐘；最大＝從最早的紀錄到現在（至少 5 分鐘）
  const t0=R?now-R*60000:Math.min(spdLog.length?spdLog[0][0]:now,now-300000);
  xmin=t0;xmax=now;pts=spdLog.filter(p=>p[0]>=t0-GAP);backMin=Math.round((now-t0)/60000)}
 else{        // 里程軸：取最近行駛 R km 的資料，座標軸依資料範圍調整（至少 2 km 寬）
  let s=spdLog.length-1,dist=0;
  while(s>0){const d=Math.abs(spdLog[s][2]-spdLog[s-1][2]);if(R&&dist+d>R*1000)break;dist+=d;s--}
  pts=spdLog.slice(Math.max(s,0));
  let cmin=Infinity,cmax=-Infinity;for(const p of pts){cmin=Math.min(cmin,p[2]);cmax=Math.max(cmax,p[2])}
  if(!isFinite(cmin)){cmin=cmax=0}
  const mid=(cmin+cmax)/2,span=Math.max(2000,(cmax-cmin)*1.08);xmin=mid-span/2;xmax=mid+span/2}
 let mx=0;for(const p of pts)mx=Math.max(mx,p[1]);
 const top=[100,200,350].find(s=>s>=mx*1.05)||350;      // y 軸上限自動：100 / 200 / 350 km/h
 const xv=p=>mile?p[2]:p[0],L0=24,B0=12,pw=W-L0-3,ph=H-B0-3,X=v=>L0+(v-xmin)/(xmax-xmin)*pw,Y=v=>2+ph-Math.min(v,top)/top*ph;
 c.font='9px system-ui,sans-serif';c.lineWidth=1;
 [0,top/2,top].forEach(v=>{const y=Math.round(Y(v))+.5;c.strokeStyle=cssC.rule;c.beginPath();c.moveTo(L0,y);c.lineTo(W-3,y);c.stroke();
  c.fillStyle=cssC.mute;c.textAlign='right';c.textBaseline='middle';c.fillText(Math.round(v),L0-4,Math.min(Math.max(y,5),H-B0-3))});
 c.textBaseline='alphabetic';c.textAlign='left';c.fillText(mile?fmt(xmin):t('chart_back',backMin),L0,H-1);c.textAlign='right';c.fillText(mile?fmt(xmax):t('chart_now'),W-3,H-1);
 c.save();c.beginPath();c.rect(L0,0,pw+3,H-B0);c.clip();
 c.lineWidth=1.8;c.lineCap='round';
 // 畫線：資料很多時，移動不到 1.5 px 且方向沒變的點略過（長時間範圍也不會變慢）
 const seg=(a,b)=>{c.strokeStyle=DIRC[b[2]];c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()};
 let prev=null,a=null,pend=null,last=null;
 for(const p of pts){const cur=[X(xv(p)),Y(p[1]),p[3]];
  if(prev&&p[0]-prev[0]>GAP){if(pend)seg(a,pend);a=null;pend=null}
  if(!a)a=cur;
  else if(Math.abs(cur[0]-a[0])+Math.abs(cur[1]-a[1])>=1.5||cur[2]!==a[2]){seg(a,cur);a=cur;pend=null}
  else pend=cur;
  prev=p;last=cur}
 if(pend)seg(a,pend);
 if(last){c.fillStyle=DIRC[last[2]];c.beginPath();c.arc(last[0],last[1],2.4,0,7);c.fill()}
 c.restore()}
