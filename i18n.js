// 多語系：新增語言時，在 I18N 加一組同名 key 即可（缺少的 key 會退回中文）
const I18N={
zh:{title:'高鐵里程定位',spd:'時速',mlab:'現在里程',tlab:z=>'本地時間（'+z+'）',
 go:'定位',go_on:'定位中',fol_on:'跟隨：開',fol_off:'跟隨：關',carb:'車廂補償',carb_sel:(m,c)=>m+'・'+c+'車',
 gmap:'Google Map',demo_run:'Demo Run',demo_pause:'Demo Pause',
 dN:'往北',dS:'往南',dr_start:'開始',dr_pause:'暫停',dx:'結束模擬',
 dh_n:'往北：里程數減少。點地圖上的中心線，可從該點開始模擬。',dh_s:'往南：里程數增加。點地圖上的中心線，可從該點開始模擬。',
 car_model:'車型',car_ends:'頭尾車（1 車向南，12 車向北）',car_mid:'中間車',car_n:k=>k+' 車',coff:'不補償',cx:'關閉',
 ci_none:'未選車廂：顯示裝置所在位置的里程。裝置以車廂中央計算。',
 ci_wait:(m,c)=>'已選 '+m+' '+c+' 車（車廂中央）。等待依里程變化判斷行駛方向。',
 ci_dir:(m,c,d,o)=>m+' '+c+' 車中央，往'+(d>0?'南，車鼻為 1 車前端':'北，車鼻為 12 車前端')+'，里程補償 '+o+' m',
 mlab_nose:d=>'車鼻里程（'+(d>0?'往南':'往北')+'）',mlab_wait:'現在里程（判斷行駛方向中）',
 ax_time:'時間',ax_mile:'里程',rng_label:'範圍',rng_max:'最大',rng_min:m=>m+' 分',clr:'清空圖表',help_title:'使用說明',help_body:`<h4>儀表板</h4><ul>
<li><b>時速</b>：<span class="cN">藍色＝往北</span>、<span class="cS">綠色＝往南</span>、<span class="cW">白色＝停止</span>（低於約 3.6 km/h）。方向依里程增減自動判斷。</li>
<li><b>里程</b>：未選車廂時是手機位置的里程；選了車廂補償後是行駛方向「車鼻」的里程。</li>
<li><b>軌道電路</b>：依車鼻里程查詢，W0、E0 兩條軌道同時顯示（GPS 不夠精確）。中間亮色是目前所在，左為後方、右為前方，底色表示已通過的比例。</li>
<li><b>時間</b>：手機的本地時間。</li></ul>
<h4>左下角按鈕</h4><ul>
<li><b>定位</b>：開始用 GPS 定位。</li>
<li><b>跟隨</b>：地圖跟著位置移動，手指拖動地圖會自動關閉。</li>
<li><b>車廂補償</b>：選車型與車廂，把里程換算成車鼻里程。1 車向南、12 車向北，裝置以車廂中央計算。</li>
<li><b>Google Map</b>：在 Google 地圖開啟目前位置。</li>
<li><b>Demo Run</b>：沒有 GPS 時模擬行駛。可選方向、車速（5～315 km/h），點地圖中心線選起點，再按「開始／暫停」。</li></ul>
<h4>時速圖</h4><ul>
<li>畫面最下方有三個圖表按鈕：<b>⇄</b> 切換 x 軸為時間或里程；<b>範圍</b> 循環切換（時間：5／15／30／60 分／最大；里程：5／10／50／100 km／最大，指最近行駛的距離）；<b>清空圖表</b> 清除已記錄的資料。</li>
<li>線色與時速數字相同：<span class="cN">藍＝往北</span>、<span class="cS">綠＝往南</span>、<span class="cW">白＝停止</span>。</li>
<li>只記錄有效定位，無效或中斷的時段會斷線。y 軸上限自動調整（100／200／350 km/h）。</li></ul>
<h4>定位無效</h4><ul><li>偏離中心線超過 200 m，或速度超過 350 km/h，視為無效定位，時速與里程維持上一次有效的狀態。</li></ul>
<h4>其他</h4><ul><li>左上角的旗幟可切換語言：🇹🇼 中文、🇯🇵 日本語、🇬🇧 English。</li></ul>`,
 chart_back:m=>m+' 分前',chart_now:'現在',st_init:'尚未開始',st_ok:'GPS 正常',st_lost:s=>'GPS 訊號中斷 '+s+' 秒，維持上次有效資料',st_demo:'模擬模式',st_demo_paused:'模擬模式（已暫停）',
 bad_off:d=>'定位無效：偏離中心線 '+d+' m，維持上次有效資料',bad_speed:v=>'定位無效：速度 '+v+' km/h，維持上次有效資料',
 s2:(d,a)=>'距中心線 '+d+'　誤差 ±'+a+' m',
 err_perm:'定位權限被拒絕，請在瀏覽器設定允許位置',err_pos:'無法取得位置',err_nosupport:'此瀏覽器不支援定位',
 err_nopos:'尚未取得位置，請先按「定位」',err_load:'載入里程資料失敗，請確認 hsr-data.json 與其他檔案已一起上傳'},
ja:{title:'台湾高鉄 キロ程測位',spd:'速度',mlab:'現在キロ程',tlab:z=>'現地時刻（'+z+'）',
 go:'測位',go_on:'測位中',fol_on:'追従：ON',fol_off:'追従：OFF',carb:'車両補正',carb_sel:(m,c)=>m+'・'+c+'号車',
 gmap:'Google マップ',demo_run:'デモ走行',demo_pause:'デモ一時停止',
 dN:'北行',dS:'南行',dr_start:'開始',dr_pause:'一時停止',dx:'デモ終了',
 dh_n:'北行：キロ程が減少。地図上の中心線をタップすると、その地点から開始します。',dh_s:'南行：キロ程が増加。地図上の中心線をタップすると、その地点から開始します。',
 car_model:'車種',car_ends:'端の車両（1号車は南向き、12号車は北向き）',car_mid:'中間車',car_n:k=>k+'号車',coff:'補正なし',cx:'閉じる',
 ci_none:'車両未選択：端末の位置のキロ程を表示します。端末は車両の中央にあるものとして計算します。',
 ci_wait:(m,c)=>'選択中：'+m+' '+c+'号車（車両中央）。キロ程の変化から進行方向を判定中です。',
 ci_dir:(m,c,d,o)=>m+' '+c+'号車中央、'+(d>0?'南行（先頭は1号車の前端）':'北行（先頭は12号車の前端）')+'、キロ程補正 '+o+' m',
 mlab_nose:d=>'先頭キロ程（'+(d>0?'南行':'北行')+'）',mlab_wait:'現在キロ程（進行方向を判定中）',
 ax_time:'時間',ax_mile:'キロ程',rng_label:'範囲',rng_max:'最大',rng_min:m=>m+'分',clr:'グラフ消去',help_title:'使い方',help_body:`<h4>ダッシュボード</h4><ul>
<li><b>速度</b>：<span class="cN">青＝北行</span>、<span class="cS">緑＝南行</span>、<span class="cW">白＝停止</span>（約 3.6 km/h 未満）。進行方向はキロ程の増減から自動判定します。</li>
<li><b>キロ程</b>：車両未選択のときは端末位置のキロ程、車両補正を選ぶと進行方向の「先頭」のキロ程を表示します。</li>
<li><b>軌道回路</b>：先頭キロ程で検索し、W0・E0 の 2 線を同時に表示します（GPS の精度が十分でないため）。中央の明るい枠が現在の回路、左が後方、右が前方で、背景の塗りは通過した割合です。</li>
<li><b>時刻</b>：端末の現地時刻です。</li></ul>
<h4>左下のボタン</h4><ul>
<li><b>測位</b>：GPS による測位を開始します。</li>
<li><b>追従</b>：地図が現在位置に追従します。地図をドラッグすると自動的に OFF になります。</li>
<li><b>車両補正</b>：車種と車両を選び、キロ程を先頭のキロ程に換算します。1号車は南向き、12号車は北向き、端末は車両の中央にあるものとして計算します。</li>
<li><b>Google マップ</b>：現在位置を Google マップで開きます。</li>
<li><b>デモ走行</b>：GPS がなくても走行を模擬します。方向・速度（5～315 km/h）を選び、地図上の中心線をタップして開始地点を決め、「開始／一時停止」を押します。</li></ul>
<h4>速度グラフ</h4><ul>
<li>画面の一番下にグラフ用ボタンが 3 つあります：<b>⇄</b> 横軸を時間／キロ程に切り替え、<b>範囲</b> を押すたびに切り替え（時間：5／15／30／60 分／最大、キロ程：5／10／50／100 km／最大。直近に走行した距離）、<b>グラフ消去</b> で記録したデータを消去します。</li>
<li>線の色は速度表示と同じです：<span class="cN">青＝北行</span>、<span class="cS">緑＝南行</span>、<span class="cW">白＝停止</span>。</li>
<li>有効な測位だけを記録し、無効・途絶の区間は線が途切れます。縦軸の上限は自動調整（100／200／350 km/h）。</li></ul>
<h4>測位が無効になる条件</h4><ul><li>中心線から 200 m 以上離れた場合、または速度が 350 km/h を超えた場合は無効とし、速度とキロ程は直前の有効な状態を保ちます。</li></ul>
<h4>その他</h4><ul><li>左上の国旗で言語を切り替えます：🇹🇼 中文、🇯🇵 日本語、🇬🇧 English。</li></ul>`,
 chart_back:m=>m+'分前',chart_now:'現在',st_init:'未開始',st_ok:'GPS 正常',st_lost:s=>'GPS信号途絶 '+s+' 秒、直前の有効データを維持',st_demo:'デモモード',st_demo_paused:'デモモード（一時停止中）',
 bad_off:d=>'測位無効：中心線から '+d+' m 離れています。直前の有効データを維持',bad_speed:v=>'測位無効：速度 '+v+' km/h。直前の有効データを維持',
 s2:(d,a)=>'中心線まで '+d+'　誤差 ±'+a+' m',
 err_perm:'位置情報の許可が拒否されました。ブラウザの設定で許可してください',err_pos:'位置を取得できません',err_nosupport:'このブラウザは位置情報に対応していません',
 err_nopos:'位置を取得できていません。先に「測位」を押してください',err_load:'キロ程データの読み込みに失敗しました。hsr-data.json などが同じ場所にあるか確認してください'},
en:{title:'Taiwan HSR Mileage Locator',spd:'Speed',mlab:'Mileage',tlab:z=>'Local time ('+z+')',
 go:'Locate',go_on:'Locating',fol_on:'Follow: On',fol_off:'Follow: Off',carb:'Car offset',carb_sel:(m,c)=>m+' · Car '+c,
 gmap:'Google Map',demo_run:'Demo Run',demo_pause:'Demo Pause',
 dN:'Northbound',dS:'Southbound',dr_start:'Start',dr_pause:'Pause',dx:'End demo',
 dh_n:'Northbound: mileage decreases. Tap the center line on the map to start from that point.',dh_s:'Southbound: mileage increases. Tap the center line on the map to start from that point.',
 car_model:'Train type',car_ends:'End cars (car 1 faces south, car 12 faces north)',car_mid:'Middle cars',car_n:k=>'Car '+k,coff:'No offset',cx:'Close',
 ci_none:'No car selected: showing the mileage of the device position. The device is assumed to be at the center of the car.',
 ci_wait:(m,c)=>'Selected '+m+' car '+c+' (car center). Waiting to detect direction from the mileage trend.',
 ci_dir:(m,c,d,o)=>m+' car '+c+' center, '+(d>0?'southbound, nose is the front of car 1':'northbound, nose is the front of car 12')+', mileage offset '+o+' m',
 mlab_nose:d=>'Nose mileage ('+(d>0?'southbound':'northbound')+')',mlab_wait:'Mileage (detecting direction…)',
 ax_time:'Time',ax_mile:'Mileage',rng_label:'Range',rng_max:'Max',rng_min:m=>m+' min',clr:'Clear chart',help_title:'How to use',help_body:`<h4>Dashboard</h4><ul>
<li><b>Speed</b>: <span class="cN">blue = northbound</span>, <span class="cS">green = southbound</span>, <span class="cW">white = stopped</span> (below about 3.6 km/h). Direction is detected automatically from the mileage trend.</li>
<li><b>Mileage</b>: the device position when no car is selected; with car offset on, the mileage of the train nose in the direction of travel.</li>
<li><b>Track circuit</b>: looked up from the nose mileage; both W0 and E0 are shown because GPS is not precise enough. The highlighted one in the middle is the current circuit, with the one behind on the left and the one ahead on the right. The fill shows how far you have passed through it.</li>
<li><b>Time</b>: the phone's local time.</li></ul>
<h4>Bottom-left buttons</h4><ul>
<li><b>Locate</b>: start GPS positioning.</li>
<li><b>Follow</b>: the map follows your position; dragging the map turns it off.</li>
<li><b>Car offset</b>: choose the train type and car to convert the mileage to the nose mileage. Car 1 faces south, car 12 faces north, and the device is assumed to be at the center of the car.</li>
<li><b>Google Map</b>: open the current position in Google Maps.</li>
<li><b>Demo Run</b>: simulate a run without GPS. Pick the direction and speed (5–315 km/h), tap the center line on the map to choose the start point, then press Start / Pause.</li></ul>
<h4>Speed chart</h4><ul>
<li>Three chart buttons sit at the very bottom: <b>⇄</b> switches the x-axis between time and mileage; <b>Range</b> cycles the span (time: 5 / 15 / 30 / 60 min / Max; mileage: 5 / 10 / 50 / 100 km / Max, meaning the most recent distance traveled); <b>Clear chart</b> erases the recorded data.</li>
<li>Line colors match the speed number: <span class="cN">blue = northbound</span>, <span class="cS">green = southbound</span>, <span class="cW">white = stopped</span>.</li>
<li>Only valid fixes are recorded; invalid or lost periods leave a gap. The y-axis top adjusts automatically (100 / 200 / 350 km/h).</li></ul>
<h4>Invalid fixes</h4><ul><li>A fix more than 200 m from the center line, or faster than 350 km/h, is treated as invalid, and speed and mileage keep the last valid state.</li></ul>
<h4>Other</h4><ul><li>The flag at the top left switches the language: 🇹🇼 中文, 🇯🇵 日本語, 🇬🇧 English.</li></ul>`,
 chart_back:m=>m+' min ago',chart_now:'now',st_init:'Not started',st_ok:'GPS OK',st_lost:s=>'GPS signal lost for '+s+' s; holding last valid data',st_demo:'Demo mode',st_demo_paused:'Demo mode (paused)',
 bad_off:d=>'Invalid fix: '+d+' m from the center line; holding last valid data',bad_speed:v=>'Invalid fix: speed '+v+' km/h; holding last valid data',
 s2:(d,a)=>'Off center line '+d+'  accuracy ±'+a+' m',
 err_perm:'Location permission denied. Please allow location in the browser settings.',err_pos:'Unable to get position',err_nosupport:'This browser does not support geolocation',
 err_nopos:'No position yet. Tap "Locate" first.',err_load:'Failed to load mileage data. Make sure hsr-data.json and the other files were uploaded together.'}
};
let LANG=(()=>{try{const s=localStorage.getItem('hsrlang');if(I18N[s])return s}catch(e){}const l=(navigator.language||'').slice(0,2);return I18N[l]?l:'zh'})();
const FLAGS={zh:'🇹🇼',ja:'🇯🇵',en:'🇬🇧'};
const $=id=>document.getElementById(id);
const t=(k,...a)=>{const v=I18N[LANG][k]??I18N.zh[k];return typeof v==='function'?v(...a):v};
function applyStatic(){
 document.documentElement.lang={zh:'zh-Hant',ja:'ja',en:'en'}[LANG];document.title=t('title');
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
 $('c1').textContent=t('car_n',1);$('c12').textContent=t('car_n',12);
 $('lang').textContent=FLAGS[LANG];$('htitle').textContent=t('help_title');$('hbody').innerHTML=t('help_body')}
