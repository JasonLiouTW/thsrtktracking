// 軌道電路：以「車頭（行駛方向）里程」查詢 W0 / E0 目前所在的電路，並顯示後方、目前、前方
let TC=null,lastTcT=0;
async function loadTC(){try{TC=await(await fetch('tc-data.json')).json()}catch(e){TC=null}}   // 載入失敗不影響其他功能
function tcFind(a,ch){let lo=0,hi=a.length-1,r=-1;while(lo<=hi){const m=(lo+hi)>>1;if(a[m][0]<=ch){r=m;lo=m+1}else hi=m-1}return r>=0&&ch<a[r][1]?r:-1}
function renderTC(ch,dir){   // ch=車頭里程(m)；dir 1=往南、-1=往北、0=未知
 if(!TC)return;
 for(const k of['W0','E0']){const a=TC[k],i=tcFind(a,ch),c=$('tc'+k).children,nm=j=>a[j]?a[j][2]:'';
  if(i<0){c[1].textContent=c[3].textContent='';c[2].textContent='—';c[2].style.background='';continue}
  const b=dir<0?i+1:i-1,f=dir<0?i-1:i+1;       // 往北時，後方是里程較大的那一個
  c[1].textContent=nm(b);c[2].textContent=a[i][2];c[3].textContent=nm(f);
  let p=(ch-a[i][0])/(a[i][1]-a[i][0]);if(dir<0)p=1-p;p=Math.round(Math.min(1,Math.max(0,p))*100);   // 通過進度
  c[2].style.background='linear-gradient(to right,rgba(255,139,79,.5) '+p+'%,rgba(255,139,79,.15) '+p+'%)'}}
