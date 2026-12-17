// 即時時速圖：x=時間（近 5 分鐘）、y=時速；只記錄有效定位，無效區間斷線
const spdLog=[],WIN=300000,GAP=3000;   // 視窗 5 分鐘；相鄰兩點相隔 >3 秒視為中斷
let cssC=null;
function pushSpeed(t,kmh){spdLog.push([t,kmh]);const cut=t-2*WIN;while(spdLog.length&&spdLog[0][0]<cut)spdLog.shift()}
function drawChart(){
 const cv=$('spdchart');if(!cv||!cv.getContext)return;
 const W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;
 if(!cssC){const s=getComputedStyle(document.documentElement);cssC={mute:s.getPropertyValue('--mute').trim()||'#93A5B3',rule:s.getPropertyValue('--rule').trim()||'#2A3B48'}}
 const dpr=window.devicePixelRatio||1;if(cv.width!==Math.round(W*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
 const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
 const now=Date.now(),t0=now-WIN,pts=spdLog.filter(p=>p[0]>=t0-GAP);
 let mx=0;for(const p of pts)if(p[0]>=t0)mx=Math.max(mx,p[1]);
 const top=[100,200,350].find(s=>s>=mx*1.05)||350;      // y 軸上限自動：100 / 200 / 350 km/h
 const L0=24,B0=12,pw=W-L0-3,ph=H-B0-3,X=t=>L0+(t-t0)/WIN*pw,Y=v=>2+ph-Math.min(v,top)/top*ph;
 c.font='9px system-ui,sans-serif';c.lineWidth=1;
 [0,top/2,top].forEach(v=>{const y=Math.round(Y(v))+.5;c.strokeStyle=cssC.rule;c.beginPath();c.moveTo(L0,y);c.lineTo(W-3,y);c.stroke();
  c.fillStyle=cssC.mute;c.textAlign='right';c.textBaseline='middle';c.fillText(Math.round(v),L0-4,Math.min(Math.max(y,5),H-B0-3))});
 c.textBaseline='alphabetic';c.textAlign='left';c.fillText(t('chart_back'),L0,H-1);c.textAlign='right';c.fillText(t('chart_now'),W-3,H-1);
 c.save();c.beginPath();c.rect(L0,0,pw+3,H-B0);c.clip();
 c.strokeStyle='#5C9CFF';c.lineWidth=1.8;c.lineJoin='round';c.beginPath();
 let open=false,last=null;
 for(const p of pts){const x=X(p[0]),y=Y(p[1]);if(last&&p[0]-last[0]>GAP)open=false;if(open)c.lineTo(x,y);else{c.moveTo(x,y);open=true}last=p}
 c.stroke();
 if(last){c.fillStyle='#5C9CFF';c.beginPath();c.arc(X(last[0]),Y(last[1]),2.4,0,7);c.fill()}
 c.restore()}
