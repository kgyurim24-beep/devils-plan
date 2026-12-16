const asset = name => `assets/${name}.webp`;
const icons = {
  home:'<path d="m3 10 9-7 9 7v11h-6v-7H9v7H3z"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx=".6"/><rect x="14" y="3" width="7" height="7" rx=".6"/><rect x="3" y="14" width="7" height="7" rx=".6"/><rect x="14" y="14" width="7" height="7" rx=".6"/>',
  play:'<path d="m4 3 17 9L4 21z"/>',
  layers:'<path d="m12 3 10 6-10 6L2 9zM2 13l10 6 10-6M2 17l10 6 10-6"/>',
  bell:'<path fill="currentColor" stroke-width=".7" d="M4 18h16c-2-2-3-4-3-8a5 5 0 0 0-4-5V3h-2v2a5 5 0 0 0-4 5c0 4-1 6-3 8zm5 1a3 3 0 0 0 6 0"/>',
  chat:'<path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-8.8 14.7L2 22l5.4-1.3A10 10 0 1 0 12 2"/><path stroke="#1b0a0b" stroke-width="2" d="M8 11h.1m3.9 0h.1m3.9 0h.1"/>',
  search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  back:'<path d="m15 4-8 8 8 8"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  puzzle:'<path d="M3 3h6a3 3 0 1 0 6 0h6v6a3 3 0 1 0 0 6v6h-6a3 3 0 1 0-6 0H3v-6a3 3 0 1 0 0-6z"/>',
  swap:'<path d="M20 4v6h-6M4 20v-6h6M20 10a8 8 0 0 0-14-4L4 9m0 5a8 8 0 0 0 14 4l2-3"/>',
  send:'<path d="m3 10 18-7-7 18-4-8zM10 13l11-10"/>',
  bag:'<rect x="3" y="8" width="18" height="13" rx="1"/><path d="M8 8V3h8v5M3 14h18"/>',
  signal:'<path stroke-width="3" d="M4 20v-5m5 5V9m5 11V5m5 15V1"/>',
  wifi:'<path d="M2 8a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 4a6 6 0 0 1 8 0m-4 4h.1"/>',
  battery:'<rect x="2" y="6" width="19" height="12" rx="2"/><path d="M23 10v4"/><rect x="4.5" y="8.5" width="14" height="7" rx=".6" fill="currentColor" stroke="none"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 19h4"/>',
  monitor:'<rect x="2" y="3" width="20" height="14" rx="1"/><path d="M8 21h8m-4-4v4"/>'
};
const icon = k => `<svg aria-hidden="true" viewBox="0 0 24 24">${icons[k]||''}</svg>`;
const games = [
  {id:'wall',name:'벽바둑',type:'Main Games',number:2,desc:'벽으로 길을 막고, 영역을 넓히는\n전략 바둑',detail:'벽과 바둑돌의 배치를 활용해 이동 경로와 영역을 판단하는 전략 게임. 상대가 선택할 수 있는 수를 읽고 자신의 영역을 넓히는 것이 핵심입니다.',piece:'stones'},
  {id:'knight',name:'기사의 여행',type:'Main Games',number:1,desc:'나이트의 이동 규칙을 활용한,\n경로 추리 퍼즐 게임',detail:'체스의 나이트 이동 규칙을 바탕으로 가능한 경로를 추론하는 퍼즐. 다음 수를 예측하고 선택의 흐름을 계획해 보세요.',piece:'knight'},
  {id:'poker',name:'기억 포커',type:'Mind Games',number:4,desc:'기억이 곧 패가 되는,\n기억력과 심리의 포커 게임',detail:'카드의 정보를 기억하고 상대방의 선택을 추론하는 심리·기억력 게임. 관찰력과 정보 활용이 중요한 전략 요소입니다.',piece:'card'},
  {id:'bagh',name:'바그찰',type:'Strategy Games',number:3,desc:'호랑이와 염소의 치열한 수 싸움,\n비대칭 전략 보드게임',detail:'호랑이와 염소가 서로 다른 목표와 전략을 가지고 대결하는 비대칭 보드게임. 제한된 이동과 포위의 가능성을 판단해야 합니다.',piece:'coin'}
];
const players = [
  {id:'jangdongmin',name:'장동민',number:'01',bio:'뛰어난 상황 판단력과 심리전,\n노련한 전략으로 게임의 흐름을 주도하는\n플레이어'},
  {id:'hyunkyung',name:'현경렬',number:'02',bio:'서울대학교 컴퓨터공학 박사이자\n구글 출신 엔지니어로, 논리적 사고와\n치밀한 분석력이 돋보이는\n플레이어'},
  {id:'junghyun',name:'정현규',number:'03',bio:'논리적인 추론과 침착한 판단으로\n게임의 상황을 분석하는 플레이어'}
];
const pieces = {knight:{name:'나이트 피스',img:'piece-knight'},stones:{name:'바둑돌 피스',img:'piece-stones'},card:{name:'카드 피스',img:'piece-card'},coin:{name:'DP 코인 피스',img:'piece-coin'},hourglass:{name:'모래시계 피스',img:'piece-hourglass'}};
const defaults = [null,'knight','stones','card','coin',null,'hourglass',null,null,null,null,null];
const get = (key,fallback) => {try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const put = (key,v) => {try{localStorage.setItem(key,JSON.stringify(v))}catch{/* storage is optional */}};
let slots = get('dp-pieces-v1',defaults.slice());
let activities = get('dp-activities-v1',[]);
let selectedFilter = 'All', collectionTab = 'owned', choices = [], activeAction = '';
const routes=['home','games','players','collection'];
const params=new URLSearchParams(location.search);
let force=params.get('view');
const isMobile=()=>force==='mobile'||(force!=='desktop'&&innerWidth<=740);
const page=()=>routes.includes(location.hash.slice(1))?location.hash.slice(1):'home';
const currentView=()=>isMobile()?'mobile':'desktop';
const app=document.querySelector('#app'), dialog=document.querySelector('#dialog'), content=document.querySelector('#dialog-content');
const active=(r,p)=>r===p?' aria-current="page"':'';
const logo=()=>`<a class="brand" href="#home" aria-label="Devil’s Plan 홈"><img src="${asset('logo')}" alt="Devil’s Plan"></a>`;
const desktopHeader=p=>`<header class="site-header">${logo()}<nav class="site-links" aria-label="주 메뉴"><a href="#home"${active('home',p)}>ABOUT</a><button data-modal="episodes">EPISODES</button><a href="#players"${active('players',p)}>PLAYERS</a><a href="#games"${active('games',p)}>GAME RULES</a><div class="gallery"><button class="gallery-toggle" data-gallery aria-expanded="false">GALLERY ${icon('down')}</button><div class="gallery-menu" hidden><button data-go="games">게임 갤러리</button><button data-go="players">플레이어</button><button data-go="collection">피스 컬렉션</button></div></div></nav><div class="header-tools"><div class="search-wrap">${icon('search')}<input type="search" aria-label="게임과 플레이어 검색" autocomplete="off" id="search"><div class="search-results" id="search-results" hidden></div></div><button class="header-pill" data-go="collection">시리즈 컬렉션</button><button class="header-pill secondary" data-modal="contact">CONTACT</button><button class="icon-btn" aria-label="알림" data-modal="notifications">${icon('bell')}</button><button class="icon-btn" aria-label="메시지" data-modal="messages">${icon('chat')}</button></div></header>`;
const desktopHome=()=>`<main class="desktop-home" id="main"><img class="hood" src="${asset('hood-art')}" alt="붉은 후드를 쓴 가면 인물"><h1 class="main-heading"><span>Devil’s</span><span>Plan</span></h1><div class="home-keywords"><span>STRATEGY</span><span>TRUST</span><span>BETRAYAL</span><span>BRAIN GAME</span></div><section class="home-intro"><h2>Mind Game</h2><p>Devil's Plan은 전략, 신뢰, 배신, 그리고 연합이<br>맞물리는 치열한 두뇌 서바이벌 게임입니다.<br>최고의 플레이어들이 한자리에 모여,<br>지성과 심리를 무기로 끝까지 살아남기 위한<br>고도의 게임을 펼칩니다.</p></section></main>`;
const desktopCard=g=>`<button class="desktop-game-card" data-game="${g.id}"><div class="card-information"><h2>${g.name}</h2><p>${g.desc}</p><span class="game-number">${g.number}</span></div><img src="${asset(g.id)}" alt="${g.name} 게임 이미지"></button>`;
const desktopGames=()=>`<main class="desktop-games" id="main"><div class="orbit" aria-hidden="true"><div class="orb-core"></div></div><section class="games-intro"><p class="eyebrow">DEVIL’S PLAN</p><h1>Games.</h1><p class="intro-line">두뇌, 전략, 그리고 심리전.<br>데블스 플랜의 대표 게임들을 소개합니다.</p></section><section class="desktop-game-grid" aria-label="게임 목록"><div class="game-stack left">${desktopCard(games[0])}${desktopCard(games[2])}</div><div class="game-stack">${desktopCard(games[1])}${desktopCard(games[3])}</div></section></main>`;
const desktopPlayers=()=>`<main id="main" class="desktop-players"><h1 class="players-title">Our Players.</h1><div class="player-rail" aria-hidden="true"></div><span class="rail-logo">DEVIL’S PLAN</span><nav class="rail-nav" aria-label="플레이어 바로가기">${players.map((p,i)=>`<button data-scroll-player="${i}">${p.number}</button>`).join('')}</nav>${players.map(p=>`<button id="player-${p.id}" class="player" data-player="${p.id}"><div class="player-image"><img src="${asset(p.id)}" alt="${p.name}"><span class="player-id">PLAYER ${p.number}</span><span class="player-number">${Number(p.number)}</span></div><div class="player-copy"><h2>${p.name}</h2><p>${p.bio}</p></div></button>`).join('')}</main>`;
const status=()=>`<div class="statusbar" aria-hidden="true"><span>9:41</span><span class="status-icons">${icon('signal')}${icon('wifi')}${icon('battery')}</span></div>`;
const mobileHead=(title,home=false)=>`<header class="mobile-head">${home?`${logo()}<button class="mobile-bell" aria-label="알림" data-modal="notifications">${icon('bell')}</button>`:`<button class="back" data-go="home" aria-label="홈으로 돌아가기">${icon('back')}</button><h1>${title}</h1>`}</header>`;
const mobileNav=p=>`<nav class="mobile-nav" aria-label="하단 메뉴"><button data-go="home" aria-label="홈"${active('home',p)}>${icon('home')}</button><button data-go="games" aria-label="게임 탐색"${active('games',p)}>${icon('grid')}</button><button data-modal="episodes" aria-label="에피소드">${icon('play')}</button><button data-go="collection" aria-label="피스 컬렉션"${active('collection',p)}>${icon('layers')}</button></nav><div class="home-indicator" aria-hidden="true"></div>`;
const mobileHome=()=>`<main id="main" class="mobile-screen mobile-home">${status()}${mobileHead('',true)}<h1 class="sr-only">Devil’s Plan</h1><img class="mobile-title" src="${asset('mobile-title')}" alt="Devil’s Plan"><img class="mobile-hood" src="${asset('hood-art')}" alt="붉은 후드와 빛나는 가면"><button class="mobile-hero-cta" data-go="games">게임 탐색 ${icon('chevron')}</button>${mobileNav('home')}</main>`;
const mobileCard=g=>`<button class="mobile-game-card" data-game="${g.id}"><img src="${asset(g.id)}" alt="${g.name}"><span class="game-arrow">${icon('chevron')}</span><div class="mobile-card-copy"><p>${g.type}</p><h3>${g.name}</h3></div></button>`;
const filteredGames=()=>selectedFilter==='All'?games:games.filter(g=>g.type===selectedFilter);
const mobileGames=()=>`<main id="main" class="mobile-screen mobile-games">${status()}${mobileHead('게임 탐색')}<div class="mobile-game-intro"><h2>게임을 탐색해 보세요</h2><p>다양한 게임과 룰을 확인하고<br>원하는 게임을 선택하세요</p></div><div class="game-filter" aria-label="게임 분류">${['All','Main Games','Mind Games','Strategy Games'].map(f=>`<button aria-pressed="${selectedFilter===f}" data-filter="${f}">${f}</button>`).join('')}</div><section class="mobile-game-grid" id="game-grid" aria-label="게임 목록">${filteredGames().map(mobileCard).join('')}</section>${mobileNav('games')}</main>`;
const collectionActions=[['puzzle','조합하기'],['swap','거래하기'],['send','전달하기'],['bag','사용하기']];
const tabViews=[['activities','활동 내역'],['owned','보유 피스'],['limited','한정 피스']];
const collectionView=()=>{
  if(collectionTab==='activities')return activities.length?`<ul class="activity-list">${activities.map(a=>`<li><span>${a.label}</span><small>${a.date}</small></li>`).join('')}</ul>`:`<p class="activity-empty">아직 활동 내역이 없습니다.</p>`;
  if(collectionTab==='limited')return `<p class="activity-empty">한정 피스를 획득하면 여기에 표시됩니다.</p>`;
  return `<div class="piece-grid">${slots.map((id,i)=>id&&pieces[id]?`<button class="piece-item" data-piece="${id}" aria-label="${pieces[id].name}"><img src="${asset(pieces[id].img)}" alt="${pieces[id].name}"></button>`:`<button class="piece-item piece-empty" data-empty="${i}" aria-label="빈 피스 슬롯 ${i+1}, 게임 탐색">＋</button>`).join('')}</div>`;
};
const collectionContent=()=>`<div class="collection-content"><div class="collection-banner"><img src="${asset('puzzle-banner')}" alt="금속 퍼즐 피스"><div class="collection-banner-copy"><div class="small-label">COLLECTION</div><h2>컬렉션 피스</h2><p>게임을 통해 획득한 피스를<br>모아보세요.</p></div></div><div class="collection-actions">${collectionActions.map(([ico,name])=>`<button class="collection-action" data-action="${name}">${icon(ico)}<span>${name}</span></button>`).join('')}</div><div class="collection-tabs" role="tablist" aria-label="피스 분류">${tabViews.map(([id,label])=>`<button role="tab" aria-selected="${id===collectionTab}" data-tab="${id}">${label}</button>`).join('')}</div><section class="collection-tab-view" id="collection-view" role="tabpanel">${collectionView()}</section></div>`;
const mobileCollection=()=>`<main id="main" class="mobile-screen mobile-collection">${status()}${mobileHead('피스 컬렉션')}${collectionContent()}${mobileNav('collection')}</main>`;
const desktopCollection=()=>`<main id="main" class="desktop-collection"><h1>피스 컬렉션</h1>${collectionContent()}</main>`;
const mobilePlayers=()=>`<main id="main" class="mobile-screen mobile-games">${status()}${mobileHead('Our Players.')}<div class="mobile-player-list">${players.map(p=>`<button class="mobile-player" data-player="${p.id}"><img src="${asset(p.id)}" alt="${p.name}"><div><h2>${p.name}</h2><p>${p.bio}</p></div></button>`).join('')}</div>${mobileNav('players')}</main>`;
function render(){
  const p=page(), mobile=isMobile();
  document.body.classList.toggle('desktop-forced',mobile&&force==='mobile'&&innerWidth>740);
  if(mobile){app.innerHTML=`<div class="mobile-shell">${({home:mobileHome,games:mobileGames,collection:mobileCollection,players:mobilePlayers})[p]()}</div>${force==='mobile'&&innerWidth>740?`<a class="view-switch" href="?view=desktop#${p}">${icon('monitor')} 웹사이트 보기</a>`:''}`}
  else{app.innerHTML=`<div class="desktop">${desktopHeader(p)}${({home:desktopHome,games:desktopGames,players:desktopPlayers,collection:desktopCollection})[p]()}</div><a class="view-switch" href="?view=mobile#${p}">${icon('phone')} 모바일 화면 보기</a>`}
  document.title=`Devil’s Plan${p==='home'?'':' — '+({games:'Games',players:'Our Players',collection:'Collection'})[p]}`;
}
function navigate(p){if(!routes.includes(p))return;if(dialog.open)dialog.close();if(page()===p){render();scrollTo(0,0)}else location.hash=p}
window.addEventListener('hashchange',()=>{render();scrollTo(0,0)});
let lastView=currentView();window.addEventListener('resize',()=>{if(currentView()!==lastView){lastView=currentView();render()}});
function openDialog(markup){content.innerHTML=`<section class="dialog-inner"><button data-close class="dialog-close" aria-label="닫기">${icon('close')}</button>${markup}</section>`;if(!dialog.open)dialog.showModal();dialog.querySelector('.dialog-close').focus()}
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
let toastTimer;function toast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2600)}
function record(label){activities.unshift({label,date:new Date().toLocaleDateString('ko-KR')});activities=activities.slice(0,20);put('dp-activities-v1',activities);put('dp-pieces-v1',slots)}
function acquire(id){if(slots.includes(id)){toast('이미 보유한 피스입니다.');return}const idx=slots.indexOf(null);if(idx<0){toast('컬렉션 슬롯이 가득 찼습니다.');return}slots[idx]=id;record(`${pieces[id].name} 획득`);dialog.close();toast(`${pieces[id].name} 획득!`);if(page()==='collection')render()}
function gameDetail(id){const g=games.find(v=>v.id===id);if(!g)return;openDialog(`<img class="dialog-art" src="${asset(g.id)}" alt="${g.name}"><div class="dialog-kind">${g.type}</div><h2>${g.name}</h2><p>${g.desc.replace('\n',' ')}</p><h3>게임 소개</h3><p>${g.detail}</p><p class="notice">이 화면은 디자인 프로토타입으로, 실제 게임 플레이 대신 게임 소개와 피스 컬렉션 기능을 체험할 수 있습니다.</p><button class="primary" data-acquire="${g.piece}">샘플 피스 확인</button><button class="secondary" data-go="collection">피스 컬렉션 보기</button>`)}
function playerDetail(id){const p=players.find(x=>x.id===id);if(!p)return;openDialog(`<img class="dialog-portrait" src="${asset(p.id)}" alt="${p.name}"><div class="dialog-kind">PLAYER ${p.number}</div><h2>${p.name}</h2><p>${p.bio.replaceAll('\n',' ')}</p><button class="secondary" data-close>닫기</button>`)}
function pieceDetail(id){const p=pieces[id];if(!p)return;openDialog(`<img class="dialog-piece" src="${asset(p.img)}" alt="${p.name}"><div class="dialog-kind">COLLECTION PIECE</div><h2>${p.name}</h2><p>보유 중인 컬렉션 피스입니다.</p><button class="primary" data-action="사용하기" data-preselect="${id}">피스 사용하기</button><button class="secondary" data-close>닫기</button>`)}
function actionDialog(action,preselect){activeAction=action;choices=preselect?[preselect]:[];const required=action==='조합하기'?2:1;const unique=[...new Set(slots.filter(Boolean))];openDialog(`<div class="dialog-kind">PIECE COLLECTION</div><h2>${action}</h2><p>${required===2?'조합할 피스 두 개를 선택하세요.':'피스 한 개를 선택하세요.'}</p><div class="piece-choices">${unique.map(id=>`<button class="choice" data-choice="${id}" aria-pressed="${choices.includes(id)}"><img src="${asset(pieces[id].img)}" alt="">${pieces[id].name}</button>`).join('')}</div><p class="notice" style="margin-top:16px">실제 거래·전달이 아닌, 이 기기에만 저장되는 시연용 기능입니다.</p><button class="primary" data-confirm-action>확인</button>`)}
function confirmAction(){const required=activeAction==='조합하기'?2:1;if(choices.length!==required){toast(`피스 ${required}개를 선택해 주세요.`);return}record(`${activeAction} · ${choices.map(id=>pieces[id].name).join(', ')}`);dialog.close();toast(`${activeAction} 체험을 완료했습니다.`);if(page()==='collection')render()}
const modalContent={
  episodes:()=>`<div class="dialog-kind">EPISODES</div><h2>에피소드</h2><p>전략과 심리전으로 펼쳐지는 데블스 플랜의 세계를 살펴보세요.</p><button class="primary" data-go="games">대표 게임 탐색</button><button class="secondary" data-go="players">플레이어 보기</button>`,
  notifications:()=>`<h2>알림</h2><p>${activities.length?`최근 활동: ${activities[0].label}`:'새로운 알림이 없습니다.'}</p><button class="secondary" data-close>닫기</button>`,
  messages:()=>`<h2>메시지</h2><p>받은 메시지가 없습니다.</p><button class="secondary" data-modal="contact">문의하기</button>`,
  contact:()=>`<div class="dialog-kind">CONTACT</div><h2>문의하기</h2><p>이 화면은 학교 디자인 프로젝트의 문의 양식 시연입니다.</p><form id="contact-form"><label class="field">이름<input name="name" autocomplete="name" required placeholder="이름"></label><label class="field">문의 내용<textarea name="message" required placeholder="문의 내용을 입력하세요"></textarea></label><button class="primary" type="submit">문의 양식 확인</button></form><p class="notice">외부로 전송되지 않습니다.</p>`
};
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a');if(!b)return;
  const d=b.dataset;
  if('close'in d){dialog.close();return}
  if(d.go){navigate(d.go);return}
  if(d.game){gameDetail(d.game);return}
  if(d.player){playerDetail(d.player);return}
  if(d.modal&&modalContent[d.modal]){openDialog(modalContent[d.modal]());return}
  if(d.filter){selectedFilter=d.filter;document.querySelectorAll('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.filter===selectedFilter)));document.querySelector('#game-grid').innerHTML=filteredGames().map(mobileCard).join('');return}
  if(d.tab){collectionTab=d.tab;document.querySelectorAll('[data-tab]').forEach(el=>el.setAttribute('aria-selected',String(el.dataset.tab===collectionTab)));document.querySelector('#collection-view').innerHTML=collectionView();return}
  if(d.piece){pieceDetail(d.piece);return}
  if('empty'in d){navigate('games');return}
  if(d.acquire){acquire(d.acquire);return}
  if(d.action){actionDialog(d.action,d.preselect);return}
  if(d.choice){const required=activeAction==='조합하기'?2:1;const id=d.choice;if(choices.includes(id))choices=choices.filter(x=>x!==id);else if(required===1)choices=[id];else if(choices.length<2)choices.push(id);else {toast('두 개의 피스만 선택할 수 있습니다.');return}document.querySelectorAll('[data-choice]').forEach(el=>el.setAttribute('aria-pressed',String(choices.includes(el.dataset.choice))));return}
  if('confirmAction'in d){confirmAction();return}
  if('gallery'in d){const menu=document.querySelector('.gallery-menu');menu.hidden=!menu.hidden;b.setAttribute('aria-expanded',String(!menu.hidden));return}
  if('scrollPlayer'in d){document.querySelector('#player-'+players[Number(d.scrollPlayer)].id)?.scrollIntoView({behavior:'smooth',block:'center'});return}
});
document.addEventListener('input',e=>{if(e.target.id!=='search')return;const q=e.target.value.toLowerCase().trim(),el=document.querySelector('#search-results');if(!q){el.hidden=true;return}const matches=[...games.filter(g=>(g.name+' '+g.type).toLowerCase().includes(q)).map(g=>`<button data-game="${g.id}">${g.name}</button>`),...players.filter(p=>p.name.includes(q)).map(p=>`<button data-player="${p.id}">${p.name}</button>`)];el.innerHTML=matches.length?matches.join(''):'<p>검색 결과가 없습니다.</p>';el.hidden=false});
document.addEventListener('submit',e=>{if(e.target.id==='contact-form'){e.preventDefault();dialog.close();toast('문의 양식 시연을 완료했습니다.')}});
document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap')){const results=document.querySelector('#search-results');if(results)results.hidden=true}if(!e.target.closest('.gallery')){const menu=document.querySelector('.gallery-menu');if(menu){menu.hidden=true;document.querySelector('.gallery-toggle').setAttribute('aria-expanded','false')}}});
render();
