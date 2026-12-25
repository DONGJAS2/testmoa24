'use strict';(()=>{const cfg=JSON.parse(document.getElementById('config').textContent),form=document.getElementById('quiz'),result=document.getElementById('result'),err=document.getElementById('err');const n=cfg.profiles.length;const progress=document.createElement('p');progress.className='help quiz-progress';progress.setAttribute('role','status');form.prepend(progress);
function updateProgress(){progress.textContent=form.querySelectorAll('input[type=radio]:checked').length+' / '+cfg.questions+'문항 선택 완료';}
updateProgress();
function show(){const scores=Array(n).fill(0);for(let i=0;i<cfg.questions;i++){const checked=form.querySelector('input[name="q'+i+'"]:checked');if(!checked){err.textContent='모든 질문에 답해 주세요.';result.hidden=true;return}scores[Number(checked.value)]++}const max=Math.max(...scores),winners=scores.map((x,i)=>x===max?i:-1).filter(i=>i>=0);err.textContent='';copyStatus.textContent='';document.getElementById('resultTitle').textContent=winners.map(i=>cfg.profiles[i][0]).join(' · ');document.getElementById('resultDescription').textContent=winners.map(i=>cfg.profiles[i][1]).join(' ');document.getElementById('resultAction').textContent=winners.map(i=>cfg.profiles[i][2]).join(' ');document.getElementById('distribution').textContent=scores.map((s,i)=>cfg.profiles[i][0]+' '+s+'문항').join(' · ');document.getElementById('resultNote').textContent=winners.length>1?'동점이므로 두 가지 이상의 취향이 같이 나타났어요.':'응답에서 가장 많이 나타난 선택 유형을 표시했어요.';result.hidden=false;result.scrollIntoView({behavior:'smooth',block:'start'});result.focus()}
form.addEventListener('submit',e=>{e.preventDefault();show()});form.addEventListener('change',()=>{result.hidden=true;err.textContent='';updateProgress();});form.addEventListener('reset',()=>{result.hidden=true;err.textContent='';queueMicrotask(updateProgress);});const copyStatus=document.createElement('p');copyStatus.setAttribute('role','status');copyStatus.className='help';result.append(copyStatus);document.getElementById('copy').onclick=async()=>{const text='나의 선택 유형: '+document.getElementById('resultTitle').textContent+' (재미용 테스트) | '+(document.querySelector('link[rel=canonical]')?.href||location.origin+location.pathname);try{await navigator.clipboard.writeText(text);copyStatus.textContent='유형 이름과 테스트 링크를 복사했어요. 링크를 열면 새 테스트를 시작합니다.'}catch{copyStatus.textContent='복사하지 못했어요. 결과를 직접 선택해 복사하세요.'}};document.getElementById('copy').textContent='유형 이름과 테스트 링크 복사';document.getElementById('retry').onclick=()=>{form.reset();form.scrollIntoView({block:'start'});form.querySelector('input')?.focus({preventScroll:true})}})();
;(function setup(cfg) {
  if(location.origin!==cfg.origin) return;
  const canonicalNode=document.querySelector('link[rel="canonical"]');
  if(!canonicalNode) return;
  const actual=location.pathname.replace(/^\/|\/$/g,'').replace(/\.html$/,'');
  if(!Object.hasOwn(cfg.titles,actual)||canonicalNode.href!==cfg.origin+'/'+actual) return;
  const canonical=canonicalNode.href;
  if(!location.search&&!location.hash&&!document.querySelector('script[src*="pagead/js/adsbygoogle.js"]')){
    const ad=document.createElement('script');ad.async=true;ad.crossOrigin='anonymous';ad.referrerPolicy='no-referrer';ad.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+cfg.publisher;document.head.append(ad);
  }
  const main=document.querySelector('main'),footer=document.querySelector('footer div')||document.querySelector('footer');
  if(!main||!footer||document.getElementById('moaStatsPrompt'))return;
  const key=cfg.brand+'-visit-stats-v1';
  let frame=null;
  const panel=document.createElement('aside');panel.className='panel';panel.id='moaStatsPrompt';panel.hidden=true;panel.setAttribute('aria-labelledby','moaStatsTitle');
  const h=document.createElement('h2');h.id='moaStatsTitle';h.textContent='방문 통계 쿠키';
  const p=document.createElement('p');p.textContent='동의하면 Google 애널리틱스로 페이지 방문을 집계합니다. '+cfg.mode+'는 방문 통계에 포함하지 않습니다. 거절해도 기능은 그대로 이용할 수 있습니다. 광고 쿠키와는 별도입니다.';
  const actions=document.createElement('div');actions.className='actions';
  function button(label){const x=document.createElement('button');x.type='button';x.className='secondary';x.textContent=label;return x;}
  const no=button('거절'),yes=button('동의'),settings=button('통계 쿠키 설정');
  settings.setAttribute('aria-controls',panel.id);settings.setAttribute('aria-expanded','false');
  actions.append(no,yes);panel.append(h,p,actions);main.append(panel);footer.append(settings);
  function saved(){try{return localStorage.getItem(key)}catch{return null}}
  function show(open){panel.hidden=!open;settings.setAttribute('aria-expanded',String(open));}
  function start(){
    if(frame)return;
    frame=document.createElement('iframe');frame.hidden=true;frame.title='페이지 방문 통계';frame.referrerPolicy='no-referrer';frame.dataset.canonical=canonical;frame.dataset.statsAllowed='yes';frame.src='/moa-visit';document.body.append(frame);
  }
  function stop(){
    if(frame){try{frame.contentWindow['ga-disable-'+cfg.id]=true}catch{}frame.remove();frame=null}
    try{for(const name of ['_ga','_ga_'+cfg.id.slice(2)])document.cookie=name+'=; Max-Age=0; Path=/; Secure; SameSite=Lax'}catch{}
  }
  function apply(choice){
    const accepted=choice==='yes',declined=choice==='no';yes.setAttribute('aria-pressed',String(accepted));no.setAttribute('aria-pressed',String(declined));settings.textContent='통계 쿠키 설정'+(accepted?' · 동의':declined?' · 거절':'');show(!accepted&&!declined);
    if(accepted)start();else if(frame||declined)stop();
  }
  function choose(choice){try{localStorage.setItem(key,choice)}catch{}apply(choice);settings.focus();}
  yes.onclick=()=>choose('yes');no.onclick=()=>choose('no');
  settings.onclick=()=>{show(true);no.focus();};
  addEventListener('storage',e=>{if(e.key===key||e.key===null)apply(saved())});
  addEventListener('pageshow',e=>{if(e.persisted)apply(saved())});
  apply(saved());
})({"id":"G-WFMEGWPPKM","brand":"테스트모아24","mode":"개별 선택과 결과 유형","origin":"https://testmoa24.com","publisher":"ca-pub-9264947296424606","titles":{"craft-workshop":"원데이 클래스 작업 취향 테스트 | 테스트모아24","morning-routine":"하루 시작 준비 취향 테스트 | 테스트모아24","comic-role":"만화 한 컷 창작 역할 테스트 | 테스트모아24","museum-route":"미술관 관람 스타일 테스트 | 테스트모아24","playlist-style":"플레이리스트 만드는 방식 테스트 | 테스트모아24","workspace-style":"작업 공간 꾸미기 취향 테스트 | 테스트모아24","home-project":"집안 작은 프로젝트 진행 유형 | 테스트모아24","grocery-route":"장보기 동선 스타일 테스트 | 테스트모아24","neighborhood-walk":"동네 산책 탐험 유형 | 테스트모아24","reading-club":"독서 모임에서 나의 역할은? | 테스트모아24","rainy-day":"비 오는 날 여가 취향 테스트 | 테스트모아24","stationery-style":"문구·필기 도구 취향 | 테스트모아24","postcard-designer":"엽서 디자인 유형 테스트 | 테스트모아24","home-decor":"집 안 분위기 연출 취향 | 테스트모아24","photo-archive":"사진 기록 정리 스타일 테스트 | 테스트모아24","picnic-plan":"피크닉 준비 스타일 테스트 | 테스트모아24","boardgame-role":"보드게임 역할 테스트 | 테스트모아24","lighthouse-story":"등대 지기의 상상 역할 테스트 | 테스트모아24","library-pick":"도서관 책 고르는 취향 테스트 | 테스트모아24","robot-helper":"나만의 상상 로봇 조수 유형 | 테스트모아24","space-station":"우주 정거장 상상 속 역할 | 테스트모아24","miniature-town":"미니어처 마을 만들기 역할 | 테스트모아24","train-mystery":"추리 소설 속 관찰 역할 | 테스트모아24","festival-booth":"작은 축제 부스 기획 취향 | 테스트모아24","secret-garden":"비밀 정원 꾸미기 유형 | 테스트모아24","gift-wrap":"선물 포장 취향 테스트 | 테스트모아24","window-shopping":"전시 쇼윈도 구경 스타일 | 테스트모아24","feedback-style":"친구와 피드백 나누는 스타일 | 테스트모아24","cook-together":"함께 요리할 때 내 역할은? | 테스트모아24","time-capsule":"타임캡슐에 남길 기록 유형 | 테스트모아24"}});
