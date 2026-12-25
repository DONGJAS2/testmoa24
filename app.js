'use strict';
const $=id=>document.getElementById(id);
const icon=key=>MOA.icons[key];
let messageTimer;
function notify(message){
  $('status').textContent=message;clearTimeout(messageTimer);
  messageTimer=setTimeout(()=>$('status').textContent='',3300);
}
const isLive=location.protocol==='https:'&&/^(?:[a-z0-9-]+\.)*testmoa24\.com$/.test(location.hostname);
function track(event,quiz){if(isLive&&typeof window.gtag==='function')window.gtag('event',event,{quiz_id:quiz,page_location:location.origin+location.pathname});}
if(isLive){
 const include=(src,advert)=>{const node=document.createElement('script');node.async=true;node.src=src;if(advert)node.crossOrigin='anonymous';document.head.append(node)};
 window.dataLayer=window.dataLayer||[];
 window.gtag=function(){window.dataLayer.push(arguments)};
 window.gtag('js',new Date());window.gtag('config',MOA.ga,{page_location:location.origin+location.pathname});
 include('https://www.googletagmanager.com/gtag/js?id='+MOA.ga);
 include('https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+MOA.publisher,true);
}

const isHub=document.body.classList.contains('home');
if(!isHub){
 const currentSlug=$('data') ? JSON.parse($('data').textContent).slug : '';
 const options=MOA.slugs.filter(x=>x!==currentSlug);
 if($('random')){ $('random').setAttribute('aria-label','랜덤 테스트');
 $('random').onclick=()=>location.assign(options[Math.floor(Math.random()*options.length)]+'.html'); }
}
const atlasFor = num => num > 20 ? 'characters2.webp' : 'characters.webp';

(() => {
  function initHome() {
    const $ = selector => document.querySelector(selector);
    if (!document.body.classList.contains('home') || !$('#cards')) return;
    const cards = [...document.querySelectorAll('#cards .card')];
    const filters = [...document.querySelectorAll('[data-filter]')];
    const search = $('#search'), empty = $('#empty'), status = $('#status');
    const saved = $('.filters .saved');
    const favoritesKey = 'testmoa24.favorites.v1';
    const aliases = {
      1:'데이트 애정', 2:'반전 본모습', 3:'썸 신호', 4:'마음나이 정신나이',
      5:'집순이 집돌이', 6:'친구 인상', 7:'썸 호감', 8:'헤어짐',
      9:'쇼핑 지갑', 10:'귀차니즘 귀찮음', 11:'회사 업무', 12:'답장 채팅 카톡',
      13:'이상형', 14:'질투심', 15:'동물', 16:'감수성 감정', 17:'생존',
      18:'이미지', 19:'선택 결정장애', 20:'친구 단짝 베프',
      21:'첫만남 소개팅 데이트코스 커플',
      22:'다툼 싸움 화해 사과 갈등 해결 커플',
      23:'연인 애정표현 선물 칭찬 감동 커플',
      24:'썸남 썸녀 썸연락 카톡 답장 메시지 전화',
      25:'퍼스널컬러 색깔 컬러 성격테스트 색상 물감',
      26:'힐링 재충전 휴식 에너지 스트레스 해소',
      27:'리더십 리더유형 팀장 팀플 직장 회사',
      28:'적성 능력 특기 잠재력 직업',
      29:'단체채팅 단체톡 카톡 단톡 친구 모임',
      30:'여행지 여행메이트 해외여행 여행스타일 우정 단짝',
      31:'고민상담 공감 경청 조언 위로 상담유형',
      32:'자취 동거 기숙사 룸메 생활습관 친구 궁합',
      33:'커피 라떼 음료 카페메뉴 추천 디저트',
      34:'공부법 시험 학습유형 학생 집중',
      35:'주말취미 여가 취향 추천 취미생활',
      36:'야식추천 음식 메뉴 배달 먹거리 간식',
      37:'판타지직업 이세계 모험 마법사 RPG 게임',
      38:'슈퍼히어로 시간 공간 마법 능력 테스트',
      39:'고양이테스트 동물 집사 냥이 냥냥 반려묘',
      40:'심야서점 무인서점 책방 소설 독서 판타지'
    };
    const norm = str => str.normalize('NFC').toLowerCase().replace(/[\s·?.,!~]+/g,'');
    const keys = cards.map(card => norm(card.textContent + ' ' + card.dataset.cat + ' ' + (aliases[card.dataset.id] || '') + ' 테스트'));
    const questionLength=$('#questionLength');
    const fresh = $('#fresh');
    let active = '전체', newOnly = false, timer;
    function readFavorites() {
      try {
        const ids = JSON.parse(localStorage.getItem(favoritesKey));
        return new Set(Array.isArray(ids) ? ids.map(String).filter(id => cards.some(c => c.dataset.id === id)) : []);
      } catch { return new Set(); }
    }
    let favorites = readFavorites();
    function notice(message) {
      clearTimeout(timer);
      status.textContent = message;
      timer = setTimeout(() => { status.textContent = ''; }, 2100);
    }
    function filter() {
      const terms = search.value.trim().split(/\s+/).map(norm).filter(Boolean);
      const savedOnly = active === '찜한 테스트';
      filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === active)));
      saved.setAttribute('aria-label', '찜한 테스트 ' + favorites.size + '개');
      saved.title = '찜한 테스트 ' + favorites.size + '개';
      fresh?.setAttribute('aria-pressed', String(newOnly));
      let total = 0;
      cards.forEach((card,i) => {
        const liked = favorites.has(card.dataset.id);
        const heart = card.querySelector('.heart');
        heart.setAttribute('aria-pressed', String(liked));
        heart.setAttribute('aria-label', card.querySelector('h3').textContent + (liked ? ' 찜 해제' : ' 찜하기'));
        const include = active === '전체' || (savedOnly ? liked : card.dataset.cat === active);
        const lengthMatches=!questionLength?.value || (Number(card.dataset.id)>40 ? '5' : '12')===questionLength.value;
        card.hidden = !include || !lengthMatches || (newOnly && Number(card.dataset.id) <= 20) || !terms.every(word => keys[i].includes(word));
        if (!card.hidden) total++;
      });
      $('#heading').textContent = terms.length ? '검색 결과' : savedOnly ? active : active === '전체' && newOnly ? '신규 테스트' : active + ' 테스트';
      $('#count').textContent = String(total);
      empty.hidden = total > 0;
      if (!total) empty.querySelector('p').textContent = savedOnly && !favorites.size ?
        '아직 찜한 테스트가 없어요. 마음에 드는 테스트의 하트를 눌러 보세요.' : '조건에 맞는 테스트가 없어요. 다른 검색어나 카테고리를 골라 보세요.';
    }
    fresh?.addEventListener('click', () => {newOnly = !newOnly; filter();});
    filters.forEach(b => b.addEventListener('click', () => {
      active = b === saved && active === '찜한 테스트' ? '전체' : b.dataset.filter;
      filter();
    }));
    cards.forEach(card => {
      const button = card.querySelector('.heart'), id = card.dataset.id;
      button.addEventListener('click', () => {
        const adding = !favorites.has(id);
        if (adding) favorites.add(id); else favorites.delete(id);
        let stored = true;
        try {
          if (favorites.size) localStorage.setItem(favoritesKey, JSON.stringify([...favorites]));
          else localStorage.removeItem(favoritesKey);
        } catch { stored = false; }
        filter();
        if (card.hidden) ($('.card:not([hidden]) .heart') || $('#reset')).focus({preventScroll:true});
        notice(!stored ? '이 창에서만 찜 목록을 변경할 수 있어요.' : adding ? '찜한 테스트에 담았어요.' : '찜 목록에서 뺐어요.');
      });
    });
    $('#reset').addEventListener('click', () => {
      active = '전체'; newOnly = false; search.value = ''; if(questionLength)questionLength.value=''; filter(); filters[0].focus({preventScroll:true});
    });
    search.addEventListener('input', filter);
    questionLength?.addEventListener('change',filter);
    $('#clearFilters')?.addEventListener('click',()=>{active='전체';newOnly=false;search.value='';if(questionLength)questionLength.value='';filter();search.focus();});
    search.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.isComposing) {
        e.preventDefault();
        search.blur();
        $('#list').scrollIntoView({block:'start'});
      }
    });
    $('#random').addEventListener('click', () => {
      const visibleCards=cards.filter(c=>!c.hidden);
      const links = (visibleCards.length?visibleCards:cards).map(c => c.querySelector('a[href]')).filter(Boolean);
      if (links.length) location.assign(links[Math.floor(Math.random() * links.length)].href);
    });
    window.addEventListener('storage', e => {
      if (!e.key || e.key === favoritesKey) { favorites = readFavorites(); filter(); }
    });
    window.addEventListener('pageshow', e => {
      if (e.persisted) { favorites = readFavorites(); filter(); }
    });
    filter();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initHome, {once:true});
  else initHome();
})();

/* A local, portrait result card. All coordinates are output pixels. */
async function makeCard({title, name, desc, tags, image, rect, note = ''}) {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const c = canvas.getContext('2d');
  if (!c) throw new Error('이미지를 만들 수 없는 브라우저예요.');
  const plum = '#281E44', purple = '#6D49E8';
  const family = '"Pretendard","Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Noto Sans CJK KR",system-ui,sans-serif';
  c.textBaseline = 'middle';
  c.textAlign = 'center';
  c.imageSmoothingQuality = 'high';
  function box(x,y,w,h,r,fill) {
    c.beginPath();
    c.moveTo(x+r,y);
    c.arcTo(x+w,y,x+w,y+h,r);
    c.arcTo(x+w,y+h,x,y+h,r);
    c.arcTo(x,y+h,x,y,r);
    c.arcTo(x,y,x+w,y,r);
    c.closePath();
    if (fill) {c.fillStyle=fill; c.fill();}
  }
  function font(px, weight) {c.font = weight+' '+px+'px '+family;}
  const width = text => c.measureText(text).width;
  function line(text,x,y,max,px,weight,color) {
    font(px,weight);
    while (width(text)>max && px>24) font(--px,weight);
    c.fillStyle=color;
    c.fillText(text,x,y,max);
  }
  function star(x,y,r,color,tilt=0,points=4) {
    c.save();
    c.translate(x,y); c.rotate(tilt);
    const pts=[];
    for (let i=0;i<2*points;i++) {
      const a=i*Math.PI/points-Math.PI/2, d=i%2 ? r*(points===5 ? .57 : .29) : r;
      pts.push([Math.cos(a)*d, Math.sin(a)*d]);
    }
    c.beginPath();
    const last=pts[pts.length-1];
    c.moveTo(last[0]/2,(last[1]+pts[0][1])/2);
    pts.forEach(([a,b],i) => {
      const next=pts[(i+1)%pts.length];
      c.quadraticCurveTo(a,b,(a+next[0])/2,(b+next[1])/2);
    });
    c.closePath(); c.fillStyle=color; c.fill();
    if(points===5) {
      box(-10,-7,6,14,3,'#fff');
      box(4,-7,6,14,3,'#fff');
    }
    c.restore();
  }
  const bg = c.createLinearGradient(0,0,1030,1350);
  bg.addColorStop(0,'#E4DCFF'); bg.addColorStop(.56,'#F4EBFF'); bg.addColorStop(1,'#DEDFFF');
  c.fillStyle=bg; c.fillRect(0,0,1080,1350);
  c.save(); c.shadowColor='rgba(84,49,149,.14)'; c.shadowBlur=35; c.shadowOffsetY=12;
  box(48,48,984,1254,66,'#fff'); c.restore();
  star(143,133,44,purple,-.14,5);
  font(38,800);
  const brand='테스트모아24';
  c.textAlign='left'; c.fillStyle=plum; c.fillText(brand,193,135,249); c.textAlign='center';
  const titleWidth=Math.min(492, 966-193-Math.min(249,width(brand))-24);
  line(title,966-titleWidth/2,136,titleWidth,31,700,'#685E81');
  function rule(y) {
    c.save(); c.beginPath(); c.setLineDash([7,10]); c.lineWidth=3; c.strokeStyle='#E8E3F6';
    c.moveTo(115,y); c.lineTo(965,y); c.stroke(); c.restore();
  }
  rule(200);
  star(194,373,53,'#FFCD5E',.12);
  star(252,318,19,'#FFB8CE',.1);
  star(850,545,53,'#AC94FF',-.08);
  star(902,490,21,'#FFCE60',.19);
  for (const [x,y,t,color] of [[195,605,-.52,'#BAAAF8'],[874,318,.57,'#FBA8C0'],[230,547,.31,'#8ADBC8'],[828,356,-.33,'#8ADBC8']]) {
    c.save(); c.translate(x,y); c.rotate(t); box(-7,-16,14,32,7,color); c.restore();
  }
  c.save();
  c.shadowColor='rgba(69,44,124,.15)'; c.shadowOffsetY=10; c.shadowBlur=27;
  box(303,232,474,474,119,'white'); c.restore();
  c.save(); box(311,240,458,458,111); c.clip(); c.drawImage(image,...rect,311,240,458,458); c.restore();
  if (note) {
    font(30,700);
    const w = Math.min(780,width(note)+60);
    box(540-w/2,659,w,68,34,purple);
    line(note,540,694,w-38,30,700,'white');
  }
  line(name,540,note ? 809 : 793,846,72,800,plum);
  const labels = tags.map(tag => '#'+tag);
  let size=31, widths;
  do {
    font(size,700);
    widths=labels.map(t => Math.min(270,width(t)+48));
    if(widths.reduce((n,w)=>n+w,0)+28<=842) break;
    size--;
  } while(size>23);
  let x=(1080-widths.reduce((n,w)=>n+w,0)-28)/2;
  labels.forEach((t,i)=>{
    const w=widths[i], y=note?904:892;
    box(x,y-33,w,66,33,'#F2EEFF');
    line(t,x+w/2,y+2,w-28,size,700,'#6140C9');
    x+=w+14;
  });

  // Balance lines at Korean word boundaries and reward complete sentences.
  function wrap(text,limit) {
    const words = text.trim().split(/\s+/);
    const greedy = [];
    for (const w of words) {
      const i=greedy.length-1;
      if(i>=0 && width(greedy[i]+' '+w)<=limit) greedy[i]+=' '+w;
      else greedy.push(w);
    }
    const ideal=width(text)/greedy.length;
    const best=Array(words.length+1).fill(null);
    best[words.length]={cost:0, lines:[]};
    for(let i=words.length-1;i>=0;i--) {
      let s='';
      for(let j=i;j<words.length;j++) {
        s+=(s?' ':'')+words[j];
        const w=width(s);
        if(w>limit && j!==i) break;
        const next=best[j+1];
        const cost=next.cost+(w-ideal)**2+ideal**2*.75-(/[.!?]$/.test(s)?ideal**2*.04:0);
        if(!best[i] || cost<best[i].cost) best[i]={cost,lines:[s,...next.lines]};
      }
    }
    return best[0].lines;
  }
  let bodySize=36, lines;
  do {
    font(bodySize,500);
    lines=wrap(desc,828);
    if(lines.length<=4) break;
    bodySize--;
  } while(bodySize>27);
  if(lines.length>4) lines=wrap(desc.match(/^[^.!?]*[.!?]?/)[0],828).slice(0,4);
  const spacing=bodySize*1.48;
  lines.forEach((s,i)=>line(s,540,(note?1062:1055)+(i-(lines.length-1)/2)*spacing,828,bodySize,500,'#493F60'));
  rule(1186);
  line('testmoa24.com',540,1243,660,34,800,purple);
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>{
    if(blob) resolve(blob);
    else reject(new Error('결과 카드 저장에 실패했어요.'));
  },'image/png'));
}

if(document.body.classList.contains("quiz")){
const d=JSON.parse($('data').textContent),intro=$('intro'),more=$('more'),stage=$('stage');
const base = location.protocol==='file:' || isLive ? document.querySelector('link[rel=canonical]').href : location.origin+location.pathname;
const indexed=d.id===14||d.id===19;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const typeTags=id=>d.axes.map((pair,k)=>pair[(id>>(2-k))&1]);
const portraits=[[33,29,35,27,21,36,25,22],[23,31,24,29,34,21,4,33],[26,21,20,1,33,7,27,23],[24,31,18,16,12,29,25,23],[15,34,38,21,39,40,30,25],[30,39,27,29,40,5,32,26],[27,38,33,28,34,11,29,31],[34,28,40,39,4,18,35,32],[29,27,24,4,18,3,12,28],[30,38,18,17,27,3,29,15],[31,29,34,28,26,6,4,40],[32,4,36,26,33,34,30,29],[33,25,30,3,26,40,21,35],[34,27,4,11,3,29,28,38],[35,25,16,29,18,3,38,15],[19,33,28,38,26,4,27,36],[37,40,38,34,27,26,28,3],[26,38,22,28,37,30,32,29],[15,2,39,25,2,25,15,39],[23,40,35,18,34,37,25,4]];
const imageFor=(id,t=d.id)=>t>20?portraits[t-21][id]:t===15?[1,11,15,4,7,12,17,14][id]:t===1?[18,17,1,12,13,7,20,16][id]:[1,2,3,4,5,6,7,11,12,13,15,16,17,18,20][(id*7+t-1)%15];
function score(a){
 if(a.length!==12||!a.every(x=>x===0||x===1))throw Error('답변이 부족해요.');
 let id=0;
 for(let k=0;k<3;k++){
   const n=a[k]+a[k+3]+a[k+6]+a[k+9];
   id=2*id+(n===2?a[k]:Number(n>2));
 }
 return {id,n:a.filter(x=>x===0).length};
}
function tile(num){
 const [x,y,w,h]=MOA.rects[num-1];
 const [W,H]=MOA.atlasSizes[num>20?1:0];
 return '<span class="tile'+(num>20?' second':'')+'" aria-hidden="true" style="--w:'+100*W/w+'%;--h:'+100*H/h+'%;--x:'+100*x/(W-w)+'%;--y:'+100*y/(H-h)+'%"></span>';
}
function fragment({id,n}){return '#r='+id+(indexed&&Number.isInteger(n)?'-'+n:'')}
function readHash(hash){
 const m=/^#r=([0-7])(?:-(\d{1,2}))?$/.exec(hash);
 if(!m)return null;
 const id=Number(m[1]),n=m[2]===undefined?null:Number(m[2]);
 const zeros=3-((id>>2)+((id>>1)&1)+(id&1));
 if(indexed?(n===null||n<2*zeros||n>6+2*zeros):n!==null)return null;
 return {id,n};
}
let a=[],current=0,friend=null,now=null,savedURL='',busy=false;
const order=[0,1,0,1,0,1,1,0,1,0,1,0];
async function copy(url){
 try{await navigator.clipboard.writeText(url);notify('링크를 복사했어요. 친구에게 붙여넣어 보세요.')}
 catch(e){window.prompt('주소를 복사해 주세요.',url)}
}
async function share(url,title){
 if(navigator.share){
   try{await navigator.share({title,text:title,url});return}catch(e){if(e.name==='AbortError')return}
 }
 await copy(url);
}
function resetSaved(){if(savedURL)URL.revokeObjectURL(savedURL);savedURL=''}
function stageView(html,isQuestion=false){
 resetSaved();intro.hidden=true;stage.hidden=false;more.hidden=isQuestion;stage.innerHTML=html;
 window.scrollTo(0,0);
 const h=stage.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true});
}
function home(){
 a=[];current=0;friend=null;now=null;resetSaved();stage.innerHTML='';intro.hidden=false;stage.hidden=true;more.hidden=false;window.scrollTo(0,0);$('start').focus({preventScroll:true});
}
function begin(withFriend=null){
 a=[];current=0;friend=withFriend;now=null;track('quiz_start',d.slug);question();
}
function question(){
 const q=d.questions[current];
 const options=[order[current],1-order[current]];
 stageView('<section class="paper"><div class="row qtop"><span>'+esc(d.title)+'</span><span><b>'+String(current+1).padStart(2,'0')+'</b> / 12</span></div><div class="track"><i style="width:'+100*(current+1)/12+'%"></i></div>'+tile(d.id)+'<h1>'+esc(q[0])+'</h1>'+options.map((v,i)=>'<button class="option" data-answer="'+v+'" aria-pressed="'+(v===a[current])+'"><b>'+(i?'B':'A')+'</b><span>'+esc(q[1+v])+'</span></button>').join('')+'<div class="row"><button class="plain" id="back">'+icon('back')+(current?'이전 질문':'돌아가기')+'</button><button class="plain" id="restart">처음으로</button></div></section>',true);
 stage.querySelectorAll('[data-answer]').forEach(btn=>btn.onclick=event=>{
   if(!btn.isConnected||busy)return;
   a[current]=Number(btn.dataset.answer);
   if(current<11){current++;question()}else{track('quiz_complete',d.slug);showResult(score(a),false)}
 });
 $('back').onclick=()=>{if(current>0){current--;question()}else if(friend){showResult(friend,true)}else home()};
 $('restart').onclick=()=>{if(!current||confirm('지금까지 고른 답을 지우고 처음으로 돌아갈까요?'))home()};
}
function comparison(me,other){
 const f=typeTags(other.id),g=typeTags(me.id),same=f.filter((s,k)=>s===g[k]).length;
 const advice=['서로 다른 취향을 한 가지씩 골라 번갈아 경험해 보면 어때요?','둘 다 고른 한 가지가 오늘의 대화 주제예요. 서로 다른 두 선택도 들어 보세요.','둘이 다르게 고른 한 가지, 그때 무슨 생각을 했는지 물어보세요.','세 가지 기준이 모두 같아요. 고른 이유까지 같았는지 이야기해 보세요.'];
 return '<section class="compare"><h2>선택 기준의 공통점은 3개 중 '+same+'개</h2><p>친구는 ‘'+esc(d.results[other.id][0])+'’ 유형이에요.</p><table><thead><tr><th>나</th><th>친구</th><th>비교</th></tr></thead><tbody>'+g.map((s,i)=>'<tr><td>'+esc(s)+'</td><td>'+esc(f[i])+'</td><td>'+(s===f[i]?'같아요':'달라요')+'</td></tr>').join('')+'</tbody></table><p>'+advice[same]+'</p></section>';
}
function resultBasis(result,shared){
 const intro='<p>이 결과는 이 테스트의 창작된 분류 기준으로 계산한 선택 요약입니다. 심리 진단, 능력 평가, 관계의 적합성 점수가 아닙니다.</p>';
 if(shared||a.length!==12)return '<section class="answer-basis"><h2>결과를 읽는 법</h2>'+intro+'<p>공유된 링크에는 유형만(일부는 합계 포함) 담겨 있어 개별 응답과 동점 여부는 알 수 없어요.</p><a href="guide-result.html">결과 활용 가이드 →</a></section>';
 return '<section class="answer-basis"><h2>답변이 결과가 된 과정</h2>'+intro+'<dl>'+d.axes.map((pair,k)=>{
  const one=a[k]+a[k+3]+a[k+6]+a[k+9],zero=4-one;
  return '<div><dt>'+esc(pair[0])+' / '+esc(pair[1])+'</dt><dd>'+zero+'문항 / '+one+'문항'+(one===2?' (동점: 첫 응답 기준으로 유형 결정)':'')+'</dd></div>';
 }).join('')+'</dl><p>각 기준당 네 문항 중 더 많이 고른 방향을 유형에 반영했어요. 상황에 따라 달라질 수 있으며 점수가 높다고 더 좋은 것은 아니에요.</p><a href="guide-result.html">결과 활용 가이드 →</a></section>';
}
function showResult(result,shared){
 now=result;
 const {id,n}=result,[name,desc,tip]=d.results[id],tags=typeTags(id),img=imageFor(id);
 const note=indexed&&n!==null?(d.id===14?'질투 지수 ':'결정 고민 지수 ')+n+' / 12':'';
 const target=base+fragment(result);
 const similar=id^1,opposite=id^7;
 stageView('<section class="result"><span class="pill">'+(shared?'공유받은 결과':'나의 결과')+' · '+esc(d.title)+'</span>'+tile(img)+'<h1>'+esc(name)+'</h1>'+(note?'<p class="score">'+note+'</p>':'')+'<div class="chips">'+tags.map(t=>'<span>#'+esc(t)+'</span>').join('')+'</div><p>'+esc(desc)+'</p>'+
 (shared?'<button class="primary" id="compare" style="margin-top:20px">나도 해보고 친구와 비교하기 '+icon('arr')+'</button>':friend?comparison(result,friend):'')+
 '<div class="tip"><h2>오늘의 작은 제안</h2><p>'+esc(tip)+'</p></div>'+resultBasis(result,shared)+
 '<button id="share" class="primary">'+icon('share')+(shared?'이 결과 공유하기':'내 결과 공유하기')+'</button><div class="actions"><button class="sub" id="copy">'+icon('link')+'결과 링크 복사</button><button class="sub" id="save">'+icon('save')+'결과 카드 저장</button></div><div id="saveview" class="saveview" hidden></div><p class="caption">링크에 '+(indexed?'유형과 지수가':'유형이')+' 담겨요. 친구가 테스트하면 두 유형을 비교할 수 있어요.</p>'+
 '<section class="matches"><h2>유형 차이로 시작하는 대화</h2><h3><span>두 기준이 같은 유형</span>'+esc(d.results[similar][0])+'</h3><p>두 가지 성향이 같아요. ‘'+esc(tags[0])+'’, ‘'+esc(tags[1])+'’ 선택이 비슷해요. 실제로도 이유가 비슷한지 물어보세요.</p><h3><span>세 기준이 다른 유형</span>'+esc(d.results[opposite][0])+'</h3><p>세 가지 성향이 모두 달라요. ‘'+esc(tags[2])+'’ 또는 ‘'+esc(typeTags(opposite)[2])+'’ 중 어떤 쪽이 편한지 서로 물어봐요.</p></section>'+
 '<button class="plain" id="again">'+(shared?'혼자 테스트하기':'다시 테스트하기')+'</button><button class="plain" id="exit">처음으로</button></section>');
 if(shared)$('compare').onclick=()=>begin(result);
 $('again').onclick=()=>begin();$('exit').onclick=home;
 $('share').onclick=()=>share(target,d.title+' · '+name);
 $('copy').onclick=()=>copy(target);
 $('save').onclick=async function(){
   this.disabled=true;
   try{
     if(!savedURL){
       const image=new Image();image.src=atlasFor(img);await image.decode();
       const png=await makeCard({title:d.title,name,desc,tags,image,rect:MOA.rects[img-1],note});
       if(!this.isConnected)return;
       savedURL=URL.createObjectURL(png);
     }
     const link=document.createElement('a');link.href=savedURL;link.download='testmoa24-'+d.slug+'-'+(id+1)+'.png';
     document.body.append(link);link.click();link.remove();
     $('saveview').innerHTML='<img alt="저장할 결과 카드" src="'+savedURL+'"><p>저장이 안 되면 위 이미지를 길게 누르거나 오른쪽 클릭해 저장해 주세요.</p>';
     $('saveview').hidden=false;
   }catch(err){notify('카드를 만들지 못했어요. 다른 브라우저에서 시도해 주세요.')}
   finally{this.disabled=false}
 };
}
$('start').onclick=()=>begin();
$('link').onclick=()=>copy(base);

function route(){const r=readHash(location.hash);if(r)showResult(r,true);else if(location.hash===''&&!stage.hidden)home()}
window.addEventListener('hashchange',route);route();

}
