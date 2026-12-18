// 即時時速圖：x=時間（近 5 分鐘）或里程；y=時速。只記錄有效定位，無效區間斷線。
// 線色依方向：往北藍、往南綠、停止白（與時速數字相同）
const spdLog=[],WIN=300000,GAP=3000;   // 視窗 5 分鐘；相鄰兩點相隔 >3 秒視為中斷
const DIRC={'1':'#4ADE80','-1':'#5C9CFF','0':'#FFFFFF'};
let cMode='time',cssC=null;
function pushSpeed(t,kmh,ch,dir){spdLog.push([t,kmh,ch,dir]);const cut=t-2*WIN;while(spdLog.length&&spdLog[0][0]<cut)spdLog.shift()}
function renderModeBtn(){$('cmode').textContent='⇄ '+t(cMode==='time'?'ax_time':'ax_mile')}
function toggleChartMode(){cMode=cMode==='time'?'mile':'time';renderModeBtn();drawChart()}
function drawChart(){
 const cv=$('spdchart');if(!cv||!cv.getContext)return;
 const W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;
 if(!cssC){const s=getComputedStyle(document.documentElement);cssC={mute:s.getPropertyValue('--mute').trim()||'#93A5B3',rule:s.getPropertyValue('--rule').trim()||'#2A3B48'}}
 const dpr=window.devicePixelRatio||1;if(cv.width!==Math.round(W*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
 const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
 const now=Date.now(),t0=now-WIN,pts=spdLog.filter(p=>p[0]>=t0-GAP),mile=cMode==='mile';
 let mx=0,cmin=Infinity,cmax=-Infinity;
 for(const p of pts)if(p[0]>=t0){mx=Math.max(mx,p[1]);cmin=Math.min(cmin,p[2]);cmax=Math.max(cmax,p[2])}
 const top=[100,200,350].find(s=>s>=mx*1.05)||350;      // y 軸上限自動：100 / 200 / 350 km/h
 let xmin=t0,xmax=now;
 if(mile){if(!isFinite(cmin)){cmin=cmax=0}const mid=(cmin+cmax)/2,span=Math.max(2000,(cmax-cmin)*1.08);xmin=mid-span/2;xmax=mid+span/2}   // 里程軸至少 2 km 寬
 const xv=p=>mile?p[2]:p[0],L0=24,B0=12,pw=W-L0-3,ph=H-B0-3,X=v=>L0+(v-xmin)/(xmax-xmin)*pw,Y=v=>2+ph-Math.min(v,top)/top*ph;
 c.font='9px system-ui,sans-serif';c.lineWidth=1;
 [0,top/2,top].forEach(v=>{const y=Math.round(Y(v))+.5;c.strokeStyle=cssC.rule;c.beginPath();c.moveTo(L0,y);c.lineTo(W-3,y);c.stroke();
  c.fillStyle=cssC.mute;c.textAlign='right';c.textBaseline='middle';c.fillText(Math.round(v),L0-4,Math.min(Math.max(y,5),H-B0-3))});
 c.textBaseline='alphabetic';c.textAlign='left';c.fillText(mile?fmt(xmin):t('chart_back'),L0,H-1);c.textAlign='right';c.fillText(mile?fmt(xmax):t('chart_now'),W-3,H-1);
 c.save();c.beginPath();c.rect(L0,0,pw+3,H-B0);c.clip();
 c.lineWidth=1.8;c.lineCap='round';
 let prev=null;
 for(const p of pts){if(prev&&p[0]-prev[0]<=GAP){c.strokeStyle=DIRC[p[3]];c.beginPath();c.moveTo(X(xv(prev)),Y(prev[1]));c.lineTo(X(xv(p)),Y(p[1]));c.stroke()}prev=p}
 if(prev){c.fillStyle=DIRC[prev[3]];c.beginPath();c.arc(X(xv(prev)),Y(prev[1]),2.4,0,7);c.fill()}
 c.restore()}
