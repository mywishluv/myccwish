// ==UserScript==
// @name         📔 크래커 다이어리
// @namespace    cracker-diary-integrated
// @version      2.9.1
// @description  크래커 사용량 달력, 월별 통계, 절약 목표, 일기장 꾸미기 기능
// @author       muz
// @downloadURL  https://github.com/mywishluv/myccwish/raw/refs/heads/main/Cracker-newDiary.user.js
// @updateURL    https://github.com/mywishluv/myccwish/raw/refs/heads/main/Cracker-newDiary.user.js
// @match        https://crack.wrtn.ai/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

// v2.9.1 변경점: 결산 카드 새 모양 — 달력을 크게, 날마다 쓴 크래커 숫자 표시 / 요약 숫자는 작게
// v2.9.0 변경점: 스티커판을 채우면 테마·친구를 랜덤 3장 중 1장 골라 받기 (지금까지 연 건 그대로)
// v2.8.1 변경점: 다이어리 창 장식 삭제
// v2.8.0 변경점: 오늘의 크랙 운세(하루 첫 쓰다듬), 쓰다듬 친밀도 Lv, 이번 달 결산 카드 사진 저장
// v2.7.5 변경점: 쓰다듬기 효과 강화 (꾹 누르는 동안 '꾹…', 쓰담쓰담 글자, 반짝이 폭죽, 연타 콤보)
// v2.7.4 변경점: 아이콘 옆 불꽃 뱃지 삭제 (연속 절약은 달력 요약과 친구 말풍선으로만)
// v2.7.3 변경점: 점프할 때 장식이 잘리던 문제 수정, 불꽃 뱃지는 가만히 (늘어날 때만 톡), 쓰다듬기 대사 추가
// v2.7.2 변경점: 연속 절약 🔥 (아이콘 옆 불꽃 + 끊기면 위로), 아이콘을 꾹 누르면 쓰다듬기
// v2.7.1 변경점: 픽셀 친구 장식 21가지 (리본·왕관·꽃·모자 등, 처음부터 전부 무료)
// v2.7.0 변경점: 해금 테마 4개 추가 (딸기 쇼트케이크·데님 깅엄·로코코 카펫·검은 고양이, 21~24판)
// v2.6.3 변경점: 설정의 아이콘 모양·크기도 접고 펼 수 있게 (기본은 접힘)
// v2.6.2 변경점: 설정의 스티커판 모양 목록을 접고 펼 수 있게 (기본은 접힘)
// v2.6.1 변경점: 칭찬 스티커판 모양 7가지 중 고르기(쿠폰·길·노트·유리병·우표·별 잇기), '오늘 한 줄'을 스티커판 아래로
// v2.6.0 변경점: 아이콘에서 캐릭터를 숨기고 숫자만 보기 + 아이콘 크기 조절
// v2.5.9 변경점: 설정의 테마 목록을 접고 펼 수 있게 (기본은 접힘, 지금 테마만 보여줌)
// v2.5.8 변경점: 자동 업데이트 주소를 Cracker-newDiary.user.js로 변경
// v2.5.7 변경점: 떠 있는 아이콘 모양 10가지 중 고르기, 업데이트 주소를 실제 깃허브 파일로 수정
// v2.5.6 변경점: 설정에 '기능 켜고 끄기' 칸(스티커판·픽셀 친구·말 걸기·한도 말풍선)
// v2.5.5 변경점: 해금 순서 정리 — 한 판에 테마 1개 + 친구 1마리(3판마다 2마리), 총 20판
// v2.5.4 변경점: 칭찬 스티커는 자정마다 한 장씩, 스티커 기준 한도는 그날 값으로 고정(바꾸면 다음 날부터)
// v2.5.3 변경점: 테마 5개 추가(핑크 디카·레시피북·코지 카페·딸기 파르페·인형뽑기), 대사 100개 추가, 이름 고정+자동 업데이트 주소
// v2.5.2 변경점: 스킨 테마도 스티커 해금으로, 새 테마 4개(장마·아이스 하트폰·체리 컴팩트·핑크 레오파드), 웃긴 대사 추가
// v2.5.1 변경점: 캐릭터 말 걸기(시간대별 한마디 + 사용량 소식, 300여 개), 설정에서 끌 수 있음
// v2.5.0 변경점: 테마 7개 새로 디자인(미니홈피·클릭휠·폴더폰·레트로 게임기·블랙 리본·플레이리스트·레이스), 에어팟·크라프트·그라파이트 삭제
// v2.4.9 변경점: 픽셀 친구 30종(판마다 3마리씩 해금), 스티커판 한 줄로 작게, 테마 4개 추가(에어팟·미니홈피·크라프트·그라파이트)
// v2.4.8 변경점: 칭찬 스티커는 한 장 붙이면 24시간 뒤에 다음 장을 붙일 수 있게
// v2.4.7 변경점: 아이콘을 움직이는 픽셀 캐릭터로(6종), 스티커판을 모으면 캐릭터 해금
// v2.4.6 변경점: 칭찬 스티커판(한도 안에서 지나간 날마다 1장, 10칸=1판) + 판을 모으면 열리는 테마 4개(벚꽃·마카롱·수박·오로라)
// v2.4.5 변경점: 잠금 대신 아이콘 위 한도 말풍선, 아이콘에 한도만큼 차오르는 애니메이션, 아이콘 로고 제거
// v2.4.4 변경점: 오늘 사용량 떠 있는 아이콘(끌어서 이동), 하루 한도 넘으면 보내기 전에 막는 절약 잠금 추가
// v2.4.3 변경점: 저장소를 IndexedDB로 옮겨 '저장 공간 부족' 팝업 해결 (기존 데이터 자동 이사), 사진 스티커 용량 줄임
// v2.4.2 변경점: 새 테마 4개(라벤더 구름·소다 바다·민트초코·레몬에이드), 설정 화면 짧게 정리
// v2.4.1 변경점: 달력 숫자를 k 대신 실제 숫자로, 통계 화면 짧게 정리, '오늘 한 줄'을 달력 아래로
// v2.4.0 변경점: 딸기우유·밤하늘 별빛 테마 새로 디자인, 색 진하기 달력, '오늘 한 줄' 바로 쓰기, 일기 자동 저장, 하단 빈 공간 제거

 (() => {
   'use strict';
   if (window.__crackerDiary23) return;
   window.__crackerDiary23 = true;

   const KEY='cracker-diary-v1';
   const API='https://crack-api.wrtn.ai/crack-cash/crackers/history';
   const DIARY_FETCH_WIDTH=4;
   const read=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}};
   const defaults={
     theme:'pink',goalDaily:10000,goalMonthly:250000,
     notes:{},stickers:{},custom:[],manual:{},events:{},
     captures:{},paper:'lined',paperColor:'cream',diaryFont:'basic'
   };
   const OLD_KEYS=['cracker-diary-paper-v1','cracker-paper-diary-v1'];
   // 빈 칸 채우기 + 아주 예전 버전 스티커·사진 합치기 + 예전 테마 이름 바꾸기
   const normalize=raw=>{
     const d={...defaults,...(raw||{})};
     for(const k of ['notes','stickers','manual','events','captures'])
       d[k] ||= {};
     d.custom ||= [];
     for(const source of OLD_KEYS.map(read)){
       for(const [day,p] of Object.entries(source.pages||{}))
         if(!d.stickers[day]?.length && p.stickers?.length)
           d.stickers[day]=p.stickers;
       for(const p of [...(source.custom||[]),...(source.photos||[])])
         if(p.data&&!d.custom.some(x=>x.data===p.data))
           d.custom.push({id:p.id||crypto.randomUUID(),name:p.name||'사진',data:p.data});
     }
     if(!THEMES[d.theme])d.theme=THEME_ALIAS[d.theme]||'pink';
     // 칭찬 스티커판: 처음 켠 날 기준으로 지난 7일까지만 스티커를 줌 (예전 기록으로 한꺼번에 쌓이지 않게)
     d.praise ||= {};
     d.praise.since ||= dateMove(today(),-7);
     d.praise.placed ||= [];
     d.praise.claimed ||= {};
     d.praise.boards=Number(d.praise.boards)||0;
     if(d.pet==='cat')d.pet='cheese';
     return d;
   };
   let db={...defaults,notes:{},stickers:{},custom:[],manual:{},events:{},captures:{}};

   // ---- 저장소 ----
   // 폰 브라우저의 localStorage는 5MB 정도라 사진·캡처가 쌓이면 금방 가득 찬다.
   // 그래서 훨씬 큰 IndexedDB(브라우저 안의 저장소)에 저장한다. 데이터는 이 브라우저 안에만 있다.
   const IDB_NAME='cracker-diary',IDB_STORE='kv';
   let idbConn=null,storageMode='idb',saveTimer=null,warnedFull=false;
   const idbOpen=()=>idbConn||(idbConn=new Promise((res,rej)=>{
     const r=indexedDB.open(IDB_NAME,1);
     r.onupgradeneeded=()=>r.result.createObjectStore(IDB_STORE);
     r.onsuccess=()=>res(r.result);
     r.onerror=()=>rej(r.error);
   }));
   const idbGet=async k=>{const c=await idbOpen();return new Promise((res,rej)=>{
     const q=c.transaction(IDB_STORE).objectStore(IDB_STORE).get(k);
     q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})};
   const idbSet=async(k,v)=>{const c=await idbOpen();return new Promise((res,rej)=>{
     const tx=c.transaction(IDB_STORE,'readwrite');
     tx.objectStore(IDB_STORE).put(v,k);
     tx.oncomplete=()=>res();tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)})};
   async function loadDb(){
     try{
       const saved=await idbGet(KEY);
       if(saved)return saved;
       // 처음 한 번: 예전 localStorage 데이터를 옮기고, 옮긴 뒤 비워서 공간을 돌려준다
       const old=read(KEY);
       const merged=normalize(old);
       await idbSet(KEY,merged);
       try{localStorage.removeItem(KEY);OLD_KEYS.forEach(k=>localStorage.removeItem(k))}catch{}
       return merged;
     }catch(err){
       console.warn('[Cracker Diary] IndexedDB 사용 불가, localStorage로 저장',err);
       storageMode='local';
       return read(KEY);
     }
   }

   // 글꼴: 폰에 없는 글꼴은 구글 폰트에서 글꼴 파일만 받아온다 (내 데이터는 보내지 않음)
   if(!document.querySelector('link[data-crd-font]')){
     const fl=document.createElement('link');
     fl.rel='stylesheet';fl.setAttribute('data-crd-font','');
     fl.href='https://fonts.googleapis.com/css2?family=Gowun+Dodum&family=Nanum+Myeongjo&family=Nanum+Pen+Script&family=Great+Vibes&family=Jost:wght@400;600;700&display=swap';
     const gm=document.createElement('link');gm.rel='stylesheet';gm.href='https://cdn.jsdelivr.net/npm/galmuri@latest/dist/galmuri.css';document.head.appendChild(gm);
     document.head.appendChild(fl);
   }
   const UI_ROUND='"Gowun Dodum",system-ui,-apple-system,sans-serif';
   const UI_SYS='-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif';

   // ---- 그림(아이콘) ----
   const ART={
     berry:'<path d="M12 7.5c3.9 0 6.8 1.9 6.8 5.2 0 4.1-3.9 8-6.8 9.3-2.9-1.3-6.8-5.2-6.8-9.3 0-3.3 2.9-5.2 6.8-5.2z" fill="#ef5470"/><path d="M12 8.6 8.2 6.4l2.5-.2L9.6 3.9l2.4 1.7 2.4-1.7-1.1 2.3 2.5.2z" fill="#5fae6e"/><g fill="#ffe7ad"><circle cx="9.2" cy="11.6" r=".65"/><circle cx="12" cy="10.9" r=".65"/><circle cx="14.8" cy="11.6" r=".65"/><circle cx="10.5" cy="14.4" r=".65"/><circle cx="13.5" cy="14.4" r=".65"/><circle cx="12" cy="17.3" r=".65"/></g>',
     moon:'<path d="M15.2 3.6a8.6 8.6 0 1 0 5.2 15.3A7.1 7.1 0 0 1 15.2 3.6z" fill="#f6d88f"/><path d="M19.2 3.5l.5 1.4 1.4.5-1.4.5-.5 1.4-.5-1.4-1.4-.5 1.4-.5z" fill="#fff6d6"/><circle cx="9.5" cy="12" r="1" fill="#e2c272"/><circle cx="12.5" cy="16" r=".7" fill="#e2c272"/>',
     cookie:'<circle cx="12" cy="12" r="8.5" fill="#d9a66a"/><g fill="#7a4b2a"><circle cx="9" cy="9.5" r="1.2"/><circle cx="14.5" cy="8.5" r="1"/><circle cx="13" cy="13.5" r="1.3"/><circle cx="8.5" cy="14.5" r="1"/><circle cx="16" cy="15" r=".9"/></g>',
     cloud:'<path d="M7 18.5h10.6a4.1 4.1 0 0 0 .5-8.15A5.6 5.6 0 0 0 7.5 9.3 4.6 4.6 0 0 0 7 18.5z" fill="#b9a4ec"/><path d="M18.6 3.6l.45 1.2 1.2.45-1.2.45-.45 1.2-.45-1.2-1.2-.45 1.2-.45z" fill="#f2b8de"/>',
     soda:'<circle cx="9.5" cy="14" r="5.2" fill="#7ec3ea"/><circle cx="16.8" cy="8.6" r="3.3" fill="#a9dbf6"/><circle cx="16.4" cy="17.2" r="2.1" fill="#5aa9d6"/><circle cx="7.8" cy="12.3" r="1.4" fill="#fff" opacity=".85"/><circle cx="16" cy="7.7" r=".8" fill="#fff" opacity=".85"/>',
     mint:'<path d="M7.2 12.5h9.6L12 21.5z" fill="#c98f5a"/><path d="M8.6 14.2l1.3 2.2M15.4 14.2l-1.3 2.2" stroke="#a8713f" stroke-width=".8"/><circle cx="12" cy="9.6" r="5.6" fill="#8fdcc2"/><g fill="#5a3825"><circle cx="9.8" cy="8.2" r="1"/><circle cx="13.8" cy="9.2" r="1"/><circle cx="11.4" cy="11.8" r=".9"/><circle cx="14.6" cy="12" r=".7"/></g>',
     lemon:'<circle cx="12" cy="12" r="8.5" fill="#f5cf3a"/><circle cx="12" cy="12" r="6.8" fill="#fff3a6"/><g stroke="#f5cf3a" stroke-width="1.1" stroke-linecap="round"><path d="M12 6v12M6 12h12M7.8 7.8l8.4 8.4M16.2 7.8l-8.4 8.4"/></g><circle cx="12" cy="12" r="1.2" fill="#f5cf3a"/>',
     star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9-4.3-4.1 5.9-.8z" fill="#ffc83d"/>',
     blossom:'<g fill="#f7a8c4"><circle cx="12" cy="6.9" r="3.5"/><circle cx="16.9" cy="10.5" r="3.5"/><circle cx="15" cy="16.3" r="3.5"/><circle cx="9" cy="16.3" r="3.5"/><circle cx="7.1" cy="10.5" r="3.5"/></g><circle cx="12" cy="12.1" r="2.3" fill="#ffd97a"/>',
     macaron:'<rect x="4" y="5.2" width="16" height="5.8" rx="2.9" fill="#f6a6c1"/><rect x="4.7" y="10.6" width="14.6" height="2.7" rx="1.35" fill="#fff3df"/><rect x="4" y="12.9" width="16" height="5.8" rx="2.9" fill="#a8d8f5"/>',
     melon:'<path d="M2.8 8.5h18.4a9.2 9.2 0 0 1-18.4 0z" fill="#5fae4f"/><path d="M4.5 8.5h15a7.5 7.5 0 0 1-15 0z" fill="#ff5d6c"/><g fill="#3a2a2a"><ellipse cx="9" cy="11.2" rx=".6" ry=".95"/><ellipse cx="12" cy="13.2" rx=".6" ry=".95"/><ellipse cx="15" cy="11.2" rx=".6" ry=".95"/></g>',
     minihome:'<rect x="3" y="4.5" width="18" height="15" rx="3" fill="#ededed" stroke="#777" stroke-width="1"/><rect x="5" y="7" width="13" height="10" rx="2" fill="#fff" stroke="#999" stroke-width=".6" stroke-dasharray="1 .8"/><path d="M11.5 15.2l-2.6-2.4a1.55 1.55 0 0 1 2.6-1.7 1.55 1.55 0 0 1 2.6 1.7z" fill="#ff5fa2"/><rect x="18.3" y="8" width="3.2" height="2.6" rx=".6" fill="#ff8cc0" stroke="#777" stroke-width=".5"/>',
     mp3:'<rect x="6" y="2.5" width="12" height="19" rx="3" fill="#f7f7f9" stroke="#b9b9c0" stroke-width=".8"/><rect x="7.6" y="4.2" width="8.8" height="6.6" rx="1" fill="#7fb3e8"/><circle cx="12" cy="16" r="3.7" fill="#e6e6ea" stroke="#c4c4cc" stroke-width=".6"/><circle cx="12" cy="16" r="1.3" fill="#fafafa" stroke="#c4c4cc" stroke-width=".5"/>',
     flip:'<rect x="7" y="2" width="10" height="9.5" rx="2.5" fill="#f7a8c8" stroke="#c9668f" stroke-width=".8"/><rect x="8.4" y="3.6" width="7.2" height="5.6" rx="1" fill="#cfe6ff"/><rect x="7" y="12.2" width="10" height="9.8" rx="2.5" fill="#ffc6dc" stroke="#c9668f" stroke-width=".8"/><g fill="#c9668f"><circle cx="9.6" cy="15" r=".7"/><circle cx="12" cy="15" r=".7"/><circle cx="14.4" cy="15" r=".7"/><circle cx="9.6" cy="17.4" r=".7"/><circle cx="12" cy="17.4" r=".7"/><circle cx="14.4" cy="17.4" r=".7"/><circle cx="12" cy="19.8" r=".7"/></g>',
     gamer:'<rect x="5" y="2" width="14" height="20" rx="2" fill="#cfccc4" stroke="#8d8a82" stroke-width=".8"/><rect x="7" y="4" width="10" height="7.5" rx="1" fill="#5d5a6b"/><rect x="8.2" y="5" width="7.6" height="5.5" fill="#9bbc0f"/><path d="M8 15h1.2v-1.2h1.2V15h1.2v1.2h-1.2v1.2H9.2v-1.2H8z" fill="#2b2b2b"/><circle cx="15.8" cy="14.5" r="1.1" fill="#a8336a"/><circle cx="13.9" cy="16" r="1.1" fill="#a8336a"/>',
     bow:'<path d="M12 11.2C9.6 7.4 4.6 5.6 3.6 8.4c-.9 2.6 2.2 5.4 6.2 4.4L7.4 19.4l2.6-.9 1.2 1.9 1-7.4 1 7.4 1.2-1.9 2.6.9-2.4-6.6c4 1 7.1-1.8 6.2-4.4-1-2.8-6-1-8.4 2.8z" fill="#111"/><ellipse cx="12" cy="11.6" rx="1.9" ry="1.6" fill="#111" stroke="#fff" stroke-width=".7"/>',
     vinyl:'<circle cx="12" cy="12" r="9" fill="#1d1a22"/><circle cx="12" cy="12" r="6.6" fill="none" stroke="#3a3542" stroke-width=".6"/><circle cx="12" cy="12" r="4.6" fill="none" stroke="#3a3542" stroke-width=".5"/><circle cx="12" cy="12" r="2.8" fill="#ff7eb6"/><circle cx="12" cy="12" r=".7" fill="#1d1a22"/><path d="M7 6.5a8 8 0 0 1 4-1.8" stroke="#6a6375" stroke-width=".8" fill="none" stroke-linecap="round"/>',
     lace:'<g fill="#fff" stroke="#e79ab0" stroke-width=".7"><circle cx="12" cy="3.8" r="2.4"/><circle cx="17.8" cy="6.2" r="2.4"/><circle cx="20.2" cy="12" r="2.4"/><circle cx="17.8" cy="17.8" r="2.4"/><circle cx="12" cy="20.2" r="2.4"/><circle cx="6.2" cy="17.8" r="2.4"/><circle cx="3.8" cy="12" r="2.4"/><circle cx="6.2" cy="6.2" r="2.4"/></g><circle cx="12" cy="12" r="7.2" fill="#fff" stroke="#e79ab0" stroke-width=".7"/><circle cx="12" cy="12" r="5.6" fill="none" stroke="#f3c6d3" stroke-width=".5" stroke-dasharray=".9 .9"/><path d="M12 15.2l-2.9-2.7a1.7 1.7 0 0 1 2.9-1.9 1.7 1.7 0 0 1 2.9 1.9z" fill="#e79ab0"/>',
     rain:'<path d="M12 3c3.5 5 6.5 8.3 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 11.3 8.5 8 12 3z" fill="#b9d3f5" stroke="#7fa6e0" stroke-width=".9"/><circle cx="9.8" cy="14.2" r=".9" fill="#5b5f7a"/><circle cx="14.2" cy="14.2" r=".9" fill="#5b5f7a"/><path d="M10.8 16.6q1.2.9 2.4 0" stroke="#5b5f7a" stroke-width=".8" fill="none"/>',
     icephone:'<rect x="6.5" y="4" width="11" height="17" rx="4" fill="#e6eeff" stroke="#8fa9e3" stroke-width=".9"/><rect x="7.5" y="1.2" width="1.6" height="4" rx=".8" fill="#a9bdf0"/><rect x="8.3" y="6.5" width="7.4" height="6" rx="1" fill="#bcd0f7"/><path d="M12 19.3l-2.1-2a1.25 1.25 0 0 1 2.1-1.4 1.25 1.25 0 0 1 2.1 1.4z" fill="#6f8ee6"/>',
     compact:'<rect x="4" y="3" width="16" height="8.5" rx="2" fill="#f6ecd2" stroke="#b8a77a" stroke-width=".8"/><path d="M12 10l-2.6-2.4a1.5 1.5 0 0 1 2.6-1.6 1.5 1.5 0 0 1 2.6 1.6z" fill="#d9272e"/><rect x="4" y="12.5" width="16" height="8.5" rx="2" fill="#f6ecd2" stroke="#b8a77a" stroke-width=".8"/><circle cx="8.5" cy="16.7" r="2.6" fill="#d9272e"/><rect x="12.4" y="14.4" width="2.6" height="2" fill="#b5524f"/><rect x="15.6" y="14.4" width="2.6" height="2" fill="#d9272e"/><rect x="12.4" y="17.2" width="5.8" height="1.6" rx=".8" fill="#fff"/>',
     leopard:'<path d="M12 20.5l-7-6.6a4.4 4.4 0 0 1 7-5.2 4.4 4.4 0 0 1 7 5.2z" fill="#f7a8cb" stroke="#e8478f" stroke-width=".9"/><g fill="none" stroke="#c2307a" stroke-width=".9"><path d="M8.2 11.2q1-1 2 0"/><path d="M13.6 10.6q1-.8 1.9.2"/><path d="M10.6 15q1-.9 2 .1"/></g><g fill="#c2307a"><circle cx="15.6" cy="14" r=".6"/><circle cx="8" cy="14.4" r=".5"/></g>',
     camera:'<rect x="3" y="6" width="18" height="13" rx="3" fill="#e9e4dc" stroke="#9e958a" stroke-width=".8"/><rect x="5" y="8" width="9" height="8" rx="1.5" fill="#f4b5c9" stroke="#3a3a3a" stroke-width="1"/><circle cx="17.5" cy="10" r="1.6" fill="#3a3a3a"/><path d="M17.6 16.4l-1.4-1.3a.9.9 0 0 1 1.4-1 .9.9 0 0 1 1.4 1z" fill="#f48fb1"/><rect x="7" y="4.2" width="5" height="2" rx="1" fill="#cfc8bd"/>',
     recipe:'<rect x="5" y="3" width="15" height="18" rx="2.5" fill="#ff8fb0"/><rect x="6.5" y="4.2" width="12.5" height="15.6" rx="1.8" fill="#fff5f8"/><g fill="#fff" stroke="#c9c9d1" stroke-width=".7"><circle cx="5" cy="7" r="1.3"/><circle cx="5" cy="12" r="1.3"/><circle cx="5" cy="17" r="1.3"/></g><rect x="8.5" y="6.5" width="9" height="3" rx="1" fill="#ff5b8a"/><path d="M13 16.6l-1.8-1.7a1.1 1.1 0 0 1 1.8-1.2 1.1 1.1 0 0 1 1.8 1.2z" fill="#ff5b8a"/>',
     cafe:'<path d="M5 9h11v5.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z" fill="#fff" stroke="#8a6650" stroke-width="1"/><path d="M16 10.5h1.5a2.3 2.3 0 0 1 0 4.6H16" fill="none" stroke="#8a6650" stroke-width="1"/><path d="M10.5 16.4l-1.8-1.6a1.1 1.1 0 0 1 1.8-1.2 1.1 1.1 0 0 1 1.8 1.2z" fill="#e58aa3"/><path d="M8 7.5q1-1.5 0-3M11 7.5q1-1.5 0-3" stroke="#c9a99a" stroke-width=".9" fill="none" stroke-linecap="round"/>',
     parfait:'<path d="M6 9h12l-4 7h-4z" fill="#fff4d6" stroke="#c79a82" stroke-width=".8"/><rect x="11.3" y="16" width="1.4" height="3.5" fill="#bfe6ea"/><rect x="8.5" y="19.3" width="7" height="1.4" rx=".7" fill="#bfe6ea"/><path d="M7.5 9a4.5 3 0 0 1 9 0z" fill="#fff" stroke="#e7d2c8" stroke-width=".7"/><path d="M9 8.6l1.5-3 1.5 3zM12 8.6l1.5-3 1.5 3z" fill="#f2577b"/><circle cx="13" cy="3.6" r="1.3" fill="#e8344f"/>',
     claw:'<rect x="5" y="3" width="14" height="18" rx="3" fill="#ffb6dc" stroke="#e06aa8" stroke-width=".8"/><rect x="7" y="6" width="10" height="7.5" rx="1" fill="#fbe8ff" stroke="#e06aa8" stroke-width=".6"/><path d="M12 6v2.5M10.6 10l1.4-1.5 1.4 1.5" stroke="#d1a64a" stroke-width=".8" fill="none"/><circle cx="12" cy="12.3" r="1.1" fill="#fff" stroke="#e06aa8" stroke-width=".5"/><circle cx="9" cy="17" r="1.1" fill="#7fd6e6"/><circle cx="12" cy="17" r="1.1" fill="#ffd84a"/><path d="M15.3 18l-1.2-1.1a.7.7 0 0 1 1.2-.8.7.7 0 0 1 1.2.8z" fill="#e85aa8"/>',
     cake:'<path d="M4 11h16v8.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5z" fill="#fff8e6" stroke="#e8a6b4" stroke-width=".8"/><rect x="4" y="14" width="16" height="2.2" fill="#c8423f"/><rect x="4" y="17.6" width="16" height="1.3" fill="#f3d97a"/><path d="M4 11q2-2.4 4 0 2-2.4 4 0 2-2.4 4 0 2-2.4 4 0" fill="#fffdf6" stroke="#e8a6b4" stroke-width=".8"/><path d="M12 3.4c2.4 0 4 1.2 4 3.2 0 2.3-2.3 3.7-4 4.4-1.7-.7-4-2.1-4-4.4 0-2 1.6-3.2 4-3.2z" fill="#c8423f"/><g fill="#fff"><circle cx="10.6" cy="6" r=".45"/><circle cx="13.4" cy="6" r=".45"/><circle cx="12" cy="7.8" r=".45"/></g>',
     denim:'<path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" fill="#f6a7bf" stroke="#e07fa0" stroke-width=".8" stroke-linejoin="round"/><g fill="#e07fa0"><circle cx="10.6" cy="10.6" r=".9"/><circle cx="13.4" cy="10.6" r=".9"/><circle cx="10.6" cy="13.2" r=".9"/><circle cx="13.4" cy="13.2" r=".9"/></g><path d="M8.2 7.6l1.5-.4" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity=".8"/>',
     rose:'<circle cx="12" cy="11" r="6.6" fill="#e98ab4"/><path d="M12 6.2c2.6 0 4.4 1.9 4.4 4.3S14.6 15 12 15s-4.4-2-4.4-4.5" fill="none" stroke="#c9568c" stroke-width="1"/><path d="M12 8.4c1.4 0 2.4 1 2.4 2.3s-1 2.2-2.4 2.2-2.3-.9-2.3-2.1" fill="none" stroke="#c9568c" stroke-width=".9"/><circle cx="12" cy="10.8" r=".9" fill="#c9568c"/><path d="M6.5 15.5q-2.5 2.5-2 5 2.5-.2 4.8-2.6M17.5 15.5q2.5 2.5 2 5-2.5-.2-4.8-2.6" fill="#9aa3e8" stroke="#7f86d1" stroke-width=".6"/>',
     blackcat:'<path d="M4.5 9.5 5 3.2l4.6 3.6a9 9 0 0 1 4.8 0L19 3.2l.5 6.3A8.2 8.2 0 0 1 20.5 13c0 4.6-3.8 7.8-8.5 7.8S3.5 17.6 3.5 13a8.2 8.2 0 0 1 1-3.5z" fill="#1e1c24" stroke="#4a4656" stroke-width=".7"/><ellipse cx="8.9" cy="12.6" rx="1.9" ry="2.2" fill="#f5cf4a"/><ellipse cx="15.1" cy="12.6" rx="1.9" ry="2.2" fill="#f5cf4a"/><ellipse cx="8.9" cy="12.6" rx=".6" ry="1.7" fill="#1e1c24"/><ellipse cx="15.1" cy="12.6" rx=".6" ry="1.7" fill="#1e1c24"/><path d="M11.2 15.6h1.6l-.8.9z" fill="#f29bb4"/>',
     aurora:'<path d="M12 2.5l1.9 6.1 6.1 1.9-6.1 1.9-1.9 6.1-1.9-6.1-6.1-1.9 6.1-1.9z" fill="#9ff0d8"/><path d="M18.6 14.6l.8 2.1 2.1.8-2.1.8-.8 2.1-.8-2.1-2.1-.8 2.1-.8z" fill="#c9a8ff"/>'
   };
   const art=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ART[k]}</svg>`;
   const LINE={
     cal:'<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
     chart:'<path d="M5 20v-8M12 20V5M19 20v-5"/>',
     set:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
     x:'<path d="M6 6l12 12M18 6 6 18"/>',
     left:'<path d="M15 6l-6 6 6 6"/>',
     right:'<path d="M9 6l6 6-6 6"/>',
     cam:'<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6H8l1.5-2h5L16 6h1.5A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.5" r="3.5"/>',
     check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
     pencil:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'
   };
   const ic=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LINE[k]}</svg>`;
   const svgUrl=s=>`url("data:image/svg+xml,${encodeURIComponent(s)}")`;
   const berryAt=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r} 9 9) scale(.75)" opacity=".42">${ART.berry}</g>`;
   const PATTERNS={
     berry:[svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="76" height="54" viewBox="0 0 76 54">${berryAt(4,3,-16)}${berryAt(44,24,14)}<circle cx="36" cy="10" r="1.7" fill="#f6a5b6" opacity=".55"/><circle cx="14" cy="42" r="1.7" fill="#f6a5b6" opacity=".55"/><circle cx="66" cy="8" r="1.2" fill="#9ccf9f" opacity=".6"/></svg>`),'76px 54px'],
     dots:[svgUrl('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><circle cx="3" cy="3" r="1.3" fill="#c9a77d" opacity=".38"/></svg>'),'16px 16px']
   };
   // 그림 두 개를 엇갈려 까는 헤더 무늬
   const tileOf=(k,op)=>[svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="76" height="54" viewBox="0 0 76 54"><g transform="translate(4 3) rotate(-12 9 9) scale(.7)" opacity="${op}">${ART[k]}</g><g transform="translate(44 25) rotate(12 9 9) scale(.7)" opacity="${op}">${ART[k]}</g></svg>`),'76px 54px'];
   PATTERNS.cloud=tileOf('cloud',.45);
   PATTERNS.soda=tileOf('soda',.4);
   PATTERNS.mint=tileOf('mint',.38);
   PATTERNS.lemon=tileOf('lemon',.45);
   PATTERNS.blossom=tileOf('blossom',.42);
   PATTERNS.macaron=tileOf('macaron',.4);
   PATTERNS.melon=tileOf('melon',.4);
   PATTERNS.sprinkle=[svgUrl('<svg xmlns="http://www.w3.org/2000/svg" width="46" height="34"><g fill="#eba7b6" opacity=".75"><rect x="4" y="6" width="7" height="3.4" rx="1.7" transform="rotate(-25 7.5 7.7)"/><rect x="27" y="4" width="7" height="3.4" rx="1.7" transform="rotate(20 30.5 5.7)"/><rect x="15" y="22" width="7" height="3.4" rx="1.7" transform="rotate(35 18.5 23.7)"/><rect x="36" y="25" width="7" height="3.4" rx="1.7" transform="rotate(-10 39.5 26.7)"/></g><g fill="#f3d97a"><circle cx="20" cy="10" r="1.4"/><circle cx="6" cy="27" r="1.2"/></g></svg>'),'46px 34px'];
   PATTERNS.gingham=['linear-gradient(90deg,rgba(244,170,195,.45) 50%,transparent 50%),linear-gradient(rgba(244,170,195,.45) 50%,transparent 50%)','16px 16px'];
   PATTERNS.damask=[svgUrl('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><g fill="none" stroke="#f7d3ea" stroke-width="1.1" opacity=".75"><path d="M20 6c-4 4-4 8 0 10 4-2 4-6 0-10zM20 34c-4-4-4-8 0-10 4 2 4 6 0 10zM6 20c4-4 8-4 10 0-2 4-6 4-10 0zM34 20c-4-4-8-4-10 0 2 4 6 4 10 0z"/></g><circle cx="20" cy="20" r="2" fill="#f2a9cc" opacity=".8"/><circle cx="0" cy="0" r="1.4" fill="#fff" opacity=".7"/><circle cx="40" cy="40" r="1.4" fill="#fff" opacity=".7"/><circle cx="40" cy="0" r="1.4" fill="#fff" opacity=".7"/><circle cx="0" cy="40" r="1.4" fill="#fff" opacity=".7"/></svg>'),'40px 40px'];
   PATTERNS.paw=[svgUrl('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="56"><g fill="#f5cf4a" opacity=".16"><g transform="translate(8 8) rotate(-18 7 7)"><ellipse cx="7" cy="10" rx="4" ry="3.3"/><circle cx="2.6" cy="5" r="1.6"/><circle cx="5.6" cy="2.8" r="1.6"/><circle cx="8.8" cy="2.8" r="1.6"/><circle cx="11.6" cy="5" r="1.6"/></g><g transform="translate(40 32) rotate(16 7 7)"><ellipse cx="7" cy="10" rx="4" ry="3.3"/><circle cx="2.6" cy="5" r="1.6"/><circle cx="5.6" cy="2.8" r="1.6"/><circle cx="8.8" cy="2.8" r="1.6"/><circle cx="11.6" cy="5" r="1.6"/></g></g><g fill="#fff" opacity=".35"><circle cx="46" cy="10" r=".8"/><circle cx="18" cy="44" r=".7"/></g></svg>'),'64px 56px'];
   PATTERNS.lace=[svgUrl('<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22"><g fill="none" stroke="#efc9d3" stroke-width="1"><circle cx="11" cy="11" r="3.2"/><circle cx="0" cy="0" r="3.2"/><circle cx="22" cy="0" r="3.2"/><circle cx="0" cy="22" r="3.2"/><circle cx="22" cy="22" r="3.2"/></g><g fill="#f6dbe2"><circle cx="11" cy="0" r="1"/><circle cx="0" cy="11" r="1"/><circle cx="22" cy="11" r="1"/><circle cx="11" cy="22" r="1"/></g></svg>'),'22px 22px'];

   // ---- 테마 ----
   const THEMES={
     pink:{name:'딸기우유',bg:'#fff4f6',paper:'#ffffff',solid:'#ffffff',accent:'#ec5a76',ink:'#5d3a45',soft:'#a77d8a',line:'#f7dde4',cell:'#fff0f3',on:'#ffffff',over:'#c42f4e',leaf:'#5fae6e',font:UI_ROUND,icon:'berry',pattern:'berry',preview:'#fff4f6'},
     night:{name:'밤하늘 별빛',short:'밤하늘',bg:'#161936',paper:'rgba(48,52,104,.6)',solid:'#262a55',accent:'#f6d88f',ink:'#eef0ff',soft:'#a9aedb',line:'rgba(255,255,255,.1)',cell:'rgba(255,255,255,.07)',on:'#1d1f45',over:'#ff8da1',leaf:'#fff6d6',font:UI_ROUND,icon:'moon',preview:'linear-gradient(160deg,#121532,#2b2457)'},
     cream:{name:'빈티지 크림',short:'크림',bg:'#f7efe2',paper:'#fffaf2',solid:'#fffaf2',accent:'#b9844f',ink:'#5b4532',soft:'#9c8770',line:'#ecdfc8',cell:'#f4eadb',on:'#ffffff',over:'#c4513f',leaf:'#7c9a5d',font:UI_ROUND,icon:'cookie',pattern:'dots',preview:'#f7efe2'},
     lavender:{name:'라벤더 구름',short:'라벤더',bg:'#f6f2ff',paper:'#ffffff',solid:'#ffffff',accent:'#9b7fe0',ink:'#4a3d6b',soft:'#9a8fbd',line:'#e7defc',cell:'#f1ebff',on:'#ffffff',over:'#d9467a',leaf:'#ef9fcb',font:UI_ROUND,icon:'cloud',pattern:'cloud',preview:'#f6f2ff'},
     soda:{name:'소다 바다',short:'소다',bg:'#eef8ff',paper:'#ffffff',solid:'#ffffff',accent:'#3e9ad6',ink:'#23465f',soft:'#7c9cb3',line:'#d6ebf8',cell:'#e7f3fd',on:'#ffffff',over:'#e5536a',leaf:'#5fcfbd',font:UI_ROUND,icon:'soda',pattern:'soda',preview:'#eef8ff'},
     mint:{name:'민트초코',short:'민트초코',bg:'#eefaf5',paper:'#ffffff',solid:'#ffffff',accent:'#38ad87',ink:'#4a3426',soft:'#8a7a6c',line:'#d3eee2',cell:'#e5f6ee',on:'#ffffff',over:'#d9534f',leaf:'#6b4430',font:UI_ROUND,icon:'mint',pattern:'mint',preview:'#eefaf5'},
     lemon:{name:'레몬에이드',short:'레몬',bg:'#fffbea',paper:'#ffffff',solid:'#ffffff',accent:'#f2b51f',ink:'#59491a',soft:'#a39465',line:'#f5ebc2',cell:'#fdf5d6',on:'#4a3a00',over:'#e0594a',leaf:'#8cc152',font:UI_ROUND,icon:'lemon',pattern:'lemon',preview:'#fffbea'},
     sakura:{name:'벚꽃 산책',short:'벚꽃',bg:'#fff5f8',paper:'#ffffff',solid:'#ffffff',accent:'#e57aa0',ink:'#5b3a48',soft:'#b08697',line:'#f8dde7',cell:'#fdeef3',on:'#ffffff',over:'#cf3a62',leaf:'#8fc97c',font:UI_ROUND,icon:'blossom',pattern:'blossom',preview:'#fff5f8',unlock:1},
     macaron:{name:'마카롱 가게',short:'마카롱',bg:'#fbf6ff',paper:'#ffffff',solid:'#ffffff',accent:'#b77ad6',ink:'#4f3a5c',soft:'#a38fb0',line:'#efe0f6',cell:'#f6ecfb',on:'#ffffff',over:'#d9466e',leaf:'#7cc7e8',font:UI_ROUND,icon:'macaron',pattern:'macaron',preview:'#fbf6ff',unlock:2},
     melon:{name:'수박 바캉스',short:'수박',bg:'#f4fbf1',paper:'#ffffff',solid:'#ffffff',accent:'#ef5a6a',ink:'#2f4a2a',soft:'#7f9a78',line:'#d9eed2',cell:'#ecf7e7',on:'#ffffff',over:'#b8283b',leaf:'#5fae4f',font:UI_ROUND,icon:'melon',pattern:'melon',preview:'#f4fbf1',unlock:3},
     aurora:{name:'오로라 밤',short:'오로라',bg:'#0f1b2e',paper:'rgba(40,74,96,.55)',solid:'#1b2c42',accent:'#8ff0d3',ink:'#e8fbff',soft:'#9fc2cf',line:'rgba(255,255,255,.1)',cell:'rgba(255,255,255,.07)',on:'#0f1b2e',over:'#ff8da1',leaf:'#c9a8ff',font:UI_ROUND,icon:'aurora',preview:'linear-gradient(160deg,#0f1b2e,#1d3b4a 60%,#3a2a5e)',unlock:6},
     minihompy:{name:'미니홈피',short:'미니홈피',bg:'#ffc8de',paper:'#ffffff',solid:'#ffffff',accent:'#ff5fa2',ink:'#3a3a3a',soft:'#8a8a8a',line:'#d6d6d6',cell:'#f6f6f6',on:'#ffffff',over:'#e2365b',leaf:'#ff8cc0',font:'"Galmuri11","Galmuri9",Dotum,"Apple SD Gothic Neo",sans-serif',icon:'minihome',preview:'#ffc8de',unlock:4},
     ipod:{name:'클릭휠 플레이어',short:'클릭휠',bg:'#f0f0f3',paper:'#ffffff',solid:'#ffffff',accent:'#3b8de6',ink:'#1c1c1e',soft:'#7d8592',line:'#c9d3de',cell:'#eef3f9',on:'#ffffff',over:'#ff3b30',leaf:'#3b8de6',font:UI_SYS,icon:'mp3',preview:'linear-gradient(180deg,#ffffff,#e4e4e9)',unlock:10},
     flip:{name:'핑크 폴더폰',short:'폴더폰',bg:'#f6bcd4',paper:'rgba(255,255,255,.55)',solid:'#ffe3ee',accent:'#ff4f9a',ink:'#1f2f55',soft:'#5f7299',line:'#9fbde3',cell:'rgba(255,255,255,.5)',on:'#ffffff',over:'#e2365b',leaf:'#ff4f9a',font:'"Galmuri11","Galmuri9",Dotum,"Apple SD Gothic Neo",sans-serif',icon:'flip',preview:'linear-gradient(160deg,#ffe3ee,#f6bcd4 50%,#ffd9e8)',unlock:9},
     gamer:{name:'레트로 게임기',short:'게임기',bg:'#cfccc4',paper:'#9bbc0f',solid:'#cfccc4',accent:'#306230',ink:'#0f380f',soft:'#306230',line:'#306230',cell:'#8bac0f',on:'#9bbc0f',over:'#0f380f',leaf:'#0f380f',font:'"Galmuri11","Galmuri9",Dotum,"Apple SD Gothic Neo",sans-serif',icon:'gamer',preview:'#cfccc4',unlock:19},
     ribbon:{name:'블랙 리본',short:'블랙리본',bg:'#ffffff',paper:'#ffffff',solid:'#ffffff',accent:'#111111',ink:'#111111',soft:'#6b6b6b',line:'#d9d9d9',cell:'#f3f3f3',on:'#ffffff',over:'#e0245e',leaf:'#111111',font:'"Jost",'+UI_SYS,icon:'bow',preview:'#ffffff',unlock:7},
     playlist:{name:'플레이리스트',short:'플레이리스트',bg:'#24152f',paper:'rgba(255,255,255,.06)',solid:'#2a1736',accent:'#ff7eb6',ink:'#f6eefc',soft:'#b9a6c9',line:'rgba(255,255,255,.1)',cell:'rgba(255,255,255,.07)',on:'#2a1736',over:'#ff5d73',leaf:'#ffd27e',font:'"Jost",'+UI_SYS,icon:'vinyl',preview:'linear-gradient(170deg,#3a1f4f,#120b18)',unlock:15},
     lace:{name:'레이스',short:'레이스',bg:'#fffaf8',paper:'#ffffff',solid:'#ffffff',accent:'#e79ab0',ink:'#6b4b55',soft:'#b0909a',line:'#f3dce2',cell:'#fdf1f3',on:'#ffffff',over:'#d9466e',leaf:'#c9a0dc',font:UI_ROUND,icon:'lace',pattern:'lace',preview:'#fffaf8',unlock:5},
     rain:{name:'장마 다이어리',short:'장마',bg:'#ffffff',paper:'rgba(255,255,255,.86)',solid:'#ffffff',accent:'#7fa6e0',ink:'#5b5f7a',soft:'#9aa0b8',line:'#c9d8f2',cell:'#eef4fd',on:'#ffffff',over:'#e06a8a',leaf:'#c9a6e6',font:'"Galmuri11","Galmuri9",Dotum,"Apple SD Gothic Neo",sans-serif',icon:'rain',preview:'#f4f8ff',unlock:8},
     icephone:{name:'아이스 하트폰',short:'하트폰',bg:'#eaf1ff',paper:'rgba(255,255,255,.86)',solid:'#f3f7ff',accent:'#5f83e0',ink:'#2c3f74',soft:'#7f93c4',line:'#c9d8f5',cell:'#edf3ff',on:'#ffffff',over:'#e2577f',leaf:'#8fb0f5',font:UI_ROUND,icon:'icephone',preview:'linear-gradient(180deg,#f3f7ff,#dfe8fb)',unlock:14},
     compact:{name:'체리 컴팩트',short:'컴팩트',bg:'#f6ecd2',paper:'rgba(255,255,255,.88)',solid:'#fffaf0',accent:'#d9272e',ink:'#5a3a2e',soft:'#9c7f6a',line:'#e7c9b8',cell:'#f8efe0',on:'#ffffff',over:'#8e1418',leaf:'#d9272e',font:UI_ROUND,icon:'compact',preview:'#f6ecd2',unlock:16},
     leopard:{name:'핑크 레오파드',short:'레오파드',bg:'#e8478f',paper:'rgba(255,255,255,.9)',solid:'#fff0f6',accent:'#e8478f',ink:'#5a1f3a',soft:'#b06a8c',line:'#f2a3c7',cell:'#ffe6f1',on:'#ffffff',over:'#8a0f44',leaf:'#c2307a',font:UI_ROUND,icon:'leopard',preview:'#e8478f',unlock:17},
     camera:{name:'핑크 디카',short:'디카',bg:'#e3ddd3',paper:'rgba(255,255,255,.84)',solid:'#f4f0ea',accent:'#e86a9a',ink:'#4a3a40',soft:'#9a8a90',line:'#ead3dc',cell:'#fbeef3',on:'#ffffff',over:'#c42f5e',leaf:'#3fd05a',font:UI_ROUND,icon:'camera',preview:'linear-gradient(180deg,#ece7df,#d8d2c8)',unlock:18},
     recipe:{name:'레시피북',short:'레시피',bg:'#ff8fb0',paper:'#ffffff',solid:'#ffffff',accent:'#ff5b8a',ink:'#6b3a4a',soft:'#c48a9c',line:'#ffd3e0',cell:'#fff0f5',on:'#ffffff',over:'#d0284f',leaf:'#7fcf8f',font:UI_ROUND,icon:'recipe',preview:'#ffd9e5',unlock:13},
     cafe:{name:'코지 카페',short:'카페',bg:'#fffaf0',paper:'#ffffff',solid:'#fffaf0',accent:'#e58aa3',ink:'#5c4033',soft:'#a08670',line:'#eadbc8',cell:'#fdf3e7',on:'#ffffff',over:'#c2435e',leaf:'#8a6650',font:UI_ROUND,icon:'cafe',preview:'#fdf1e4',unlock:12},
     parfait:{name:'딸기 파르페',short:'파르페',bg:'#fffbe8',paper:'#ffffff',solid:'#fffdf4',accent:'#f07aa2',ink:'#7a4a36',soft:'#b08a77',line:'#f3d6c8',cell:'#fff3f6',on:'#ffffff',over:'#d23b63',leaf:'#7fd6d0',font:UI_ROUND,icon:'parfait',preview:'#fff6e0',unlock:11},
     claw:{name:'인형뽑기',short:'인형뽑기',bg:'#f3c6ea',paper:'rgba(255,255,255,.7)',solid:'#fff0fa',accent:'#e85aa8',ink:'#6a3b6b',soft:'#a77aa6',line:'#f4c1e3',cell:'#fff0fa',on:'#ffffff',over:'#b8207a',leaf:'#ffd84a',font:UI_ROUND,icon:'claw',preview:'linear-gradient(160deg,#f6c9ea,#d9c6f6)',unlock:20},
     shortcake:{name:'딸기 쇼트케이크',short:'쇼트케이크',bg:'#fff8ea',paper:'#fffdf6',solid:'#fffdf6',accent:'#c8423f',ink:'#6b3a33',soft:'#b08a7e',line:'#f3dccd',cell:'#fdf1e7',on:'#ffffff',over:'#8e1f1c',leaf:'#f3d97a',font:UI_ROUND,icon:'cake',pattern:'sprinkle',preview:'repeating-linear-gradient(180deg,#fffaf0 0 9px,#c8423f 9px 12px,#f7e7a8 12px 16px,#f6d3da 16px 18px)',unlock:21},
     denim:{name:'데님 깅엄',short:'데님',bg:'#4d6fa3',paper:'#fffdf8',solid:'#fffdf8',accent:'#ec84a8',ink:'#2f3f62',soft:'#7f8cab',line:'#ead8e2',cell:'#fdf0f5',on:'#ffffff',over:'#d23b66',leaf:'#4d6fa3',font:UI_ROUND,icon:'denim',pattern:'gingham',preview:'linear-gradient(90deg,#f8d6e2 0 30%,#fff 30% 34%,#4d6fa3 34%)',unlock:22},
     rococo:{name:'로코코 카펫',short:'로코코',bg:'#a9b0ec',paper:'#fff7fb',solid:'#fff7fb',accent:'#cf5a8e',ink:'#5b3f6e',soft:'#9a86ad',line:'#efcbe2',cell:'#f8edf7',on:'#ffffff',over:'#b0275c',leaf:'#9aa3e8',font:UI_ROUND,icon:'rose',pattern:'damask',preview:'radial-gradient(circle,#a9b0ec 38%,#e7b8db 40%)',unlock:23},
     blackcat:{name:'검은 고양이',short:'검은냥',bg:'#17161c',paper:'#24222b',solid:'#24222b',accent:'#f5cf4a',ink:'#f3efe6',soft:'#a39eb2',line:'rgba(255,255,255,.1)',cell:'rgba(255,255,255,.06)',on:'#17161c',over:'#ff7d8f',leaf:'#f5cf4a',font:UI_ROUND,icon:'blackcat',pattern:'paw',preview:'#1e1c24',unlock:24},
     simple:{name:'심플',bg:'#f2f2f7',paper:'#ffffff',solid:'#ffffff',accent:'#007aff',ink:'#1c1c1e',soft:'#8e8e93',line:'#e5e5ea',cell:'#f2f2f7',on:'#ffffff',over:'#ff3b30',leaf:'#34c759',font:UI_SYS,icon:'',preview:'#f2f2f7'},
   };
   // 예전 테마를 쓰던 사람은 가장 비슷한 새 테마로 옮김
   const boards=()=>Number(db.praise?.boards)||0;
   // 해금: 처음엔 판 순서대로 열린 것을 그대로 옮겨 두고, 그다음부터는 뽑기로 연 것만 추가돼요
   function unlocks(){
     if(db.unlocks)return db.unlocks;
     const b=boards(),u={themes:Object.keys(THEMES).filter(id=>THEMES[id].unlock&&THEMES[id].unlock<=b),pets:Object.keys(PETS).filter(id=>PETS[id].unlock&&PETS[id].unlock<=b)};
     if(!ready)return u;
     db.unlocks=u;save();return u;
   }
   const unlocked=id=>!!THEMES[id]&&(!THEMES[id].unlock||unlocks().themes.includes(id));
   // ---- 픽셀 캐릭터 (아이콘) ----
   // 16x16 치비. 몸통 틀은 같고 귀·무늬·장식만 달라요. 4프레임: 기본 → 통통 → 기본 → 깜빡
   const PET_GEN=(()=>{
    const W=16,H=18;
    const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
    const toHex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
    const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return toHex(A.map((v,i)=>v+(B[i]-v)*t))};
    const dark=(c,t)=>mix(c,'#1a0f14',t),light=(c,t)=>mix(c,'#ffffff',t);

    function make(def,frame){
      const G=Array.from({length:H},()=>Array(W).fill('.'));
      const s=(x,y,c)=>{if(x>=0&&x<W&&y>=0&&y<H)G[y][x]=c};
      const sm=(x,y,c)=>{s(x,y,c);s(W-1-x,y,c)}; // 좌우 대칭
      const get=(x,y)=>(G[y]&&G[y][x])||'.';
      const blob=(cx,cy,rx,ry,c,only)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){
        const dx=(x+.5-cx)/rx,dy=(y+.5-cy)/ry;
        if(dx*dx+dy*dy<=1&&(!only||get(x,y)===only))s(x,y,c)}};
      const f=def.f||{};
      // 귀 (몸통보다 먼저: 몸통이 아래쪽을 덮음)
      if(f.ears==='cat'){[[3,2],[3,3],[4,3],[3,4],[4,4],[5,4],[2,5],[3,5],[4,5],[5,5],[6,5]].forEach(([x,y])=>sm(x,y,'B'));sm(4,4,'A');sm(3,3,'A')}
      if(f.ears==='fox'){[[2,1],[2,2],[3,2],[2,3],[3,3],[4,3],[2,4],[3,4],[4,4],[5,4],[2,5],[3,5],[4,5],[5,5],[6,5]].forEach(([x,y])=>sm(x,y,'B'));[[3,3],[3,4],[4,4]].forEach(([x,y])=>sm(x,y,'A'))}
      if(f.ears==='bunny'){for(let y=0;y<=5;y++){sm(4,y,'B');sm(5,y,'B')}for(let y=1;y<=4;y++)sm(5,y,'A');s(4,0,'.');s(11,0,'.')}
      if(f.ears==='bear'){blob(3.5,5,2,2,'B');blob(12.5,5,2,2,'B');sm(3,4,'A')}
      if(f.ears==='mouse'){blob(3,4.6,2.6,2.6,'B');blob(13,4.6,2.6,2.6,'B');blob(3,4.6,1.4,1.4,'A');blob(13,4.6,1.4,1.4,'A')}
      if(f.ears==='pig'){[[3,4],[3,5],[4,5],[4,4]].forEach(([x,y])=>sm(x,y,'B'));sm(3,4,'A')}
      if(f.ears==='small'){[[3,5],[4,4],[4,5]].forEach(([x,y])=>sm(x,y,'B'))}
      if(f.top==='eyebumps'){blob(4.5,6,2.4,2.4,'B');blob(11.5,6,2.4,2.4,'B')}
      if(f.top==='cloud'){blob(5.5,6,3,2.8,'B');blob(10.5,5.2,3.2,3,'B')}
      // 몸통
      const by=f.tall?10.2:10.8,ry=f.tall?6:5.4;
      blob(8,by,6.7,ry,'B');
      if(f.ghost){for(let x=1;x<=14;x++)s(x,15,'B');[2,3,6,7,10,11,14].forEach(x=>s(x,16,'B'))}
      else if(!f.nofeet){sm(4,16,'S');sm(5,16,'S')}
      // 음영: 오른쪽 아래는 진하게, 왼쪽 위는 밝게
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){
        if(G[y][x]!=='B')continue;
        const dx=(x+.5-8)/6.7,dy=(y+.5-by)/ry,r=dx*dx+dy*dy;
        if(r>.55&&dx+dy*.9>.55)G[y][x]='S';
        else if(r>.45&&dx<-.3&&dy<-.35)G[y][x]='H';
      }
      // 무늬
      if(f.cap){for(let y=0;y<=8;y++)for(let x=0;x<W;x++)if('BSH'.includes(get(x,y)))s(x,y,y<=6&&x<6?'C2':'C');for(let x=0;x<W;x++)s(x,8,'C');s(0,8,'.');s(15,8,'.');[[4,5],[10,4],[12,7],[7,7],[2,7]].forEach(([x,y])=>s(x,y,'D'))}
      if(f.caramel){for(let y=0;y<=6;y++)for(let x=0;x<W;x++)if('BSH'.includes(get(x,y)))s(x,y,'C');[3,7,12].forEach(x=>s(x,7,'C'))}
      if(f.belly)blob(8,14.2,f.belly,2.6,'A','B'),blob(8,14.2,f.belly,2.6,'A','S');
      if(f.face)for(const c of ['B','S','H'])blob(8,11.2,f.face,3.4,'A',c);
      if(f.muzzle)for(const c of ['B','S','H','A'])blob(8,12,2.6,1.4,'A2',c);
      if(f.mask)[[4.6,9.8],[11.4,9.8]].forEach(([cx,cy])=>{for(const c of ['B','S','H','A'])blob(cx,cy,1.9,1.8,'D',c)});
      if(f.stripes){[[7,5],[8,5],[7,6],[8,7],[1,9],[1,10],[14,9],[14,10]].forEach(([x,y])=>{if(get(x,y)!=='.')s(x,y,'D')});s(6,6,'D');s(9,6,'D')}
      if(f.spots){[[3,6],[4,6],[3,7],[11,13],[12,13],[12,12],[12,6]].forEach(([x,y])=>{if(get(x,y)!=='.')s(x,y,'D')})}
      if(f.seeds){[[4,7],[8,6],[12,8],[2,12],[6,14],[10,14],[13,12],[8,15]].forEach(([x,y])=>{if(get(x,y)!=='.')s(x,y,'Y')})}
      if(f.crease){s(8,5,'S');s(8,6,'S')}
      if(f.nori)for(let y=13;y<=16;y++)for(let x=5;x<=10;x++)if(get(x,y)!=='.')s(x,y,'D');
      if(f.shine){[[4,7],[5,7],[4,8],[11,13]].forEach(([x,y])=>s(x,y,'W'))}
      // 눈
      const ey=f.top==='eyebumps'?5:9;
      const eyes=(open)=>{for(const ex of [4,10]){
        if(open){s(ex,ey,'W');s(ex+1,ey,'E');s(ex,ey+1,'E');s(ex+1,ey+1,'E')}
        else{s(ex,ey+1,'E');s(ex+1,ey+1,'E')}}};
      eyes(frame!==2);
      // 볼·입·부리·코
      if(!f.noblush){sm(2,11,'P');sm(3,11,'P')}
      if(f.beak==='chick'){s(7,11,'C');s(8,11,'C');s(7,12,'C2');s(8,12,'C2')}
      else if(f.beak==='duck'){for(let x=6;x<=9;x++){s(x,11,'C');s(x,12,'C2')}}
      else if(f.snout){for(const c of ['B','S','H'])blob(8,12,2.3,1.3,'A',c);s(7,12,'M');s(8,12,'M')}
      else if(f.mouth==='wide'){for(let x=6;x<=9;x++)s(x,12,'M')}
      else if(f.mouth==='cat'){s(7,12,'M');s(8,12,'M');s(6,11,'M');s(9,11,'M')}
      else{s(7,12,'M');s(8,12,'M')}
      if(f.nose)s(7,11,'M'),s(8,11,'M');
      // 머리 장식
      if(f.top==='leaf'){[[8,2],[7,3],[8,3],[9,3],[6,4],[7,4],[9,4],[10,4],[5,5]].forEach(([x,y])=>s(x,y,'G'));s(10,5,'G');s(8,4,'G2')}
      if(f.top==='peachleaf'){[[8,2],[9,2],[9,3],[10,3],[10,4],[11,3]].forEach(([x,y])=>s(x,y,'G'))}
      if(f.top==='tuft'){s(8,2,'B');s(7,3,'B');s(8,3,'B');s(9,4,'B')}
      if(f.top==='spikes'){[[6,4],[8,3],[8,4],[10,4],[7,4]].forEach(([x,y])=>s(x,y,'C'))}
      if(f.top==='horns'){[[4,2],[4,3],[5,4],[11,2],[11,3],[10,4]].forEach(([x,y])=>s(x,y,'C'))}
      if(f.top==='cowhorns'){sm(2,4,'C');sm(3,5,'C')}
      if(f.top==='unicorn'){[[8,0],[7,1],[8,1],[7,2],[8,2],[7,3],[8,3],[7,4],[8,4]].forEach(([x,y])=>s(x,y,(x+y)%2?'C':'C2'));[[4,5],[5,5],[3,6],[4,6],[3,7],[2,8]].forEach(([x,y])=>s(x,y,'D'))}
      if(f.top==='antenna'){for(let y=1;y<=4;y++)sm(5,y,'D');sm(5,0,'C');sm(4,1,'C');sm(6,1,'C');sm(5,1,'C')}
      if(f.top==='bow'){[[11,4],[12,3],[13,4],[12,4],[11,3],[13,5],[11,5]].forEach(([x,y])=>s(x,y,'C'));s(12,4,'C2')}
      if(f.wool){for(const [x,y] of [[2,6],[4,5],[6,4],[9,4],[11,5],[13,6],[1,9],[14,9]])s(x,y,'H')}
      // 한 칸 내려앉기 (통통 움직임)
      if(frame===1){G.pop();G.unshift(Array(W).fill('.'))}
      return G;
    }
    function svg(def,frame,px){
      const G=make(def,frame),p=def.pal;
      const col={B:p.B,S:p.S||dark(p.B,.18),H:p.H||light(p.B,.45),A:p.A||light(p.B,.6),A2:p.A2||light(p.A||p.B,.5),
        C:p.C||'#ffb340',C2:p.C2||dark(p.C||'#ffb340',.2),D:p.D||'#3a2a30',E:p.E||'#2b1d24',W:p.W||'#ffffff',
        P:p.P||'#ff9fb6',M:p.M||dark(p.B,.55),Y:p.Y||'#ffe7ad',G:p.G||'#5fbf6a',G2:p.G2||'#3f9a4f'};
      const line=p.L||dark(p.B,.62);
      const at=(x,y)=>(G[y]&&G[y][x]&&G[y][x]!=='.')?G[y][x]:null;
      let r='';
      for(let y=-1;y<=H;y++)for(let x=-1;x<=W;x++){
        const c=at(x,y);
        if(c)r+=`<rect x="${x+1}" y="${y+1}" width="1" height="1" fill="${col[c]}"/>`;
        else if(at(x-1,y)||at(x+1,y)||at(x,y-1)||at(x,y+1))r+=`<rect x="${x+1}" y="${y+1}" width="1" height="1" fill="${line}"/>`;
      }
      return r;
    }
  return {make,svg,W,H};
   })();
     const PET_LIST=[
      {id:'berry',unlock:0,name:'말랑 딸기',pal:{B:'#f2546f',A:'#ffd0d8',L:'#7a2236'},f:{seeds:1,top:'leaf',noblush:0}},
      {id:'cheese',unlock:0,name:'치즈냥',pal:{B:'#ffb45e',A:'#ffd9b0',D:'#e9862e',L:'#7a4318'},f:{ears:'cat',stripes:1,mouth:'cat',belly:3.6}},
      {id:'kkami',unlock:4,name:'까망냥',pal:{B:'#4a4458',A:'#8c7ea8',E:'#ffd34d',W:'#fff6c9',P:'#e88aa8',L:'#1f1b28',M:'#c98ab0'},f:{ears:'cat',mouth:'cat'}},
      {id:'snowcat',unlock:2,name:'하양냥',pal:{B:'#fbf8f6',S:'#e7dfe2',H:'#ffffff',A:'#ffc2d1',L:'#7a6670',M:'#c98a9b'},f:{ears:'cat',mouth:'cat'}},
      {id:'bunny',unlock:0,name:'솜토끼',pal:{B:'#fffafc',S:'#eadfe6',H:'#ffffff',A:'#ffb8cc',L:'#7d6672',M:'#c98a9b'},f:{ears:'bunny'}},
      {id:'choco',unlock:7,name:'초코토끼',pal:{B:'#a8724f',A:'#f3c9a8',L:'#4a2b1a'},f:{ears:'bunny',belly:3.4}},
      {id:'bear',unlock:3,name:'곰돌이',pal:{B:'#b97a50',A:'#f0c9a2',A2:'#f4d8bb',L:'#4f2c16',M:'#3b2215'},f:{ears:'bear',muzzle:1,nose:1}},
      {id:'panda',unlock:6,name:'판다',pal:{B:'#fbfbfb',S:'#e3e3e8',H:'#ffffff',A:'#2f2c36',D:'#2f2c36',E:'#2f2c36',W:'#ffffff',L:'#2f2c36',M:'#2f2c36',P:'#ffb3c4'},f:{ears:'bear',mask:1}},
      {id:'chick',unlock:1,name:'삐약이',pal:{B:'#ffd84a',C:'#ff9a3c',L:'#7a5410'},f:{top:'tuft',beak:'chick'}},
      {id:'duck',unlock:5,name:'꽥꽥이',pal:{B:'#fdfdfb',S:'#e4e4dc',H:'#ffffff',C:'#ffad3b',L:'#6b6a5a'},f:{top:'tuft',beak:'duck'}},
      {id:'penguin',unlock:6,name:'펭펭',pal:{B:'#3c4a6b',A:'#ffffff',C:'#ffad3b',E:'#1b2133',L:'#171d2e'},f:{face:5,beak:'chick'}},
      {id:'hamster',unlock:3,name:'햄찌',pal:{B:'#f6b26b',A:'#fff3e6',L:'#734216'},f:{ears:'bear',belly:4.2,muzzle:1,mouth:'cat'}},
      {id:'mouse',unlock:8,name:'찍찍이',pal:{B:'#b9b6c6',A:'#ffc2d1',L:'#4d4a5c'},f:{ears:'mouse',nose:1}},
      {id:'pig',unlock:9,name:'꿀꿀이',pal:{B:'#ffb3c4',A:'#ff8fab',M:'#b2456a',L:'#8a3552'},f:{ears:'pig',snout:1,noblush:0}},
      {id:'cow',unlock:12,name:'음메소',pal:{B:'#fbfaf7',S:'#e6e3dc',H:'#ffffff',D:'#3d3540',A:'#ffc2d1',C:'#f3d38a',L:'#4a4248'},f:{ears:'small',spots:1,top:'cowhorns',snout:1}},
      {id:'sheep',unlock:10,name:'뭉게양',pal:{B:'#fff6e6',S:'#ecdcc2',H:'#ffffff',A:'#e9c9a6',L:'#7a6448',M:'#6b4f35'},f:{face:3.2,wool:1}},
      {id:'fox',unlock:12,name:'여울여우',pal:{B:'#ff9548',A:'#fff4ea',A2:'#ffffff',L:'#7a3a12'},f:{ears:'fox',muzzle:1,nose:1}},
      {id:'dog',unlock:9,name:'멍뭉이',pal:{B:'#f5deb5',A:'#a8734a',A2:'#fff7ea',L:'#6b4a2a',M:'#3b2a1a'},f:{ears:'bear',muzzle:1,nose:1}},
      {id:'frog',unlock:11,name:'개굴이',pal:{B:'#8bd36e',A:'#d8f5b8',L:'#2f5a22'},f:{top:'eyebumps',mouth:'wide',belly:3.8}},
      {id:'dino',unlock:19,name:'아기공룡',pal:{B:'#7ccf8a',A:'#e3f7c6',C:'#ffd166',L:'#2f5a35'},f:{top:'spikes',belly:3.6}},
      {id:'dragon',unlock:20,name:'보라용',pal:{B:'#a98be8',A:'#ffe3a3',C:'#ffd166',L:'#43307a'},f:{top:'horns',belly:3.6}},
      {id:'unicorn',unlock:20,name:'유니콘',pal:{B:'#fffbff',S:'#ece2f2',H:'#ffffff',C:'#ffd166',C2:'#ff9fc4',D:'#c7a6ff',L:'#7a6690'},f:{top:'unicorn',ears:'small'}},
      {id:'ghost',unlock:18,name:'몽글유령',pal:{B:'#f7f4ff',S:'#ddd4f7',H:'#ffffff',L:'#6c5f96'},f:{ghost:1,tall:1}},
      {id:'alien',unlock:18,name:'뾰롱이',pal:{B:'#8fe3c9',C:'#ff8fb1',D:'#5aa98f',L:'#245a49'},f:{top:'antenna'}},
      {id:'mushroom',unlock:17,name:'버섯돌이',pal:{B:'#fff0d9',S:'#efd9b8',C:'#ef5a5a',C2:'#ff7b72',D:'#ffffff',L:'#6b3530',M:'#8a5a40'},f:{cap:1}},
      {id:'peach',unlock:13,name:'복숭아',pal:{B:'#ffb3a1',H:'#ffe0d6',S:'#f78f86',G:'#6cc070',L:'#8a3f3a'},f:{top:'peachleaf',crease:1}},
      {id:'onigiri',unlock:14,name:'주먹밥',pal:{B:'#ffffff',S:'#ececec',H:'#ffffff',D:'#2f3b35',L:'#5a5a5a',M:'#8a7a7a'},f:{nori:1,nofeet:1}},
      {id:'pudding',unlock:15,name:'푸딩',pal:{B:'#ffd97a',C:'#9a5a2e',L:'#6b4214'},f:{caramel:1,nofeet:1}},
      {id:'cloud',unlock:15,name:'뭉실구름',pal:{B:'#f4f9ff',S:'#d6e6f7',H:'#ffffff',L:'#6a86a6',M:'#6a86a6'},f:{top:'cloud',nofeet:1}},
      {id:'slime',unlock:16,name:'민트젤리',pal:{B:'#7fe0c8',H:'#c9fff1',W:'#ffffff',L:'#227a64'},f:{shine:1,nofeet:1,top:'bow'}}
    ];
   const PETS=Object.fromEntries(PET_LIST.map(p=>[p.id,p]));
   // ---- 장식 (귀·머리에 다는 픽셀 소품, 전부 무료) ----
   const ACC=(()=>{
   const PAL={R:'#ef4b5f',r:'#b8283b',P:'#ff9cc0',p:'#e0608f',Y:'#ffd34d',y:'#d9a21b',W:'#ffffff',w:'#dfe3ee',K:'#2b2433',G:'#5fbf6a',g:'#3f9a4f',B:'#7fb8f0',b:'#3f7fd1',L:'#c3a6f2',l:'#8f6fd6',O:'#ff9f45',C:'#fff1c9',T:'#9a6440',S:'#c9ced8'};
   // [id, 이름, 기준 x, 기준 y, 그림]
   const ACC_LIST=[
    ['ribbon','핑크 리본',10,2,['pP.Pp','PPpPP','pP.Pp']],
    ['bluebow','하늘 리본',10,2,['bB.Bb','BBbBB','bB.Bb']],
    ['bigbow','빨간 왕리본',9,1,['rR...Rr','RRR.RRR','RRRrRRR','RRR.RRR','rR...Rr']],
    ['crown','금왕관',5,1,['Y.Y.Y.Y','YYYYYYY','YRYBYRY']],
    ['tiara','티아라',4,2,['...W...','.W.L.W.','WSWSWSW']],
    ['flower','분홍 꽃',11,2,['.P.','PYP','.P.']],
    ['daisy','데이지',11,2,['.W.','WYW','.W.']],
    ['wreath','꽃 화관',3,4,['PGYGPGYGPG']],
    ['berrypin','딸기 핀',11,1,['.g.','RRR','RWR','.R.']],
    ['cherry','체리',10,1,['..g..','.g.g.','RR.RR','RR.RR']],
    ['star','별 핀',10,1,['..Y..','YYYYY','.YYY.','Y...Y']],
    ['heart','하트 핀',10,2,['RR.RR','RRRRR','.RRR.','..R..']],
    ['moon','달 핀',11,1,['.YY','Y..','Y..','.YY']],
    ['cloud','구름 핀',10,2,['.WW..','WWWWW','.WWW.']],
    ['clover','네잎클로버',11,1,['.G.','GgG','.G.','..g']],
    ['leaf','새싹',7,1,['.G..','GG.G','..GG','..g.']],
    ['shroom','버섯 핀',10,1,['.RRR.','RWRWR','..C..']],
    ['butterfly','나비',10,1,['LL.LL','LLlLL','.L.L.']],
    ['phones','헤드폰',2,2,['...KKKKKK...','..K......K..','PP........PP','PP........PP','PP........PP']],
    ['witch','마녀 모자',4,0,['.....KK.','....KK..','...KKK..','..KLLKK.','KKKKKKKK']],
    ['santa','산타 모자',5,0,['.....W','...RR.','..RRR.','.RRRRR','WWWWWWW']],
   ];
   function accSvg(id,dy=0){
    const a=ACC_LIST.find(x=>x[0]===id);if(!a)return '';
    const [, ,ax,ay0,rows]=a;const ay=ay0+dy;const cells={};
    rows.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!=='.')cells[(ax+x)+','+(ay+y)]=c}));
    let o='';const has=(x,y)=>cells[x+','+y];
    const seen={};
    for(const k in cells){const [x,y]=k.split(',').map(Number);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const kk=(x+dx)+','+(y+dy);if(!has(x+dx,y+dy)&&!seen[kk]){seen[kk]=1;o+=`<rect x="${x+dx+1}" y="${y+dy+1}" width="1" height="1" fill="#3a2430"/>`}}}
    for(const k in cells){const [x,y]=k.split(',').map(Number);o+=`<rect x="${x+1}" y="${y+1}" width="1" height="1" fill="${PAL[cells[k]]}"/>`}
    return o;
   }
   return {LIST:ACC_LIST,svg:accSvg};
   })();
   const petSvg=(id,big,acc)=>{const p=PETS[id]||PETS.berry,{W,H}=PET_GEN;const a=acc?ACC.svg(acc):'',a1=acc?ACC.svg(acc,1):'';
     return `<svg class="px${big?' big':''}" viewBox="0 0 ${W+2} ${H+2}" shape-rendering="crispEdges" aria-hidden="true" style="overflow:visible">${[0,1,0,2].map((fr,i)=>`<g class="k${i}">${PET_GEN.svg(p,fr)}${fr===1?a1:a}</g>`).join('')}</svg>`};
   const curAcc=()=>ACC.LIST.some(x=>x[0]===db.acc)?db.acc:'';
   const petUnlocked=id=>!!PETS[id]&&(!PETS[id].unlock||unlocks().pets.includes(id));
   const stickerArt=id=>{const t=THEMES[id]||THEMES.pink;return art(t.icon||'star')};
   const THEME_ALIAS={dark:'night',ios:'ipod',airpods:'ipod',kraft:'lace',graphite:'simple',purple:'lavender',blue:'soda',green:'mint'};
   const theme=()=>THEMES[db.theme]||THEMES.pink;
   const logo=()=>theme().icon?art(theme().icon):ic('pencil');

   const PAPERS={
     cream:['크림','#fffaf3','#e9dcd3','#71584f'],
     pink:['딸기우유','#ffe9f0','#efbfcf','#79536a'],
     lavender:['라벤더','#f0e9ff','#d6c6f2','#66547e'],
     soda:['소다','#e7f5ff','#c0dff3','#496a83'],
     vintage:['빈티지','#e9d7b5','#c5ae8a','#624b3a'],
     white:['화이트','#ffffff','#eeeeee','#555555'],
     mint:['민트','#e8f8ee','#c8e9d4','#456e56'],
     dark:['다크','#292638','#59536d','#f6eefa']
   };
   const FONTS={
     basic:['기본','system-ui, sans-serif'],
     gothic:['고딕','"Malgun Gothic","Apple SD Gothic Neo",sans-serif'],
     serif:['명조','"Nanum Myeongjo","Batang",serif'],
     handwriting:['손글씨','"Nanum Pen Script",cursive'],
     rounded:['둥근 글씨','"Gowun Dodum","Nanum Gothic",sans-serif'],
     mono:['타자기','"Courier New",monospace']
   };
   const PACKS={
     큐티:'🎀 💗 🐰 🍓 🧸 🍰 🌷 🍒',
     자연:'🍀 🌻 🌿 🍄 🦋 🌼 🌱 🐝',
     반짝이:'✨ ⭐ 🌙 💎 🪄 🪐 ☁️ 🫧',
     감정:'🥰 😭 😴 😡 🥹 🥳 💸 🔥',
     문구:'📌 📎 📝 💌 📚 ✏️ 🎟️ 🗒️',
     먹거리:'🍮 🍩 🍪 🍕 🧋 🍦 🍉 🍡'
   };

   const fmt=n=>Math.round(Number(n)||0).toLocaleString('ko-KR');
   const short=n=>n>=10000?Math.round(n/1000)+'k':n>=1000?(n/1000).toFixed(1).replace(/\.0$/,'')+'k':String(Math.round(n));
   const esc=s=>String(s??'').replace(/[&<>"']/g,
     c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
   const dateKey=ms=>{
     const p=new Intl.DateTimeFormat('en-US',{
       timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'
     }).formatToParts(new Date(ms));
     const v=k=>p.find(x=>x.type===k)?.value;
     return `${v('year')}-${v('month')}-${v('day')}`;
   };
   const today=()=>dateKey(Date.now());
   // 저장은 0.3초 모아서 한 번에. 실패해도 팝업은 한 번만 띄운다.
   const setSaveState=t=>{const s=document.querySelector('#crd-root #save-state');if(s)s.textContent=t};
   async function flush(){
     clearTimeout(saveTimer);saveTimer=null;
     try{
       if(storageMode==='idb')await idbSet(KEY,db);
       else localStorage.setItem(KEY,JSON.stringify(db));
       setSaveState('저장됨 ✓');
     }catch(err){
       console.warn('[Cracker Diary] 저장 실패',err);
       setSaveState('저장 실패');
       if(!warnedFull){warnedFull=true;
         alert('다이어리 저장 공간이 부족해요.\n설정 → 데이터에서 JSON 백업을 받은 뒤, 안 쓰는 사진 스티커나 캡처를 지워 주세요.');}
     }
   }
   let ready=false; // 저장된 일기를 다 불러오기 전에는 저장하지 않음 (빈 데이터로 덮어쓰기 방지)
   const save=()=>{if(!ready)return false;clearTimeout(saveTimer);saveTimer=setTimeout(flush,300);return true};
   const download=(name,data,type)=>{
     const blob=data instanceof Blob?data:new Blob([data],{type});
     const url=URL.createObjectURL(blob),a=document.createElement('a');
     a.href=url;a.download=name;a.click();
     setTimeout(()=>URL.revokeObjectURL(url),3000);
   };

   // 일별 합계는 db.usage에 누적 저장. from 이전 날짜는 저장값 유지, from 이후는 새 조회값으로 교체.
   const mergeUsage=(stored,fresh,from)=>{const out={};for(const [d,v] of Object.entries(stored))if(from&&d<from)out[d]=v;for(const [d,v] of Object.entries(fresh))if(!from||d>=from)out[d]=v;return Object.fromEntries(Object.entries(out).sort())};
   // 전체·월별 합계. amount와 같은 기준(보정 포함, 0 이하는 미사용)으로 계산.
   const usageOverview=(usage,manual)=>{const months={};let total=0,days=0,first='';for(const d of [...new Set([...Object.keys(usage),...Object.keys(manual)])].sort()){const v=Math.max(0,(Number(usage[d])||0)+(Number(manual[d])||0));if(!v)continue;first||=d;total+=v;days++;const m=months[d.slice(0,7)]||={month:d.slice(0,7),total:0,days:0};m.total+=v;m.days++}return {total,days,first,months:Object.values(months)}};
   let usage=db.usage||{},apiOk=false,status='연결 전',busy=false;
   let tab='calendar',month=today().slice(0,7),day=today();
   let themeFoldOpen=false,diaryOpen=false,pack='큐티',selected=-1,noteTimer=null,showAllMonths=false;
   let selectedCapture=-1;

   const amount=d=>Math.max(0,(Number(usage[d])||0)+(Number(db.manual[d])||0));
   const total=m=>{
     const [y,mo]=m.split('-').map(Number);
     return Array.from({length:new Date(y,mo,0).getDate()},(_,i)=>
       amount(`${m}-${String(i+1).padStart(2,'0')}`))
       .reduce((a,b)=>a+b,0);
   };
   const dateMove=(d,n)=>{
     const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);
     return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;
   };
   const hasDiary=d=>!!(db.notes[d]||db.stickers[d]?.length||db.captures[d]?.length);

   const css=document.createElement('style');
   css.textContent=`
   #crd-root{--bg:#fff4f6;--paper:#fff;--solid:#fff;--accent:#ec5a76;--ink:#5d3a45;--soft:#a77d8a;
     --line:#f7dde4;--cell:#fff0f3;--on:#fff;--over:#c42f4e;--leaf:#5fae6e;--ui-font:${UI_ROUND};
     position:fixed;inset:0;z-index:2147483000;pointer-events:none;
     font-family:var(--ui-font);color:var(--ink);letter-spacing:-.2px}
   #crd-root *{box-sizing:border-box}
   #crd-root button,#crd-root input,#crd-root textarea,#crd-root select{font:inherit;letter-spacing:inherit}
   #crd-root button{cursor:pointer;-webkit-tap-highlight-color:transparent}
   #crd-root svg{display:block}
   #crd-root .fab{display:none;position:absolute;right:10px;top:55%;pointer-events:auto;overflow:hidden;isolation:isolate;
     align-items:center;justify-content:center;min-width:64px;border:1.5px solid var(--accent);background:var(--solid);color:var(--ink);
     border-radius:50px;padding:7px 13px;box-shadow:0 4px 16px rgba(0,0,0,.2);
     font-size:13px;font-weight:700;touch-action:none;user-select:none;-webkit-user-select:none}
   #crd-root.fab-on:not(.open) .fab{display:flex}
   #crd-root .fab .num{position:relative;z-index:1;font-variant-numeric:tabular-nums}
   #crd-root .fab{gap:4px;padding-left:5px}
   #crd-root .fab .px{width:28px;height:31px;position:relative;z-index:1;margin:-7px 0 -4px}
   #crd-root .px g{visibility:hidden}
   #crd-root .px .k0{animation:crd-k0 1.8s steps(1) infinite}
   #crd-root .px .k1{animation:crd-k1 1.8s steps(1) infinite}
   #crd-root .px .k2{animation:crd-k2 1.8s steps(1) infinite}
   #crd-root .px .k3{animation:crd-k3 1.8s steps(1) infinite}
   @keyframes crd-k0{0%{visibility:visible}25%{visibility:hidden}}
   @keyframes crd-k1{0%{visibility:hidden}25%{visibility:visible}50%{visibility:hidden}}
   @keyframes crd-k2{0%{visibility:hidden}50%{visibility:visible}90%{visibility:hidden}}
   @keyframes crd-k3{0%{visibility:hidden}90%{visibility:visible}}
   #crd-root .pet-choice .px g,#crd-root .pet-choice.locked .px g{animation:none}
   #crd-root .pet-choice .px .k0{visibility:visible}
   #crd-root .pet-choice.sel .px .k0{animation:crd-k0 1.8s steps(1) infinite}
   #crd-root .pet-choice.sel .px .k1{animation:crd-k1 1.8s steps(1) infinite}
   #crd-root .pet-choice.sel .px .k2{animation:crd-k2 1.8s steps(1) infinite}
   #crd-root .pet-choice.sel .px .k3{animation:crd-k3 1.8s steps(1) infinite}
   #crd-root .fab.over .px{animation:crd-shake .5s ease-in-out infinite}
   #crd-root .fab.hop .px{animation:crd-hop .6s cubic-bezier(.3,1.6,.5,1)}
   @keyframes crd-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-1.5px)}75%{transform:translateX(1.5px)}}
   @keyframes crd-hop{0%{transform:none}40%{transform:translateY(-9px)}100%{transform:none}}
   #crd-root .pet-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin:4px 0 2px}
   #crd-root .pet-choice{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;border:2px solid transparent;
     border-radius:12px;background:var(--cell);color:var(--ink);padding:6px 1px 4px;font-size:9.5px;font-weight:700;min-width:0}
   #crd-root .pet-choice span{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
   #crd-root .pet-choice .px{width:32px;height:35px}
   #crd-root .pet-choice.sel{border-color:var(--accent)}
   #crd-root .pet-choice.locked .px{filter:brightness(0) opacity(.25)}
   #crd-root .pet-choice.locked{color:var(--soft)}
   #crd-root .pet-choice .lk{position:absolute;top:2px;right:3px;font-size:8px}
   #crd-root .newpets{display:flex;justify-content:center;gap:10px;margin:0 auto 4px}
   #crd-root .newpets button{border:2px solid transparent;border-radius:14px;background:var(--cell);padding:6px 6px 3px;color:var(--ink);font-size:10px}
   #crd-root .newpets button.sel{border-color:var(--accent)}
   #crd-root .newpets .px{width:46px;height:51px}
   #crd-root .cheer .px.big{width:64px;height:69px;margin:0 auto}
   /* 연속 절약 불꽃 · 쓰다듬기 하트 */
   /* 선물 뽑기 */
   #crd-root .draw-cards{display:flex;gap:8px;justify-content:center;perspective:700px}
   #crd-root .dcard{position:relative;width:30%;max-width:96px;aspect-ratio:3/4;border:0;padding:0;background:none;cursor:pointer;
     transform-style:preserve-3d;transition:transform .6s cubic-bezier(.3,1.3,.5,1),opacity .4s;animation:crd-deal .45s cubic-bezier(.3,1.5,.5,1) backwards;animation-delay:calc(var(--i)*.1s)}
   @keyframes crd-deal{from{opacity:0;transform:translateY(30px) rotate(-8deg) scale(.7)}}
   #crd-root .dcard.flip{transform:rotateY(180deg)}
   #crd-root .dcard.flip:hover,#crd-root .dcard.flip:active{transform:rotateY(180deg) translateY(-4px)}
   #crd-root .dcard.chosen{transform:rotateY(180deg) scale(1.12);z-index:2}
   #crd-root .dcard.gone{opacity:.25;transform:rotateY(180deg) scale(.9)}
   #crd-root .dcard .b,#crd-root .dcard .f{position:absolute;inset:0;border-radius:14px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:0 4px 10px rgba(0,0,0,.15)}
   #crd-root .dcard .b{background:var(--accent);background-image:radial-gradient(circle,rgba(255,255,255,.35) 2px,transparent 2.5px);background-size:12px 12px;border:3px solid var(--solid)}
   #crd-root .dcard .b i{font-style:normal;font-size:30px;font-weight:900;color:var(--on)}
   #crd-root .dcard .f{transform:rotateY(180deg);border:3px solid var(--solid);padding:6px 4px}
   #crd-root .dcard .f svg{width:34px;height:34px}
   #crd-root .dcard .f.pet{background:var(--cell)}
   #crd-root .dcard .f.pet .px{width:46px;height:51px}
   #crd-root .dcard .f em{font-style:normal;font-size:11px;font-weight:800;line-height:1.2;text-align:center}
   #crd-root .draw-got{display:flex;gap:10px;justify-content:center;margin:10px 0 12px}
   #crd-root .draw-got .dg{width:96px;border-radius:14px;padding:10px 4px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;font-weight:800;animation:crd-pop .5s cubic-bezier(.3,1.6,.5,1)}
   #crd-root .draw-got .dg svg{width:36px;height:36px}
   #crd-root .draw-got .dg.pet{background:var(--cell)}
   #crd-root .draw-got .dg.pet .px{width:50px;height:55px}
   #crd-root .draw-btn{width:100%;margin-top:6px;animation:crd-pulse 1.4s infinite}
   /* 친밀도 */
   #crd-root .pet-choice .lv{position:absolute;left:3px;top:3px;font-size:8.5px;font-weight:800;color:var(--accent);background:var(--solid);border-radius:6px;padding:0 3px;line-height:13px}
   #crd-root .pet-choice{position:relative}
   #crd-root .bond{display:flex;align-items:center;gap:8px;background:var(--cell);border-radius:12px;padding:7px 10px;margin:0 0 8px;font-size:11.5px}
   #crd-root .bond b{color:var(--accent)}
   #crd-root .bond .bar{flex:1;height:6px;border-radius:6px;background:var(--line);overflow:hidden;min-width:40px}
   #crd-root .bond .bar i{display:block;height:100%;background:var(--accent);border-radius:6px}
   #crd-root .pat-word.lvup{font-size:17px;color:#9b5cf6}
   #crd-root .pat-word.fortune{font-size:15px;color:#7a5cf0}
   /* 결산 카드 */
   #crd-root .cheer>div:has(.recap-img){max-height:92%;overflow:auto;width:min(340px,92%);box-sizing:border-box}
   #crd-root .recap-img{width:100%;border-radius:14px;display:block;margin:0 0 10px;box-shadow:0 4px 14px rgba(0,0,0,.15)}
   #crd-root .pat-heart{position:absolute;z-index:7;pointer-events:none;font-size:16px;color:#ff6b95;animation:crd-heart 1.1s ease-out forwards}
   @keyframes crd-heart{0%{opacity:0;transform:translate(0,0) scale(.4)}20%{opacity:1;transform:translate(var(--hx),-14px) scale(1.15)}100%{opacity:0;transform:translate(calc(var(--hx)*1.8),-58px) scale(.8)}}
   #crd-root .fab.pat .px{animation:crd-squish .5s ease-in-out,crd-hop .6s cubic-bezier(.3,1.6,.5,1) .5s}
   @keyframes crd-squish{0%,100%{transform:none}30%{transform:scale(1.14,.84)}60%{transform:scale(.92,1.1)}}
   #crd-root .fab .px{transition:transform .35s ease-out}
   #crd-root .fab.holding .px{transform:scale(1.1,.88);transition:transform .45s ease-out}
   #crd-root .pat-word{position:absolute;z-index:8;pointer-events:none;white-space:nowrap;font-weight:800;font-size:14px;color:#ff5c8d;
     text-shadow:0 0 0 #fff,1.5px 0 #fff,-1.5px 0 #fff,0 1.5px #fff,0 -1.5px #fff,1px 1px #fff,-1px -1px #fff,1px -1px #fff,-1px 1px #fff;
     transform:translate(var(--tx,-50%),0);animation:crd-word 1.3s cubic-bezier(.2,1.4,.4,1) forwards}
   #crd-root .pat-word.big{font-size:18px;color:#ff7a2e}
   #crd-root .pat-word.hold{font-size:12px;color:var(--soft);animation:crd-holdw .45s ease-out forwards}
   @keyframes crd-word{0%{opacity:0;transform:translate(var(--tx,-50%),6px) scale(.5) rotate(var(--rot,0deg))}25%{opacity:1;transform:translate(var(--tx,-50%),-10px) scale(1.15) rotate(var(--rot,0deg))}75%{opacity:1;transform:translate(var(--tx,-50%),-26px) scale(1) rotate(var(--rot,0deg))}100%{opacity:0;transform:translate(var(--tx,-50%),-38px) scale(.9) rotate(var(--rot,0deg))}}
   @keyframes crd-holdw{from{opacity:0;transform:translate(var(--tx,-50%),4px)}to{opacity:1;transform:translate(var(--tx,-50%),-4px)}}
   #crd-root .pat-spark{position:absolute;z-index:7;pointer-events:none;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:var(--c,#ffd34d);
     animation:crd-spark .7s ease-out forwards}
   #crd-root .pat-spark.star{border-radius:0;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);width:10px;height:10px;margin:-5px 0 0 -5px}
   @keyframes crd-spark{0%{opacity:1;transform:translate(0,0) scale(1)}100%{opacity:0;transform:translate(var(--dx),var(--dy)) scale(.3)}}
   #crd-root .pat-ring{position:absolute;z-index:6;pointer-events:none;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;border:2.5px solid #ff8db0;
     animation:crd-ring .6s ease-out forwards}
   @keyframes crd-ring{from{opacity:.9;transform:scale(.4)}to{opacity:0;transform:scale(3.2)}}
   #crd-root .fab{-webkit-touch-callout:none}
   #crd-root .fab.has-acc[data-skin="pill"] .px{margin-top:-2px}
   #crd-root .fab .fillbox{position:absolute;inset:0;border-radius:inherit;overflow:hidden;z-index:-1;pointer-events:none}
   #crd-root .fab:not([data-skin="pill"]) .fillbox{display:none}
   #crd-root .fab[data-skin="pill"]{overflow:visible}
   #crd-root .fab .fill{position:absolute;left:0;top:0;bottom:0;width:0;z-index:-1;
     background:color-mix(in srgb,var(--accent) 32%,var(--solid));transition:width 1.4s cubic-bezier(.22,.9,.24,1)}
   #crd-root .fab .fill::after{content:'';position:absolute;inset:0;
     background:linear-gradient(100deg,transparent 35%,rgba(255,255,255,.6) 50%,transparent 65%);
     background-size:220% 100%;animation:crd-shine 2.6s linear infinite}
   #crd-root .fab .fill::before{content:'';position:absolute;top:-30%;bottom:-30%;right:-5px;width:10px;border-radius:50%;
     background:inherit;animation:crd-wave 1.6s ease-in-out infinite alternate}
   #crd-root .fab.empty .fill::before{display:none}
   @keyframes crd-shine{from{background-position:220% 0}to{background-position:-120% 0}}
   @keyframes crd-wave{from{transform:scaleX(.6)}to{transform:scaleX(1.25)}}
   #crd-root .fab.near .fill{background:color-mix(in srgb,var(--accent) 58%,var(--solid))}
   #crd-root .fab.near{color:var(--ink)}
   #crd-root .fab.over{border-color:var(--over);color:#fff}
   #crd-root .fab.over .fill{background:var(--over)}
   #crd-root .bubble{position:absolute;pointer-events:auto;z-index:6;max-width:220px;background:var(--solid);color:var(--ink);
     border:1.5px solid var(--accent);border-radius:16px;padding:9px 12px;font-size:12.5px;line-height:1.45;
     box-shadow:0 6px 20px rgba(0,0,0,.2);transform-origin:var(--tail-x,85%) 100%;animation:crd-pop .45s cubic-bezier(.3,1.6,.5,1)}
   #crd-root .bubble.below{transform-origin:var(--tail-x,85%) 0}
   #crd-root .bubble b{display:block;font-size:13.5px}
   #crd-root .bubble .who{display:block;font-size:10px;font-weight:700;color:var(--accent);margin-bottom:2px}
   #crd-root .bubble.over{border-color:var(--over)}
   #crd-root .bubble::after{content:'';position:absolute;right:22px;bottom:-7px;width:12px;height:12px;background:inherit;
     border-right:1.5px solid;border-bottom:1.5px solid;border-color:inherit;transform:rotate(45deg)}
   #crd-root .bubble.below::after{bottom:auto;top:-7px;transform:rotate(225deg)}
   #crd-root .bubble.out{animation:crd-out .25s ease-in forwards}
   @keyframes crd-pop{from{opacity:0;transform:scale(.4) translateY(8px)}to{opacity:1;transform:none}}
   @keyframes crd-out{to{opacity:0;transform:scale(.7)}}

   /* ---- 아이콘 모양 ---- */
   #crd-root .fab .tag,#crd-root .fab .info,#crd-root .fab .shadow,#crd-root .fab .nm,#crd-root .fab .hearts,#crd-root .fab .batt2,#crd-root .fab .num2{display:none}
   #crd-root .fab[data-skin="pill"] .tag{display:contents}
   #crd-root .fab[data-skin="pill"] .frame{order:-1}
   #crd-root .fab:not([data-skin="pill"]){border:0;background:transparent;padding:0;box-shadow:none;overflow:visible;min-width:0;flex-direction:column;align-items:center;gap:2px}
   #crd-root .fab:not([data-skin="pill"]) .fill{display:none}
   #crd-root .fab:not([data-skin="pill"]) .px{margin:0;width:38px;height:42px}
   #crd-root .fab .frame{position:relative;z-index:1;display:flex}
   /* 말풍선 */
   #crd-root .fab[data-skin="bubble"] .tag{display:block;position:relative;background:var(--solid);border:2px solid var(--accent);border-radius:12px;padding:0 9px;font-size:12px;margin-bottom:5px;box-shadow:0 2px 6px rgba(0,0,0,.12)}
   #crd-root .fab[data-skin="bubble"] .tag::after{content:'';position:absolute;left:50%;bottom:-6px;margin-left:-5px;border:5px solid transparent;border-top-color:var(--accent);border-bottom:0}
   #crd-root .fab[data-skin="bubble"] .px{filter:drop-shadow(0 2px 3px rgba(0,0,0,.18))}
   /* 동글 뱃지 */
   #crd-root .fab[data-skin="badge"] .frame{width:58px;height:58px;border-radius:50%;background:var(--solid);border:2.5px solid var(--accent);align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,.18)}
   #crd-root .fab[data-skin="badge"] .frame .px{width:34px;height:37px}
   #crd-root .fab[data-skin="badge"] .info{display:block;order:3;margin-top:-12px;position:relative;z-index:2}
   #crd-root .fab[data-skin="badge"] .num2{display:block;background:var(--accent);color:var(--on);font-size:11px;padding:0 8px;border-radius:10px;white-space:nowrap}
   /* 캐릭터만 */
   #crd-root .fab[data-skin="bare"] .tag{display:block;order:0;background:var(--ink);color:var(--bg);font-size:10.5px;border-radius:6px;padding:0 6px}
   #crd-root .fab[data-skin="bare"] .frame{order:1}
   #crd-root .fab[data-skin="bare"] .shadow{display:block;order:2;width:30px;height:6px;border-radius:50%;background:rgba(0,0,0,.18);margin-top:-4px}
   /* 원형 게이지 */
   #crd-root .fab[data-skin="ring"] .frame{width:62px;height:62px;border-radius:50%;align-items:center;justify-content:center;
     background:conic-gradient(var(--accent) var(--pct,0%),color-mix(in srgb,var(--accent) 18%,var(--solid)) 0);box-shadow:0 3px 10px rgba(0,0,0,.18)}
   #crd-root .fab.over[data-skin="ring"] .frame{background:var(--over)}
   #crd-root .fab[data-skin="ring"] .frame::before{content:'';position:absolute;inset:6px;border-radius:50%;background:var(--solid)}
   #crd-root .fab[data-skin="ring"] .frame .px{width:32px;height:35px}
   #crd-root .fab[data-skin="ring"] .info,#crd-root .fab[data-skin="ring"] .num2{display:block;font-size:12px;text-shadow:0 0 3px var(--solid),0 0 3px var(--solid)}
   /* 하트 게이지 */
   #crd-root .fab[data-skin="hearts"]{flex-direction:row;background:var(--solid);border:2px solid color-mix(in srgb,var(--accent) 45%,var(--solid));border-radius:16px;padding:3px 10px 3px 3px;gap:6px;box-shadow:0 3px 10px rgba(0,0,0,.15)}
   #crd-root .fab[data-skin="hearts"] .px{width:32px;height:35px}
   #crd-root .fab[data-skin="hearts"] .info{display:block;text-align:left;line-height:1.2}
   #crd-root .fab[data-skin="hearts"] .hearts{display:block;color:var(--accent);font-size:13px;letter-spacing:-1px}
   #crd-root .fab[data-skin="hearts"] .hearts i{font-style:normal;color:color-mix(in srgb,var(--accent) 22%,var(--solid))}
   #crd-root .fab.over[data-skin="hearts"] .hearts i{color:color-mix(in srgb,var(--soft) 45%,var(--solid))}
   #crd-root .fab.over[data-skin="hearts"] .hearts::after{content:" 💔";font-size:11px}
   #crd-root .fab[data-skin="hearts"] .num2{display:block;font-size:10px;color:var(--soft)}
   /* 다마고치 */
   #crd-root .fab[data-skin="tama"]{width:72px;height:84px;justify-content:center;border-radius:50% 50% 46% 46%/56% 56% 44% 44%;
     background:color-mix(in srgb,var(--accent) 55%,#fff);border:2.5px solid var(--accent);box-shadow:0 4px 12px rgba(0,0,0,.2)}
   #crd-root .fab[data-skin="tama"] .frame{width:46px;height:38px;background:#c9e3c0;border:2.5px solid #6f6268;border-radius:6px;align-items:center;justify-content:center}
   #crd-root .fab[data-skin="tama"] .frame .px{width:28px;height:31px;filter:grayscale(1) contrast(1.4) brightness(.75)}
   #crd-root .fab[data-skin="tama"] .info,#crd-root .fab[data-skin="tama"] .num2{display:block}
   #crd-root .fab[data-skin="tama"] .num2{font:700 10px monospace;background:#fff;color:#5d3a45;border-radius:4px;padding:0 4px;margin-top:1px}
   /* 이름표 */
   #crd-root .fab[data-skin="nametag"]{flex-direction:row;background:var(--solid);border:2px solid var(--ink);border-radius:10px;padding:2px 10px 2px 2px;gap:4px;box-shadow:3px 3px 0 var(--ink)}
   #crd-root .fab[data-skin="nametag"] .px{width:32px;height:35px}
   #crd-root .fab[data-skin="nametag"] .info{display:block;text-align:left;line-height:1.15}
   #crd-root .fab[data-skin="nametag"] .nm{display:block;font-size:10px;color:var(--accent)}
   #crd-root .fab[data-skin="nametag"] .num2{display:block;font-size:13px}
   /* 배터리 */
   #crd-root .fab[data-skin="battery"]{flex-direction:row;gap:5px}
   #crd-root .fab[data-skin="battery"] .px{filter:drop-shadow(0 2px 3px rgba(0,0,0,.18))}
   #crd-root .fab[data-skin="battery"] .info{display:block;text-align:center}
   #crd-root .fab[data-skin="battery"] .batt2{display:block;position:relative;width:40px;height:18px;border:2.5px solid var(--ink);border-radius:5px;padding:2px;background:var(--solid)}
   #crd-root .fab[data-skin="battery"] .batt2::after{content:'';position:absolute;right:-6px;top:4px;width:3px;height:6px;background:var(--ink);border-radius:0 2px 2px 0}
   #crd-root .fab[data-skin="battery"] .batt2 i{display:block;height:100%;width:var(--left,100%);border-radius:2px;background:#6cc28a;transition:width 1s}
   #crd-root .fab.near[data-skin="battery"] .batt2 i{background:#f0b23a}
   #crd-root .fab.over[data-skin="battery"] .batt2{border-color:var(--over)}
   #crd-root .fab[data-skin="battery"] .num2{display:block;font-size:10px;color:var(--ink);text-shadow:0 0 3px var(--solid)}
   /* 폴라로이드 */
   #crd-root .fab[data-skin="polaroid"]{background:#fff;padding:4px 4px 2px;border-radius:2px;box-shadow:0 3px 10px rgba(0,0,0,.22);transform:rotate(-5deg);gap:0}
   #crd-root .fab[data-skin="polaroid"] .frame{width:50px;height:46px;background:color-mix(in srgb,var(--accent) 22%,#fff);align-items:center;justify-content:center}
   #crd-root .fab[data-skin="polaroid"] .frame .px{width:32px;height:35px}
   #crd-root .fab[data-skin="polaroid"] .info,#crd-root .fab[data-skin="polaroid"] .num2{display:block}
   #crd-root .fab[data-skin="polaroid"] .num2{font:400 15px/1.1 "Nanum Pen Script",cursive;color:#5d3a45}
   #crd-root .fab.over:not([data-skin="pill"]) .num,#crd-root .fab.over:not([data-skin="pill"]) .num2{color:var(--over)}
   #crd-root .fab[data-skin="badge"].over .num2{color:#fff;background:var(--over)}
   /* 캐릭터 숨기기 (숫자만) */
   #crd-root .fab .pnum{display:none}
   #crd-root .fab.nopet .frame .pet,#crd-root .fab.nopet .shadow{display:none!important}
   #crd-root .fab.nopet:not([data-skin="badge"]):not([data-skin="ring"]):not([data-skin="tama"]):not([data-skin="polaroid"]) .frame{display:none}
   #crd-root .fab.nopet[data-skin="pill"]{padding-left:13px}
   #crd-root .fab.nopet[data-skin="bubble"] .tag{margin-bottom:0;font-size:13px;padding:2px 11px}
   #crd-root .fab.nopet[data-skin="bubble"] .tag::after{display:none}
   #crd-root .fab.nopet[data-skin="bare"] .tag{font-size:13px;padding:3px 9px;border-radius:9px}
   #crd-root .fab.nopet[data-skin="hearts"],#crd-root .fab.nopet[data-skin="nametag"]{padding-left:10px}
   #crd-root .fab.nopet[data-skin="badge"] .pnum,#crd-root .fab.nopet[data-skin="ring"] .pnum,#crd-root .fab.nopet[data-skin="tama"] .pnum,#crd-root .fab.nopet[data-skin="polaroid"] .pnum{display:block;position:relative;z-index:2;font-size:14px;font-weight:800;font-variant-numeric:tabular-nums}
   #crd-root .fab.nopet[data-skin="badge"] .info,#crd-root .fab.nopet[data-skin="ring"] .info{display:none}
   #crd-root .fab.nopet[data-skin="tama"] .pnum{font:700 13px monospace;color:#3d5236}
   #crd-root .fab.nopet[data-skin="tama"] .info{display:none}
   #crd-root .fab.nopet[data-skin="polaroid"] .pnum{font:400 22px/1 "Nanum Pen Script",cursive;color:#5d3a45}
   #crd-root .fab.over.nopet .pnum{color:var(--over)}
   #crd-root .fab.nopet[data-skin="polaroid"] .info{display:none}
   #crd-root .fab.nopet[data-skin="ring"] .pnum{font-size:12.5px;letter-spacing:-.3px}
   #crd-root .fab.over.nopet[data-skin="tama"] .pnum{color:#b4232f}
   #crd-root .fab.nopet[data-skin="battery"] .num2{font-size:12.5px;font-weight:800}
   #crd-root .fab.over[data-skin="battery"] .num2{text-shadow:none}
   #crd-root .fab{scale:var(--fsz,1);transform-origin:100% 0}
   #crd-root .size-row{display:flex;align-items:center;gap:8px;margin:2px 2px 8px}
   #crd-root .size-row input{flex:1;accent-color:var(--accent);min-width:0;height:28px}
   #crd-root .size-row b{min-width:46px;text-align:right;font-size:12px}
   #crd-root .fab-style{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin:2px 0 8px}
   #crd-root .fab-style button{border:2px solid transparent;border-radius:12px;background:var(--cell);color:var(--ink);padding:6px 1px 4px;font-size:9.5px;font-weight:700;min-width:0}
   #crd-root .fab-style button span{display:block;font-size:18px;line-height:1.2}
   #crd-root .fab-style button.sel{border-color:var(--accent)}
   #crd-root .toggle{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9px 2px;
     border-top:1px solid var(--line);font-size:13px;cursor:pointer}
   #crd-root .toggle small{display:block;font-size:11px;color:var(--soft);font-weight:400}
   #crd-root .toggle input{width:20px;height:20px;flex:none;margin:0;padding:0;accent-color:var(--accent)}
   #crd-root .mask{display:none;position:absolute;inset:0;background:rgba(0,0,0,.35);pointer-events:auto}
   #crd-root.open .mask{display:block}
   #crd-root .panel{display:none;position:absolute;right:15px;bottom:15px;
     width:min(420px,calc(100vw - 30px));height:min(760px,90vh);background:var(--bg);
     border-radius:24px;overflow:hidden;pointer-events:auto;flex-direction:column;
     box-shadow:0 14px 44px rgba(0,0,0,.24)}
   #crd-root.open .panel{display:flex}
   #crd-root .head,#crd-root .content,#crd-root .bottom{position:relative;z-index:1}
   #crd-root .head{display:flex;align-items:center;justify-content:space-between;
     padding:10px 10px 10px 16px;background-color:var(--bg);background-image:var(--pattern,none);
     background-size:var(--pattern-size,auto);border-bottom:1px solid var(--line)}
   #crd-root .brand{display:flex;align-items:center;gap:7px;font-size:15px;font-weight:700}
   #crd-root .brand svg{width:24px;height:24px}
   #crd-root .iconbtn{flex:none;width:34px;height:34px;border:0;border-radius:50%;padding:0;
     background:transparent;color:var(--soft);display:grid;place-items:center}
   #crd-root .iconbtn svg{width:19px;height:19px}
   #crd-root .iconbtn.fill{background:var(--accent);color:var(--on)}
   #crd-root .head .iconbtn{background:var(--paper);border:1px solid var(--line);width:32px;height:32px}
   #crd-root .content{flex:1;min-height:0;padding:10px 12px 16px;overflow:auto;overscroll-behavior:contain;overflow-anchor:none}
   #crd-root .bottom{display:flex;padding:3px 6px 5px;background:var(--paper);border-top:1px solid var(--line)}
   #crd-root .bottom button{flex:1;border:0;background:transparent;color:var(--soft);display:flex;
     flex-direction:column;align-items:center;gap:2px;padding:6px 0 3px;font-size:11px}
   #crd-root .bottom button svg{width:22px;height:22px}
   #crd-root .bottom button.active{color:var(--accent);font-weight:700}
   #crd-root .card{background:var(--paper);border:1px solid var(--line);border-radius:18px;padding:12px;margin-bottom:10px}
   #crd-root .title{font-weight:700;font-size:14px;margin-bottom:10px}
   #crd-root .row{display:flex;align-items:center;justify-content:space-between;gap:7px}
   #crd-root .muted{font-size:11px;color:var(--soft);line-height:1.5}
   #crd-root .btn{border:1px solid var(--line);background:var(--paper);color:var(--ink);
     padding:8px 10px;border-radius:12px;font-size:12px}
   #crd-root .primary{background:var(--accent);border-color:var(--accent);color:var(--on)}
   #crd-root .tools{display:flex;flex-wrap:wrap;gap:5px;margin:10px 0}

   #crd-root .strip-top{display:flex;justify-content:space-between;align-items:flex-end;gap:8px}
   #crd-root .lbl{display:block;font-size:11px;color:var(--soft);margin-bottom:2px}
   #crd-root .big{font-size:25px;font-weight:700;letter-spacing:-.6px}
   #crd-root .strip-top .of{font-size:12px;color:var(--soft)}
   #crd-root .strip-top .right{text-align:right;font-size:15px;font-weight:700}
   #crd-root .bars{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}
   #crd-root .bar{height:6px;border-radius:6px;background:var(--cell);overflow:hidden}
   #crd-root .bar span{display:block;height:100%;background:var(--accent);border-radius:6px}
   #crd-root .bar.over span{background:var(--over)}
   #crd-root .bars small{display:block;font-size:10px;color:var(--soft);margin-top:4px}
   #crd-root .msg{font-size:12px;color:var(--soft);margin-top:8px}

   #crd-root .quick{display:flex;gap:4px;align-items:center;background:var(--paper);border:1px solid var(--line);
     border-radius:18px;padding:5px 5px 5px 12px;margin-bottom:10px}
   #crd-root .quick .qicon svg{width:20px;height:20px;color:var(--accent)}
   #crd-root .quick input{flex:1;min-width:0;border:0;background:transparent;padding:9px 4px;outline:0;color:var(--ink);font-size:14px}
   #crd-root .quick input::placeholder{color:var(--soft)}
   #crd-root .note-peek{display:block;width:100%;text-align:left;border:0;background:var(--paper);color:var(--ink);
     border-radius:14px;padding:9px 12px;font-size:13px;line-height:1.55;margin:-4px 0 4px;
     white-space:pre-wrap;max-height:70px;overflow:hidden;position:relative}

   #crd-root .cal-head{display:flex;align-items:center;justify-content:space-between;margin:-4px -4px 6px}
   #crd-root .cal-head b{font-size:15px}
   #crd-root .cal{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}
   #crd-root .week{text-align:center;font-size:10px;padding:2px 0 4px;color:var(--soft)}
   #crd-root .cal button{position:relative;height:44px;min-width:0;border:0;border-radius:11px;
     background:var(--cell);color:var(--ink);padding:0;font-size:12px;display:flex;flex-direction:column;
     align-items:center;justify-content:center;gap:2px}
   #crd-root .cal button small{font-size:9px;line-height:1;color:var(--soft);letter-spacing:-.4px;
     max-width:100%;overflow:hidden;white-space:nowrap}
   #crd-root .l1{background:color-mix(in srgb,var(--accent) 20%,var(--cell))!important}
   #crd-root .l2{background:color-mix(in srgb,var(--accent) 42%,var(--cell))!important}
   #crd-root .l3{background:color-mix(in srgb,var(--accent) 68%,var(--cell))!important;color:var(--on)!important}
   #crd-root .l4{background:var(--accent)!important;color:var(--on)!important}
   #crd-root .lover{background:var(--over)!important;color:#fff!important}
   #crd-root .cal .l3 small,#crd-root .cal .l4 small,#crd-root .cal .lover small{color:inherit;opacity:.85}
   #crd-root .cal button.today{box-shadow:inset 0 0 0 2px var(--ink)}
   #crd-root .cal button.future{opacity:.5}
   #crd-root .cal .dot{position:absolute;top:4px;right:5px;width:5px;height:5px;border-radius:50%;background:var(--leaf)}
   #crd-root .legend{display:flex;align-items:center;justify-content:flex-end;gap:4px;margin-top:8px;font-size:10px;color:var(--soft)}
   #crd-root .legend i{display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--cell)}
   #crd-root .legend .gap{width:6px}
   #crd-root .legend .dotk{width:6px;height:6px;border-radius:50%;background:var(--leaf)}

   #crd-root .diary-top{display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:8px}
   #crd-root .daynav{display:flex;align-items:center;gap:2px;font-size:15px;font-weight:700}
   #crd-root .back{display:flex;align-items:center;gap:2px;border:0;background:transparent;color:var(--soft);padding:6px 4px;font-size:12px}
   #crd-root .back svg{width:17px;height:17px}
   #crd-root .save-state{font-size:11px;color:var(--soft);min-width:42px;text-align:right}
   #crd-root .dayinfo{display:flex;align-items:center;gap:6px;background:var(--cell);border-radius:12px;
     padding:7px 10px;margin-bottom:8px;font-size:12px}
   #crd-root .dayinfo svg{width:18px;height:18px;flex:none}
   #crd-root .capture-btn{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin:10px 0 4px;padding:11px}
   #crd-root .capture-btn svg{width:18px;height:18px}
   #crd-root .diary-fold{border:1px solid var(--line);border-radius:14px;background:var(--paper);margin:8px 0;overflow:hidden}
   #crd-root .diary-fold>summary{display:flex;align-items:center;justify-content:space-between;list-style:none;cursor:pointer;padding:12px;font-size:12px;font-weight:700;user-select:none}
   #crd-root .diary-fold>summary::-webkit-details-marker{display:none}
   #crd-root .diary-fold>summary::after{content:'⌄';font-size:17px;color:var(--soft);transition:transform .15s}
   #crd-root .diary-fold[open]>summary::after{transform:rotate(180deg)}
   #crd-root .fold-body{padding:0 10px 10px;border-top:1px solid var(--line)}
   #crd-root .fold-body .tools{margin:8px 0}
   #crd-root .fold-body .muted{margin:8px 0 4px}

   #crd-root .metrics{display:grid;grid-template-columns:1fr 1fr;gap:8px}
   #crd-root .metric{background:var(--cell);border-radius:12px;padding:10px}
   #crd-root .metric strong{display:block;font-size:18px;margin-top:4px}
   #crd-root .progress{height:7px;background:var(--cell);border-radius:10px;overflow:hidden;margin:8px 0}
   #crd-root .progress span{display:block;height:100%;background:var(--accent);border-radius:10px}
   #crd-root .mini{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
   #crd-root .mini>div{background:var(--cell);border-radius:11px;padding:7px 8px;min-width:0}
   #crd-root .mini span{display:block;font-size:10px;color:var(--soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
   #crd-root .mini b{display:block;font-size:14px;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
   #crd-root .mlist{margin-top:10px}
   #crd-root .mrow{display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;color:inherit;
     padding:6px 4px;border-radius:9px;font-size:12px;text-align:left}
   #crd-root .mrow.sel{background:var(--cell)}
   #crd-root .mname{flex:none;width:44px}
   #crd-root .mname small{font-size:9px;color:var(--soft)}
   #crd-root .mbar{flex:1;height:6px;border-radius:6px;background:var(--cell);overflow:hidden}
   #crd-root .mrow.sel .mbar{background:var(--paper)}
   #crd-root .mbar span{display:block;height:100%;background:var(--accent);border-radius:6px}
   #crd-root .mval{flex:none;min-width:62px;text-align:right;font-weight:700}
   #crd-root .more{display:block;width:100%;margin-top:4px;border:0;background:transparent;color:var(--accent);font-size:12px;padding:6px}
   #crd-root .month-row{display:block;width:100%;text-align:left;background:var(--cell);color:inherit;
     border:1px solid transparent;border-radius:12px;padding:9px 10px;margin-top:6px}
   #crd-root .month-row.sel{border-color:var(--accent)}
   #crd-root .month-row .progress,#crd-root .month-row .muted{display:block}
   #crd-root .month-row .progress{background:var(--paper)}
   #crd-root input,#crd-root select{width:100%;padding:9px;border:1px solid var(--line);
     border-radius:12px;background:var(--paper);color:var(--ink)}
   #crd-root select option{color:#222;background:#fff}

   #crd-root .sheet{--sheet-bg:#fffaf3;--sheet-line:#e9dcd3;--sheet-ink:#71584f;
     position:relative;min-height:410px;border:1px solid var(--line);border-radius:14px;
     background:var(--sheet-bg);color:var(--sheet-ink);overflow:hidden}
   #crd-root .sheet.lined{background-image:repeating-linear-gradient(
     to bottom,transparent 0,transparent 30px,var(--sheet-line) 31px)}
   #crd-root .sheet.grid{background-image:linear-gradient(var(--sheet-line) 1px,transparent 1px),
     linear-gradient(90deg,var(--sheet-line) 1px,transparent 1px);background-size:24px 24px}
   #crd-root .writing{display:block;position:relative;z-index:1;
     width:calc(100% - 24px);height:250px;margin:12px;padding:0;
     background:transparent;border:0;outline:0;resize:none;
     color:inherit;font:14px/31px system-ui,sans-serif}
   #crd-root .writing::placeholder{color:inherit;opacity:.45}
   #crd-root .captures{position:absolute;inset:0;z-index:2;pointer-events:none}
   #crd-root .capture{position:absolute;left:0;top:0;width:85%;padding:0;
     pointer-events:auto;cursor:grab;touch-action:none;user-select:none}
   #crd-root .capture:active{cursor:grabbing}
   #crd-root .sheet.crd-dragging{overflow:hidden;overflow-anchor:none}
   #crd-root .sheet.crd-dragging .capture-toolbar,#crd-root .sheet.crd-dragging .sticker-toolbar{visibility:hidden!important}
   #crd-root .capture.selected-capture{outline:1px dashed var(--accent);outline-offset:3px;border-radius:7px}
   #crd-root .capture img{display:block;width:100%;height:auto;pointer-events:none;border-radius:5px}
   #crd-root .capture-toolbar{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);
     z-index:20;display:flex;gap:4px;padding:5px;margin-bottom:5px;border-radius:12px;
     background:var(--solid);border:1px solid var(--line);box-shadow:0 3px 12px #0003;
     pointer-events:auto;white-space:nowrap;touch-action:manipulation}
   #crd-root .capture-toolbar button{border:0;background:var(--cell);color:var(--ink);
     width:32px;height:30px;border-radius:8px;font-size:15px;cursor:pointer}
   #crd-root .capture-toolbar button[data-capture-action="delete"]{color:var(--over)}
   #crd-root .layer{position:absolute;inset:0;z-index:3;pointer-events:none}
   #crd-root .sticker{position:absolute;display:grid;place-items:center;
     transform:translate(var(--tx,-50%),-50%);touch-action:none;user-select:none;
     pointer-events:auto;cursor:grab;line-height:1}
   #crd-root .sticker.text-sticker{display:block;width:max-content!important;height:auto!important;max-width:92%;white-space:pre-wrap;overflow-wrap:anywhere;text-align:left;padding:3px 5px;line-height:1.35;min-height:25px}
   #crd-root .sticker img{width:100%;height:100%;object-fit:contain;pointer-events:none}
   #crd-root .sticker.chosen{outline:1px dashed var(--accent);outline-offset:3px}
   #crd-root .sticker-toolbar{position:absolute;z-index:15;display:flex;gap:3px;
     padding:5px;background:var(--solid);border:1px solid var(--line);border-radius:12px;
     box-shadow:0 4px 14px #0003;pointer-events:auto;white-space:nowrap}
   #crd-root .sticker-toolbar button{border:0;background:var(--cell);color:var(--ink);
     min-width:30px;height:30px;border-radius:8px;font-size:15px;padding:0 5px}
   #crd-root .sticker-toolbar button[data-act="delete-sticker"]{color:var(--over)}
   #crd-root .picker{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;margin:8px 0}
   #crd-root .picker button{min-width:0;min-height:37px;background:var(--cell);
     border:0;border-radius:9px;font-size:19px}
   #crd-root .photo-grid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin:8px 0}
   #crd-root .photo-tile{position:relative;aspect-ratio:1;min-width:0;color:var(--soft);
     border:1px solid var(--line);border-radius:10px;background:var(--cell);
     overflow:hidden;display:grid;place-items:center;padding:2px}
   #crd-root .photo-tile img{width:100%;height:100%;object-fit:contain}
   #crd-root .photo-tile .x{position:absolute;right:0;top:0;border:0;
     background:#fff;color:#b35d7a;border-radius:0 0 0 6px;font-size:12px}

   #crd-root .theme-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
   #crd-root .theme-choice{display:flex;flex-direction:column;align-items:center;gap:4px;border:2px solid transparent;
     border-radius:14px;padding:8px 2px 6px;font-size:11px;font-weight:700;min-width:0;
     box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}
   #crd-root .theme-choice span{max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
   #crd-root .theme-choice svg{width:24px;height:24px;flex:none}
   #crd-root .pair{display:grid;grid-template-columns:1fr 1fr;gap:6px}
   #crd-root .pair label span{display:block;font-size:11px;color:var(--soft);margin:0 0 3px 2px}
   #crd-root .btn3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
   #crd-root .btn3 .btn{padding:8px 2px;white-space:nowrap}
   #crd-root .theme-choice.sel{border-color:var(--accent)}
   #crd-root .theme-fold>summary{display:flex;align-items:center;gap:10px;list-style:none;cursor:pointer;user-select:none}
   #crd-root .theme-fold>summary::-webkit-details-marker{display:none}
   #crd-root .theme-fold>summary::after{content:'⌄';margin-left:auto;font-size:18px;color:var(--soft);transition:transform .15s}
   #crd-root .theme-fold[open]>summary::after{transform:rotate(180deg)}
   #crd-root .tf-cur{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08);flex:none}
   #crd-root .tf-cur svg{width:24px;height:24px}
   #crd-root .tf-txt b{display:block;font-size:14px}
   #crd-root .tf-txt small{display:block;font-size:11px;color:var(--soft)}
   #crd-root .theme-choice{position:relative}
   #crd-root .theme-choice.locked{filter:grayscale(.85);opacity:.55}
   #crd-root .theme-choice .lk{position:absolute;top:3px;right:4px;font-size:10px;filter:none}
   /* ---- 스티커판 모양 ---- */

#crd-root .cz{position:relative}
/* A 쿠폰 도장카드 */
#crd-root .cA{display:flex;border:2px solid var(--accent);border-radius:14px;background:var(--paper);position:relative;overflow:hidden}
#crd-root .cA::before,#crd-root .cA::after{content:'';position:absolute;left:74px;width:16px;height:16px;border-radius:50%;background:var(--bg);border:2px solid var(--accent);z-index:2}
#crd-root .cA::before{top:-10px}#crd-root .cA::after{bottom:-10px}
#crd-root .cA .stub{width:82px;flex:none;background:var(--accent);color:var(--on);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-right:2px dashed color-mix(in srgb,var(--on) 60%,transparent);padding:8px 4px;text-align:center}
#crd-root .cA .stub small{font-size:9px;letter-spacing:1.5px;opacity:.85}
#crd-root .cA .stub b{font-size:22px;line-height:1}
#crd-root .cA .stub span{font-size:10px}
#crd-root .cA .g{flex:1;display:grid;grid-template-columns:repeat(5,1fr);gap:5px;padding:10px 10px 10px 14px}
#crd-root .cA .c{aspect-ratio:1;border-radius:50%;border:1.5px dashed color-mix(in srgb,var(--accent) 45%,var(--line));display:grid;place-items:center;font-size:10px;color:color-mix(in srgb,var(--soft) 60%,transparent);font-weight:700}
#crd-root .cA .c.f{border:2px solid var(--accent);background:color-mix(in srgb,var(--accent) 10%,var(--paper))}
#crd-root .cA .c.f svg{width:70%;height:70%}
#crd-root .cA .c.f:nth-child(odd) svg{transform:rotate(-12deg)}#crd-root .cA .c.f:nth-child(even) svg{transform:rotate(9deg)}
#crd-root .cA .c.n{border:2px solid var(--accent);color:var(--accent);font-size:16px;animation:crd-pulse 1.1s infinite}
#crd-root .cA .c.last{border-style:solid;font-size:15px;color:inherit}
/* B 길 따라가기 */
#crd-root .cB{border-radius:14px;background:var(--paper);border:1px solid var(--line);padding:10px 12px 8px}
#crd-root .cB .path{position:relative;display:grid;grid-template-columns:repeat(5,1fr);row-gap:14px;padding:4px 0}
#crd-root .cB svg.road{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#crd-root .cB .t{position:relative;z-index:1;justify-self:center;width:36px;height:36px;border-radius:11px;background:var(--cell);border:2px solid var(--line);display:grid;place-items:center;font-size:10px;color:var(--soft);font-weight:700}
#crd-root .cB .t.f{background:color-mix(in srgb,var(--accent) 18%,var(--paper));border-color:var(--accent)}
#crd-root .cB .t.f svg{width:70%;height:70%}
#crd-root .cB .t.n{border-color:var(--accent);border-style:dashed;color:var(--accent)}
#crd-root .cB .t.n .me{position:absolute;bottom:22px;left:50%;margin-left:-14px;width:28px;height:31px;animation:crd-bob 1s ease-in-out infinite}
#crd-root .cB .t.last{font-size:18px;background:transparent;border-style:dashed}
#crd-root .cB .r2{direction:rtl}
@keyframes crd-bob{50%{transform:translateY(-3px)}}
/* C 노트 + 마스킹테이프 */
#crd-root .cC{position:relative;margin-top:8px;border-radius:4px;padding:16px 12px 10px;background:var(--paper);
 background-image:repeating-linear-gradient(transparent 0 23px,color-mix(in srgb,var(--accent) 16%,transparent) 23px 24px);box-shadow:0 2px 8px rgba(0,0,0,.08)}
#crd-root .cC .tape{position:absolute;top:-9px;width:62px;height:20px;background:color-mix(in srgb,var(--accent) 35%,transparent);opacity:.85}
#crd-root .cC .tape.l{left:14px;transform:rotate(-6deg)}#crd-root .cC .tape.r{right:14px;transform:rotate(5deg);background:color-mix(in srgb,var(--leaf) 40%,transparent)}
#crd-root .cC .ttl{font:400 21px/1 "Nanum Pen Script",cursive;color:var(--accent);display:flex;justify-content:space-between;align-items:baseline;margin-bottom:6px}
#crd-root .cC .ttl small{font-size:16px;color:var(--soft)}
#crd-root .cC .g{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
#crd-root .cC .c{aspect-ratio:1;border:1.5px dashed var(--line);border-radius:8px;display:grid;place-items:center;background:color-mix(in srgb,var(--paper) 70%,transparent)}
#crd-root .cC .c.f{border:0;background:transparent}
#crd-root .cC .c.f svg{width:82%;height:82%;filter:drop-shadow(1px 1px 0 #fff) drop-shadow(-1px -1px 0 #fff) drop-shadow(0 2px 2px rgba(0,0,0,.18))}
#crd-root .cC .c.f:nth-child(3n) svg{transform:rotate(-10deg)}#crd-root .cC .c.f:nth-child(3n+1) svg{transform:rotate(8deg)}
#crd-root .cC .c.n{border-color:var(--accent);color:var(--accent);font-size:18px;animation:crd-pulse 1.1s infinite}
#crd-root .cC .c.last{font-size:18px}
#crd-root .cC .foot{font:400 15px/1.2 "Nanum Pen Script",cursive;color:var(--soft);margin-top:6px}
/* D 유리병 */
#crd-root .cD{display:flex;gap:12px;align-items:center;border-radius:14px;background:var(--paper);border:1px solid var(--line);padding:10px 12px}
#crd-root .cD .jar{position:relative;width:92px;height:108px;flex:none}
#crd-root .cD .jar .glass{position:absolute;left:6px;right:6px;top:16px;bottom:0;border:2.5px solid color-mix(in srgb,var(--ink) 35%,transparent);border-radius:16px 16px 22px 22px;background:color-mix(in srgb,var(--cell) 60%,transparent);overflow:hidden}
#crd-root .cD .jar .lid{position:absolute;left:14px;right:14px;top:4px;height:14px;border-radius:5px;background:var(--accent)}
#crd-root .cD .jar .in{position:absolute;left:0;right:0;bottom:0;display:flex;flex-wrap:wrap-reverse;justify-content:center;gap:0 1px;padding:3px}
#crd-root .cD .jar .in svg{width:22px;height:22px;margin:-2px}
#crd-root .cD .jar .in svg:nth-child(odd){transform:rotate(-20deg)}#crd-root .cD .jar .in svg:nth-child(3n){transform:rotate(25deg)}
#crd-root .cD .jar .shine{position:absolute;left:16px;top:26px;width:6px;height:46px;border-radius:4px;background:rgba(255,255,255,.55)}
#crd-root .cD .side{flex:1;min-width:0}
#crd-root .cD .side b{font-size:14px;display:block}
#crd-root .cD .side .cnt{font-size:24px;font-weight:800;color:var(--accent);line-height:1.2}
#crd-root .cD .side .cnt small{font-size:12px;color:var(--soft)}
#crd-root .cD .put{margin-top:6px;border:0;border-radius:20px;background:var(--accent);color:var(--on);font-size:12px;font-weight:700;padding:6px 12px;animation:crd-pulse 1.1s infinite}
#crd-root .cD .nx{font-size:10.5px;color:var(--soft);margin-top:5px;line-height:1.4}
/* E 우표 시트 */
#crd-root .cE{border-radius:6px;background:color-mix(in srgb,var(--accent) 12%,var(--paper));padding:10px;border:1px solid var(--line)}
#crd-root .cE .hd{display:flex;justify-content:space-between;font-size:11px;letter-spacing:1px;color:var(--accent);font-weight:800;margin-bottom:6px}
#crd-root .cE .g{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
#crd-root .cE .c{aspect-ratio:4/5;background:var(--paper);display:grid;place-items:center;position:relative;padding:5px;outline:4px dotted color-mix(in srgb,var(--accent) 12%,var(--paper));outline-offset:-2px}
#crd-root .cE .c i{position:absolute;inset:5px;border:1px solid var(--line);font-style:normal;font-size:9px;color:var(--soft);padding:2px 3px}
#crd-root .cE .c.f i{border-color:color-mix(in srgb,var(--accent) 50%,transparent);background:color-mix(in srgb,var(--accent) 9%,transparent)}
#crd-root .cE .c svg{width:62%;height:62%;position:relative}
#crd-root .cE .c.n i{border:1.5px dashed var(--accent)}
#crd-root .cE .c.n b{color:var(--accent);font-size:18px;position:relative;animation:crd-pulse 1.1s infinite}
#crd-root .cE .c.last b{font-size:18px;position:relative}
#crd-root .cE .pm{position:absolute;right:-2px;top:2px;width:34px;height:34px;border:1.5px solid color-mix(in srgb,var(--accent) 60%,transparent);border-radius:50%;font-size:7px;color:var(--accent);display:grid;place-items:center;transform:rotate(-15deg);font-weight:800;line-height:1.1;text-align:center}
/* F 별 이어가기 (한 줄) */
#crd-root .cF{border-radius:14px;background:var(--paper);border:1px solid var(--line);padding:10px 12px}
#crd-root .cF .hd{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}
#crd-root .cF .hd b{font-size:13px}#crd-root .cF .hd span{font-size:11px;color:var(--soft)}
#crd-root .cF .line{position:relative;display:grid;grid-template-columns:repeat(11,1fr);align-items:center}
#crd-root .cF .bar{position:absolute;left:4%;right:4%;top:50%;height:4px;margin-top:-2px;border-radius:4px;background:var(--line)}
#crd-root .cF .bar i{display:block;height:100%;width:var(--p);border-radius:4px;background:var(--accent)}
#crd-root .cF .d{position:relative;justify-self:center;width:24px;height:24px;border-radius:50%;background:var(--paper);border:2px solid var(--line);display:grid;place-items:center}
#crd-root .cF .d.f{border-color:var(--accent);background:var(--accent)}
#crd-root .cF .d.f svg{width:72%;height:72%;filter:brightness(0) invert(1)}
#crd-root .cF .d.n{border-color:var(--accent);width:28px;height:28px;animation:crd-pulse 1.1s infinite;color:var(--accent);font-size:13px;font-weight:800}
#crd-root .cF .d.last{border:0;background:transparent;font-size:20px;width:30px;height:30px}
#crd-root .cF .nums{display:grid;grid-template-columns:repeat(11,1fr);font-size:9px;color:var(--soft);text-align:center;margin-top:3px}
#crd-root .cF .msg{font-size:11px;color:var(--soft);margin-top:8px}

#crd-root .pb{margin:0 0 10px}
#crd-root .pb button.c,#crd-root .pb button.t,#crd-root .pb button.d,#crd-root .pb .c.n{font:inherit;cursor:pointer;-webkit-appearance:none;appearance:none}
#crd-root .pb button.c,#crd-root .pb button.t,#crd-root .pb button.d{padding:0;background:var(--paper)}
#crd-root .pb .w{opacity:.75;font-size:13px}
#crd-root .pb .new svg{animation:crd-stamp .55s cubic-bezier(.3,1.7,.5,1)}
#crd-root .pb .praise-msg{margin:7px 2px 0}
#crd-root .cB .praise-head{margin-bottom:6px}
#crd-root .cE .c.n b{pointer-events:none}
#crd-root .cE button.c{border:0}
#crd-root .cD .nx b{display:inline;font-size:inherit;color:var(--accent)}
#crd-root .cD .jar .in svg.new{animation:crd-drop .6s cubic-bezier(.3,1.4,.5,1)}
@keyframes crd-drop{from{transform:translateY(-70px) rotate(-40deg);opacity:0}to{opacity:1}}
#crd-root .cF .d.w{font-size:11px}

   #crd-root .praise-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}
   #crd-root .praise-head b{font-size:14px}
   #crd-root .praise-grid{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:3px}
   #crd-root .pcell{aspect-ratio:1;border:1.2px dashed var(--line);border-radius:50%;background:var(--cell);max-width:34px;width:100%;justify-self:center;
     display:grid;place-items:center;padding:0;color:var(--soft);font-size:16px}
   #crd-root .pcell svg{width:72%;height:72%}
   #crd-root .pcell.full{border-style:solid;border-color:transparent;background:color-mix(in srgb,var(--accent) 14%,var(--paper))}
   #crd-root .pcell.next{border-color:var(--accent);color:var(--accent);animation:crd-pulse 1.1s ease-in-out infinite}
   #crd-root .pcell.wait{border-style:solid;font-size:14px;opacity:.7}
   #crd-root .pcell.new svg{animation:crd-stamp .55s cubic-bezier(.3,1.7,.5,1)}
   @keyframes crd-pulse{50%{transform:scale(1.08);box-shadow:0 0 0 4px color-mix(in srgb,var(--accent) 22%,transparent)}}
   @keyframes crd-stamp{from{transform:scale(2.2) rotate(-25deg);opacity:0}to{transform:none;opacity:1}}
   #crd-root .praise-msg{font-size:11px;color:var(--soft);margin-top:7px;line-height:1.5}
   #crd-root .pcell.next,#crd-root .pcell.wait{font-size:11px}
   #crd-root .praise-head{margin-bottom:6px!important}
   #crd-root .praise-head b{font-size:13px!important}
   #crd-root .praise-msg b{color:var(--accent)}
   #crd-root .gift{display:flex;align-items:center;gap:6px;width:100%;margin-top:8px;border:0;border-radius:12px;
     background:color-mix(in srgb,var(--accent) 15%,var(--paper));color:var(--ink);padding:8px 10px;font-size:12px;text-align:left}
   #crd-root .gift svg{width:20px;height:20px;flex:none}
   #crd-root .cheer{position:absolute;inset:0;z-index:7;display:flex;align-items:center;justify-content:center;
     background:rgba(0,0,0,.3);pointer-events:auto;padding:24px}
   #crd-root .cheer>div{background:var(--solid);color:var(--ink);border-radius:22px;padding:20px 18px 16px;text-align:center;
     width:min(290px,100%);box-shadow:0 14px 40px rgba(0,0,0,.3);animation:crd-pop .5s cubic-bezier(.3,1.6,.5,1)}
   #crd-root .cheer .big-ic{font-size:40px;line-height:1.1}
   #crd-root .cheer b{display:block;font-size:17px;margin:6px 0 4px}
   #crd-root .cheer p{margin:0 0 14px;font-size:13px;color:var(--soft);line-height:1.5}
   #crd-root .cheer .row-ic{display:flex;justify-content:center;gap:2px;margin:6px 0 10px}
   #crd-root .cheer .row-ic svg{width:22px;height:22px}
   #crd-root .toast{position:absolute;left:50%;bottom:64px;transform:translateX(-50%);z-index:7;background:var(--ink);color:var(--bg);
     padding:8px 14px;border-radius:20px;font-size:12px;white-space:nowrap;animation:crd-pop .35s ease-out;pointer-events:none}
   #crd-root .hd-extra{display:none}
   /* ===== 미니홈피 ===== */
   #crd-root[data-theme="minihompy"]{letter-spacing:0}
   #crd-root[data-theme="minihompy"] .panel{padding:12px 12px 0;border-radius:16px;
     background-color:#ffc8de;background-image:linear-gradient(rgba(255,255,255,.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.5) 1px,transparent 1px);background-size:18px 18px}
   #crd-root[data-theme="minihompy"] .head{z-index:3;background:#ededed;border:2px solid #8f8f8f;border-bottom:0;border-radius:16px 16px 0 0;padding:9px 10px 9px 16px}
   #crd-root[data-theme="minihompy"] .brand{display:none}
   #crd-root[data-theme="minihompy"] .hd-extra{display:block;font-size:12px;color:#444;letter-spacing:.5px}
   #crd-root[data-theme="minihompy"] .hd-extra em{font-style:normal;color:#ff4f97}
   #crd-root[data-theme="minihompy"] .hd-extra i{font-style:normal;color:#999;margin:0 7px}
   #crd-root[data-theme="minihompy"] .head .iconbtn{border-radius:6px;border:1.5px solid #8f8f8f;background:#fff;width:28px;height:28px}
   #crd-root[data-theme="minihompy"] .head::after{content:'';position:absolute;left:0;right:0;bottom:-11px;height:20px;pointer-events:none;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='20'%3E%3Cg fill='%23f4f4f4' stroke='%23888' stroke-width='1.5'%3E%3Crect x='46' y='1' width='9' height='18' rx='4.5'/%3E%3Crect x='70' y='1' width='9' height='18' rx='4.5'/%3E%3Crect x='221' y='1' width='9' height='18' rx='4.5'/%3E%3Crect x='245' y='1' width='9' height='18' rx='4.5'/%3E%3C/g%3E%3C/svg%3E") center/300px 20px no-repeat}
   #crd-root[data-theme="minihompy"] .content{background:#ededed;border-left:2px solid #8f8f8f;border-right:2px solid #8f8f8f;
     outline:1.5px dashed #c2c2c2;outline-offset:-7px;padding:16px 14px 14px}
   #crd-root[data-theme="minihompy"] .card,#crd-root[data-theme="minihompy"] .quick,#crd-root[data-theme="minihompy"] .diary-fold{border:2px solid #6e6e6e;border-radius:16px}
   #crd-root[data-theme="minihompy"] .title,#crd-root[data-theme="minihompy"] .praise-head b,#crd-root[data-theme="minihompy"] .cal-head b{
     display:inline-block;background:#ffb6d0;border:1.5px solid #555;padding:2px 10px;font-size:12px!important;color:#333;font-weight:400}
   #crd-root[data-theme="minihompy"] .big{color:#333}
   #crd-root[data-theme="minihompy"] .btn,#crd-root[data-theme="minihompy"] input,#crd-root[data-theme="minihompy"] select{border-radius:6px;border-color:#9a9a9a}
   #crd-root[data-theme="minihompy"] .cal button,#crd-root[data-theme="minihompy"] .mini>div{border-radius:6px}
   #crd-root[data-theme="minihompy"] .bottom{background:transparent;border:0;padding:0 14px 10px;gap:5px;position:relative}
   #crd-root[data-theme="minihompy"] .bottom::before{content:'';position:absolute;left:0;right:0;top:0;height:10px;background:#ededed;
     border:2px solid #8f8f8f;border-top:0;border-radius:0 0 16px 16px;pointer-events:none}
   #crd-root[data-theme="minihompy"] .bottom button{position:relative;margin-top:10px;background:#ff8cc0;color:#fff;border:1.8px solid #666;
     border-radius:0 0 10px 10px;border-top:0;padding:6px 0 5px;font-size:12px;flex-direction:row;justify-content:center}
   #crd-root[data-theme="minihompy"] .bottom button svg{display:none}
   #crd-root[data-theme="minihompy"] .bottom button.active{background:#fff;color:#ff4f97;font-weight:400}
   #crd-root[data-theme="minihompy"] .fab{border-radius:8px;border:1.8px solid #666;font-family:"Galmuri11",sans-serif}

   /* ===== 클릭휠 플레이어 ===== */
   #crd-root[data-theme="ipod"] .panel{padding:14px 16px 0;border-radius:34px;background:linear-gradient(180deg,#ffffff 0%,#f2f2f4 55%,#e4e4e9 100%);
     box-shadow:inset 0 0 0 1px #fff,0 0 0 1px #cfcfd5,0 18px 44px rgba(0,0,0,.22)}
   #crd-root[data-theme="ipod"] .head{background:linear-gradient(#fdfdfd,#cfd3d9);border:3px solid #26262a;border-bottom:1px solid #8f969f;
     border-radius:9px 9px 0 0;padding:4px 6px 4px 10px;justify-content:center}
   #crd-root[data-theme="ipod"] .brand{font-size:13px;flex:1;justify-content:center;margin-left:28px}
   #crd-root[data-theme="ipod"] .brand svg{width:16px;height:16px}
   #crd-root[data-theme="ipod"] .hd-extra{display:block;order:3;margin-left:6px}
   #crd-root[data-theme="ipod"] .batt,#crd-root[data-theme="flip"] .batt{display:inline-block;width:20px;height:10px;border:1.5px solid currentColor;border-radius:2px;position:relative;
     background:linear-gradient(90deg,#5fd35f 70%,transparent 70%) 1px 1px/calc(100% - 2px) calc(100% - 2px) no-repeat;vertical-align:middle}
   #crd-root[data-theme="ipod"] .batt::after,#crd-root[data-theme="flip"] .batt::after{content:'';position:absolute;right:-4px;top:2px;width:2px;height:3px;background:currentColor}
   #crd-root[data-theme="ipod"] .head .iconbtn{order:4;width:22px;height:22px;border:0;background:transparent;color:#555}
   #crd-root[data-theme="ipod"] .content{background:#f7fafd;border:3px solid #26262a;border-top:0;border-radius:0 0 9px 9px;padding:8px}
   #crd-root[data-theme="ipod"] .card,#crd-root[data-theme="ipod"] .quick,#crd-root[data-theme="ipod"] .diary-fold{border-radius:6px;border-color:#d5dde7}
   #crd-root[data-theme="ipod"] .primary,#crd-root[data-theme="ipod"] .iconbtn.fill{background:linear-gradient(#6db3f5,#2f7fd8);border-color:#2a72c4}
   #crd-root[data-theme="ipod"] .bottom{display:block;position:relative;height:156px;background:transparent;border:0;padding:0}
   #crd-root[data-theme="ipod"] .bottom::before{content:'';position:absolute;left:50%;top:12px;width:136px;height:136px;margin-left:-68px;border-radius:50%;
     background:radial-gradient(circle at 50% 40%,#ffffff,#ececf0 70%);box-shadow:0 0 0 1px #d2d2d8,inset 0 2px 2px #fff,inset 0 -3px 6px rgba(0,0,0,.07)}
   #crd-root[data-theme="ipod"] .bottom::after{content:'';position:absolute;left:50%;top:56px;width:48px;height:48px;margin-left:-24px;border-radius:50%;
     background:linear-gradient(#f6f6f8,#e2e2e7);box-shadow:0 0 0 1px #cfcfd6,inset 0 1px 1px #fff;pointer-events:none}
   #crd-root[data-theme="ipod"] .bottom button{position:absolute;z-index:1;width:46px;height:30px;padding:0;color:#a3a3aa;font-size:11px;font-weight:700;letter-spacing:.5px}
   #crd-root[data-theme="ipod"] .bottom button svg{display:none}
   #crd-root[data-theme="ipod"] .bottom button:nth-child(1){left:calc(50% - 66px);top:65px}
   #crd-root[data-theme="ipod"] .bottom button:nth-child(2){left:calc(50% + 20px);top:65px}
   #crd-root[data-theme="ipod"] .bottom button:nth-child(3){left:calc(50% - 23px);top:18px}
   #crd-root[data-theme="ipod"] .bottom button.active{color:#2f7fd8}

   /* ===== 핑크 폴더폰 ===== */
   #crd-root[data-theme="flip"]{letter-spacing:0}
   #crd-root[data-theme="flip"] .panel{padding:22px 14px 0;border-radius:30px 30px 38px 38px;
     background:linear-gradient(160deg,#ffe6f0 0%,#f6bcd4 40%,#ffdcea 62%,#eeaac9 100%);box-shadow:inset 0 0 0 2px rgba(255,255,255,.7),inset 0 -6px 12px rgba(201,102,143,.25),0 16px 40px rgba(150,60,100,.3)}
   #crd-root[data-theme="flip"] .panel::before{content:'';position:absolute;left:50%;top:8px;width:46px;height:6px;margin-left:-23px;border-radius:4px;
     background:repeating-linear-gradient(90deg,#b56a8c 0 3px,transparent 3px 5px);opacity:.7}
   #crd-root[data-theme="flip"] .head{background:linear-gradient(#d9ecff,#cfe5fb);border:5px solid #3b2a35;border-bottom:0;border-radius:12px 12px 0 0;padding:4px 6px 3px 10px;color:#1f2f55}
   #crd-root[data-theme="flip"] .brand{display:none}
   #crd-root[data-theme="flip"] .hd-extra{display:flex;align-items:center;gap:10px;flex:1;font-size:11px;justify-content:space-between;padding-right:8px}
   #crd-root[data-theme="flip"] .head .iconbtn{width:22px;height:22px;border:0;background:transparent;color:#1f2f55}
   #crd-root[data-theme="flip"] .content{background:linear-gradient(#e6f2ff,#d2e6fc);border:5px solid #3b2a35;border-top:0;border-radius:0 0 12px 12px;padding:6px 8px 10px}
   #crd-root[data-theme="flip"] .card,#crd-root[data-theme="flip"] .quick,#crd-root[data-theme="flip"] .diary-fold{border-radius:6px;border:1px solid #8fb2dc}
   #crd-root[data-theme="flip"] .bottom{background:transparent;border:0;padding:12px 6px 14px;gap:8px}
   #crd-root[data-theme="flip"] .bottom button{flex-direction:row;justify-content:center;gap:4px;padding:9px 0;border-radius:16px;color:#8a3f63;font-size:12px;
     background:linear-gradient(#ffffff,#f1d3e0);border:1px solid #d58eae;box-shadow:0 3px 0 #c9799c}
   #crd-root[data-theme="flip"] .bottom button svg{width:15px;height:15px}
   #crd-root[data-theme="flip"] .bottom button.active{background:linear-gradient(#ff9cc8,#ff5fa2);color:#fff;border-color:#e0488b;box-shadow:0 3px 0 #c13b78}

   /* ===== 레트로 게임기 ===== */
   #crd-root[data-theme="gamer"]{letter-spacing:0}
   #crd-root[data-theme="gamer"] .panel{padding:14px 16px 0;border-radius:14px 14px 58px 14px;background:#cfccc4;
     box-shadow:inset 0 0 0 2px #dedbd3,inset -4px -4px 0 rgba(0,0,0,.07),0 16px 40px rgba(0,0,0,.3)}
   #crd-root[data-theme="gamer"] .head{background:#5d5a6b;border-radius:10px 10px 0 0;padding:7px 8px 3px 14px;color:#c9c5da}
   #crd-root[data-theme="gamer"] .brand{font-size:10px;letter-spacing:1px;color:#c9c5da;font-weight:400}
   #crd-root[data-theme="gamer"] .brand svg{display:none}
   #crd-root[data-theme="gamer"] .brand span:last-child::before{content:'DOT MATRIX · '}
   #crd-root[data-theme="gamer"] .hd-extra{display:flex;align-items:center;order:-1;margin-right:7px}
   #crd-root[data-theme="gamer"] .hd-extra span:last-child{display:none}
   #crd-root[data-theme="gamer"] .led{width:7px;height:7px;border-radius:50%;background:#ff3d3d;box-shadow:0 0 6px #ff3d3d}
   #crd-root[data-theme="gamer"] .head .iconbtn{width:22px;height:22px;border:0;background:transparent;color:#c9c5da}
   #crd-root[data-theme="gamer"] .content{background:#9bbc0f;border:0;border-radius:0 0 32px 10px;padding:16px 26px 20px;
     box-shadow:inset 0 0 0 12px #5d5a6b,inset 0 0 0 14px #48465a}
   #crd-root[data-theme="gamer"] .card,#crd-root[data-theme="gamer"] .quick,#crd-root[data-theme="gamer"] .diary-fold{background:#9bbc0f;border:2px solid #306230;border-radius:0}
   #crd-root[data-theme="gamer"] .btn,#crd-root[data-theme="gamer"] input,#crd-root[data-theme="gamer"] select{border-radius:0;border:2px solid #306230;background:#8bac0f}
   #crd-root[data-theme="gamer"] .cal button,#crd-root[data-theme="gamer"] .mini>div,#crd-root[data-theme="gamer"] .pcell,#crd-root[data-theme="gamer"] .theme-choice,#crd-root[data-theme="gamer"] .pet-choice{border-radius:0}
   #crd-root[data-theme="gamer"] .bottom{display:block;position:relative;height:124px;background:transparent;border:0;padding:0}
   #crd-root[data-theme="gamer"] .bottom::before{content:'';position:absolute;left:24px;top:26px;width:66px;height:66px;pointer-events:none;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 66 66'%3E%3Cpath d='M23 2h20v21h21v20H43v21H23V43H2V23h21z' fill='%232b2b2e'/%3E%3Ccircle cx='33' cy='33' r='5' fill='%23222'/%3E%3C/svg%3E") center/contain no-repeat}
   #crd-root[data-theme="gamer"] .bottom::after{content:'';position:absolute;left:50%;bottom:10px;width:84px;height:14px;margin-left:-42px;pointer-events:none;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 84 14'%3E%3Crect x='4' y='4' width='28' height='7' rx='3.5' fill='%2399969e' transform='rotate(-20 18 7)'/%3E%3Crect x='50' y='4' width='28' height='7' rx='3.5' fill='%2399969e' transform='rotate(-20 64 7)'/%3E%3C/svg%3E") center/contain no-repeat}
   #crd-root[data-theme="gamer"] .bottom button{position:absolute;z-index:1;padding:0;color:#fff;font-size:10px}
   #crd-root[data-theme="gamer"] .bottom button svg{display:none}
   #crd-root[data-theme="gamer"] .bottom button:nth-child(1){left:24px;top:26px;width:66px;height:66px;color:#cfccc4}
   #crd-root[data-theme="gamer"] .bottom button:nth-child(2),#crd-root[data-theme="gamer"] .bottom button:nth-child(3){width:44px;height:44px;border-radius:50%;background:#a8336a;box-shadow:inset 0 -3px 0 rgba(0,0,0,.25),0 2px 0 #7a2550}
   #crd-root[data-theme="gamer"] .bottom button:nth-child(2){right:76px;top:44px}
   #crd-root[data-theme="gamer"] .bottom button:nth-child(3){right:22px;top:24px}
   #crd-root[data-theme="gamer"] .bottom button.active{color:#ffe36b}
   #crd-root[data-theme="gamer"] .bottom button:nth-child(1).active{color:#ffe36b}

   /* ===== 블랙 리본 ===== */
   #crd-root[data-theme="ribbon"] .panel{border:3px solid #111;border-radius:4px;box-shadow:9px 9px 0 #111;overflow:hidden}
   #crd-root[data-theme="ribbon"] .head{background:#fff;border-bottom:0;padding:16px 10px 4px 16px;min-height:56px}
   #crd-root[data-theme="ribbon"] .brand{display:none}
   #crd-root[data-theme="ribbon"] .hd-extra{display:flex;justify-content:space-between;flex:1;font:700 11px/1 "Jost",sans-serif;letter-spacing:4px;padding-right:10px}
   #crd-root[data-theme="ribbon"] .head::after{content:'';position:absolute;left:50%;top:-4px;width:84px;height:56px;margin-left:-42px;pointer-events:none;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 84 56'%3E%3Cpath d='M42 20C33 6 13 0 8 10c-4 9 6 18 20 15L20 52l9-3 4 7 6-27 3 0 6 27 4-7 9 3-8-27c14 3 24-6 20-15C71 0 51 6 42 20z' fill='%23111' stroke='%23fff' stroke-width='2.5'/%3E%3Cellipse cx='42' cy='21' rx='7' ry='6' fill='%23111' stroke='%23fff' stroke-width='2'/%3E%3C/svg%3E") center/contain no-repeat;z-index:4}
   #crd-root[data-theme="ribbon"] .head .iconbtn{border:2px solid #111;background:#fff;color:#111;width:28px;height:28px}
   #crd-root[data-theme="ribbon"] .content{background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='150' height='170'%3E%3Cg fill='%23111'%3E%3Cpath d='M20 30l2.2 6.8L29 39l-6.8 2.2L20 48l-2.2-6.8L11 39l6.8-2.2z'/%3E%3Cpath d='M118 96l1.4 4.4 4.4 1.4-4.4 1.4-1.4 4.4-1.4-4.4-4.4-1.4 4.4-1.4z'/%3E%3Cpath d='M62 140l1 3 3 1-3 1-1 3-1-3-3-1 3-1z'/%3E%3C/g%3E%3C/svg%3E") 0 0/150px 170px}
   #crd-root[data-theme="ribbon"] .content::before{content:'my little diary';display:block;text-align:center;font:32px/1.1 "Great Vibes",cursive;margin:0 0 8px}
   #crd-root[data-theme="ribbon"] .card,#crd-root[data-theme="ribbon"] .quick,#crd-root[data-theme="ribbon"] .diary-fold{border:2px solid #111;border-radius:0;box-shadow:4px 4px 0 #111}
   #crd-root[data-theme="ribbon"] .title,#crd-root[data-theme="ribbon"] .praise-head b,#crd-root[data-theme="ribbon"] .cal-head b{display:inline-block;background:#111;color:#fff;padding:3px 10px;font:600 12px "Jost",sans-serif;letter-spacing:1.5px}
   #crd-root[data-theme="ribbon"] .btn,#crd-root[data-theme="ribbon"] input,#crd-root[data-theme="ribbon"] select{border-radius:0;border:1.5px solid #111}
   #crd-root[data-theme="ribbon"] .cal button,#crd-root[data-theme="ribbon"] .mini>div{border-radius:0}
   #crd-root[data-theme="ribbon"] .bottom{background:#fff;border-top:3px solid #111}
   #crd-root[data-theme="ribbon"] .bottom button{color:#111;font:600 11px "Jost",sans-serif;letter-spacing:1px}
   #crd-root[data-theme="ribbon"] .bottom button.active{background:#111;color:#fff;border-radius:0}
   #crd-root[data-theme="ribbon"] .fab{border:2px solid #111;box-shadow:3px 3px 0 #111}

   /* ===== 플레이리스트 ===== */
   #crd-root[data-theme="playlist"] .panel{background:linear-gradient(170deg,#3e2154 0%,#27162f 50%,#120b18 100%)}
   #crd-root[data-theme="playlist"] .panel::before{content:'';position:absolute;left:-20%;right:-20%;top:-25%;height:60%;z-index:0;pointer-events:none;
     background:radial-gradient(closest-side,rgba(255,126,182,.35),transparent),radial-gradient(closest-side at 70% 60%,rgba(255,196,120,.22),transparent);filter:blur(10px)}
   #crd-root[data-theme="playlist"] .head{background:transparent;border-bottom:1px solid rgba(255,255,255,.08)}
   #crd-root[data-theme="playlist"] .brand svg{width:26px;height:26px;animation:crd-spin 4s linear infinite}
   @keyframes crd-spin{to{transform:rotate(360deg)}}
   #crd-root[data-theme="playlist"] .brand{flex-direction:row}
   #crd-root[data-theme="playlist"] .hd-extra{display:block;font:600 9px "Jost",sans-serif;letter-spacing:2px;color:#ff7eb6;margin-left:auto;margin-right:8px}
   #crd-root[data-theme="playlist"] .card,#crd-root[data-theme="playlist"] .quick,#crd-root[data-theme="playlist"] .diary-fold{border:0;border-radius:16px}
   #crd-root[data-theme="playlist"] .bar{height:4px;overflow:visible}
   #crd-root[data-theme="playlist"] .bar span{position:relative}
   #crd-root[data-theme="playlist"] .bar span::after{content:'';position:absolute;right:-5px;top:-4px;width:12px;height:12px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.4)}
   #crd-root[data-theme="playlist"] .mlist{counter-reset:trk}
   #crd-root[data-theme="playlist"] .mrow::before{counter-increment:trk;content:counter(trk,decimal-leading-zero);font:600 11px "Jost",sans-serif;color:#b9a6c9;width:18px}
   #crd-root[data-theme="playlist"] .bottom{background:rgba(10,6,14,.55);border-top:0;padding:10px 20px 12px;justify-content:space-between;align-items:center;position:relative}
   #crd-root[data-theme="playlist"] .bottom::before{content:'';position:absolute;left:20px;right:20px;top:0;height:3px;border-radius:3px;
     background:linear-gradient(90deg,#ff7eb6 42%,rgba(255,255,255,.18) 42%)}
   #crd-root[data-theme="playlist"] .bottom button{flex:none;width:58px;color:#d9cbe6;font:600 10px "Jost",sans-serif}
   #crd-root[data-theme="playlist"] .bottom button.active{color:#fff}
   #crd-root[data-theme="playlist"] .bottom button.active svg{width:24px;height:24px;padding:13px;box-sizing:content-box;border-radius:50%;background:#fff;color:#2a1736;margin-top:-14px;box-shadow:0 6px 18px rgba(255,126,182,.45)}
   #crd-root[data-theme="playlist"] .theme-choice{box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}


   /* ===== 장마 다이어리 ===== */
   #crd-root[data-theme="rain"]{letter-spacing:0}
   #crd-root[data-theme="rain"] .panel{padding-top:16px;border-radius:8px;box-shadow:0 0 0 1px #d6dff0,0 16px 40px rgba(80,100,150,.22);
     background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='130' height='170'%3E%3Cg stroke='%23c4d6f3' stroke-width='1.3' stroke-linecap='round'%3E%3Cpath d='M12 12l-6 20M64 44l-6 20M110 6l-6 20M34 96l-6 20M90 114l-6 20M120 146l-6 20M8 150l-4 14'/%3E%3C/g%3E%3Cg fill='%23d3e3f9'%3E%3Cpath d='M44 18c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z'/%3E%3Cpath d='M100 72c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z'/%3E%3Cpath d='M20 122c4 6 7 9 7 13a7 7 0 0 1-14 0c0-4 3-7 7-13z'/%3E%3C/g%3E%3Cg fill='%238aa0c8'%3E%3Ccircle cx='41.5' cy='31' r='.9'/%3E%3Ccircle cx='46.5' cy='31' r='.9'/%3E%3Ccircle cx='97.5' cy='85' r='.9'/%3E%3Ccircle cx='102.5' cy='85' r='.9'/%3E%3Ccircle cx='17.5' cy='135' r='.9'/%3E%3Ccircle cx='22.5' cy='135' r='.9'/%3E%3C/g%3E%3C/svg%3E") 0 0/130px 170px}
   #crd-root[data-theme="rain"] .panel::before{content:'';position:absolute;left:10px;right:10px;top:-2px;height:24px;z-index:5;pointer-events:none;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='24'%3E%3Ccircle cx='10' cy='19' r='2.3' fill='%23d7dce6'/%3E%3Crect x='7' y='1' width='6' height='19' rx='3' fill='none' stroke='%23a3abbd' stroke-width='2'/%3E%3C/svg%3E") repeat-x 0 0/20px 24px}
   #crd-root[data-theme="rain"] .head{background:transparent;border-bottom:3px double #a9c1ea;padding-top:14px}
   #crd-root[data-theme="rain"] .brand{color:#8a8fa6;font-size:13px;letter-spacing:1px}
   #crd-root[data-theme="rain"] .brand svg{display:none}
   #crd-root[data-theme="rain"] .hd-extra{display:flex;gap:3px;order:-1;margin-right:8px}
   #crd-root[data-theme="rain"] .hd-extra span{width:18px;height:18px;display:grid;place-items:center;border:1.5px solid #7fa6e0;color:#7fa6e0;font-size:11px;border-radius:3px}
   #crd-root[data-theme="rain"] .hd-extra span.on{background:#7fa6e0;color:#fff}
   #crd-root[data-theme="rain"] .head .iconbtn{border:1.5px solid #a9c1ea;background:#fff;border-radius:4px;width:26px;height:26px;color:#7fa6e0}
   #crd-root[data-theme="rain"] .card,#crd-root[data-theme="rain"] .quick,#crd-root[data-theme="rain"] .diary-fold{border:1.5px solid #b9cdf0;border-radius:4px}
   #crd-root[data-theme="rain"] .title,#crd-root[data-theme="rain"] .praise-head b,#crd-root[data-theme="rain"] .cal-head b{color:#8a7fa6}
   #crd-root[data-theme="rain"] .cal button{border-radius:4px;color:#8a6f7f}
   #crd-root[data-theme="rain"] .bottom{background:rgba(255,255,255,.92);border-top:3px double #a9c1ea;position:relative}
   #crd-root[data-theme="rain"] .bottom button{color:#9aa0b8}
   #crd-root[data-theme="rain"] .bottom button.active{color:#5b7fd0}
   #crd-root[data-theme="rain"] .bottom button.active span{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='4'%3E%3Cpath d='M0 2q3-3 6 0t6 0' stroke='%237fa6e0' fill='none'/%3E%3C/svg%3E") repeat-x 0 100%/12px 4px;padding-bottom:3px}

   /* ===== 아이스 하트폰 ===== */
   #crd-root[data-theme="icephone"] .panel{padding:16px 16px 0;border-radius:46px 46px 52px 52px;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='110'%3E%3Cg fill='%23dbe6ff' stroke='%23a9bff0' stroke-width='.8'%3E%3Cpath d='M14 18l-5-4.6a3 3 0 0 1 5-3.4 3 3 0 0 1 5 3.4z'/%3E%3Cpath d='M74 70l-4-3.7a2.4 2.4 0 0 1 4-2.7 2.4 2.4 0 0 1 4 2.7z'/%3E%3C/g%3E%3Cg fill='%23eef3ff' stroke='%23b8cbf3' stroke-width='.7'%3E%3Ccircle cx='60' cy='16' r='3'/%3E%3Ccircle cx='22' cy='84' r='2.4'/%3E%3Ccircle cx='86' cy='100' r='2'/%3E%3C/g%3E%3C/svg%3E") 0 0/96px 110px,linear-gradient(180deg,#f6f9ff,#dfe8fb);
     box-shadow:inset 0 0 0 3px #9fb6e6,inset 0 0 0 7px #f3f7ff,inset 0 0 0 8.5px #c4d3f2,0 18px 44px rgba(90,120,200,.3)}
   #crd-root[data-theme="icephone"] .head{margin:0 22px;background:linear-gradient(#b4c6f2,#93ace6);border-radius:24px 24px 14px 14px;padding:6px 6px 6px 14px;min-height:38px;justify-content:flex-end}
   #crd-root[data-theme="icephone"] .brand{display:none}
   #crd-root[data-theme="icephone"] .head::after{content:'';position:absolute;left:50%;top:50%;width:60px;height:12px;margin:-6px 0 0 -30px;border-radius:8px;
     background:#e6eeff radial-gradient(circle,#93ace6 1.2px,transparent 1.6px) 0 0/10px 12px;box-shadow:inset 0 0 0 1.5px #7f9bdc}
   #crd-root[data-theme="icephone"] .hd-extra{display:block;position:absolute;left:18px;top:50%;margin-top:-7px}
   #crd-root[data-theme="icephone"] .cam{display:block;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#c9d6ff,#3b4f8f 60%);box-shadow:0 0 0 2px #e6eeff}
   #crd-root[data-theme="icephone"] .head .iconbtn{width:24px;height:24px;border:0;background:#e6eeff;color:#5f83e0}
   #crd-root[data-theme="icephone"] .content{margin-top:10px;border:7px solid #e8efff;border-radius:16px;box-shadow:0 0 0 2px #9fb6e6,inset 0 0 0 2px #c4d3f2;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cg stroke='%23ffffff' stroke-width='1.2' opacity='.8'%3E%3Cpath d='M16 10v12M10 16h12M12 12l8 8M20 12l-8 8'/%3E%3Cpath d='M60 48v8M56 52h8'/%3E%3C/g%3E%3C/svg%3E") 0 0/80px 80px,linear-gradient(#b9cdf5,#e6eeff 60%)}
   #crd-root[data-theme="icephone"] .card,#crd-root[data-theme="icephone"] .quick,#crd-root[data-theme="icephone"] .diary-fold{border-color:#c9d8f5;border-radius:12px}
   #crd-root[data-theme="icephone"] .bottom{background:transparent;border:0;align-items:center;justify-content:center;gap:12px;padding:12px 8px 18px}
   #crd-root[data-theme="icephone"] .bottom button{flex:none;width:80px;height:44px;flex-direction:row;justify-content:center;gap:4px;border-radius:24px 24px 24px 24px;
     background:linear-gradient(#ffffff,#e3ebfb);border:1.5px solid #9fb6e6;color:#6f8ee6;font-size:12px}
   #crd-root[data-theme="icephone"] .bottom button:nth-child(1){transform:rotate(-8deg)}
   #crd-root[data-theme="icephone"] .bottom button:nth-child(3){transform:rotate(8deg)}
   #crd-root[data-theme="icephone"] .bottom button svg{width:15px;height:15px}
   #crd-root[data-theme="icephone"] .bottom button:nth-child(2){width:74px;height:66px;border:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 74 66'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23a6c1ff'/%3E%3Cstop offset='1' stop-color='%234f74d6'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M37 62L8 35A15 15 0 0 1 37 14a15 15 0 0 1 29 21z' fill='url(%23g)' stroke='%23e8efff' stroke-width='4'/%3E%3Cellipse cx='25' cy='24' rx='8' ry='5' fill='%23fff' opacity='.6' transform='rotate(-30 25 24)'/%3E%3C/svg%3E") center/contain no-repeat;
     color:#fff;flex-direction:column;gap:0;padding-top:6px;font-size:10px}
   #crd-root[data-theme="icephone"] .bottom button.active:not(:nth-child(2)){background:linear-gradient(#8fb0f5,#5f83e0);color:#fff;border-color:#5f83e0}
   #crd-root[data-theme="icephone"] .bottom button:nth-child(2).active{filter:drop-shadow(0 0 8px rgba(111,142,230,.8))}

   /* ===== 체리 컴팩트 ===== */
   #crd-root[data-theme="compact"] .panel{padding:30px 14px 0;border-radius:24px;border:2px solid #b8a77a;
     background:#f6ecd2 radial-gradient(circle,#e8b3a8 1.4px,transparent 1.8px) 0 0/20px 20px}
   #crd-root[data-theme="compact"] .panel::before{content:'';position:absolute;left:50%;top:-2px;width:150px;height:36px;margin-left:-75px;z-index:5;pointer-events:none;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 150 36'%3E%3Cpath d='M75 14C60 2 30-2 10 6l12 8-14 8c22 6 50 4 67-8z' fill='%23d9272e' stroke='%238e1418' stroke-width='1.5'/%3E%3Cpath d='M75 14C90 2 120-2 140 6l-12 8 14 8c-22 6-50 4-67-8z' fill='%23d9272e' stroke='%238e1418' stroke-width='1.5'/%3E%3Cpath d='M68 14l-10 20 9-3 4 5 4-18zM82 14l10 20-9-3-4 5-4-18z' fill='%23c41e25' stroke='%238e1418' stroke-width='1.2'/%3E%3Crect x='67' y='7' width='16' height='13' rx='5' fill='%23c41e25' stroke='%238e1418' stroke-width='1.5'/%3E%3C/svg%3E") center/contain no-repeat}
   #crd-root[data-theme="compact"] .head{background:transparent;border:0;padding:4px 4px 8px 6px}
   #crd-root[data-theme="compact"] .brand{color:#a3262b;font-family:"Nanum Myeongjo",serif}
   #crd-root[data-theme="compact"] .head .iconbtn{border:1.5px solid #b8a77a;background:#fffaf0;color:#a3262b}
   #crd-root[data-theme="compact"] .content{border:8px solid #fffaf0;border-radius:14px;box-shadow:0 0 0 2px #b8a77a,inset 0 0 0 2px #cfcfd8;
     background:linear-gradient(125deg,#f4f4f6 0%,#dedee4 40%,#fbfbfc 46%,#dedee4 52%,#eaeaef 100%)}
   #crd-root[data-theme="compact"] .card,#crd-root[data-theme="compact"] .quick,#crd-root[data-theme="compact"] .diary-fold{border:1.5px solid #e3b7b3;border-radius:12px}
   #crd-root[data-theme="compact"] .title,#crd-root[data-theme="compact"] .praise-head b,#crd-root[data-theme="compact"] .cal-head b{color:#a3262b;font-family:"Nanum Myeongjo",serif}
   #crd-root[data-theme="compact"] .bottom{position:relative;margin:14px -14px 0;padding:18px 70px 18px 22px;background:#f6ecd2;border-top:2px solid #b8a77a;
     border-radius:0 0 22px 22px;gap:12px;align-items:center;justify-content:flex-start}
   #crd-root[data-theme="compact"] .bottom::before{content:'';position:absolute;left:30%;right:30%;top:-9px;height:12px;border-radius:6px;background:#fffaf0;border:2px solid #b8a77a}
   #crd-root[data-theme="compact"] .bottom::after{content:'';position:absolute;right:24px;top:14px;width:18px;height:58px;pointer-events:none;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 18 58'%3E%3Crect x='1' y='1' width='16' height='56' rx='4' fill='%23fffaf0' stroke='%23b8a77a' stroke-width='1.5'/%3E%3Cpath d='M5 26V12l8-6v20z' fill='%23d9272e'/%3E%3Crect x='4' y='26' width='10' height='26' rx='1.5' fill='%23e9e2d0' stroke='%23b8a77a'/%3E%3C/svg%3E") center/contain no-repeat}
   #crd-root[data-theme="compact"] .bottom button{flex:none;color:#fff;font-size:11px;padding:0;justify-content:center}
   #crd-root[data-theme="compact"] .bottom button svg{width:16px;height:16px}
   #crd-root[data-theme="compact"] .bottom button:nth-child(1){width:62px;height:62px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#ef5a5f,#d9272e 70%);box-shadow:0 0 0 2px #b8a77a,0 0 0 5px #fffaf0}
   #crd-root[data-theme="compact"] .bottom button:nth-child(2){width:48px;height:48px;border-radius:6px;background:#c0584f radial-gradient(circle,rgba(255,230,210,.7) 1px,transparent 1.5px) 0 0/5px 5px;box-shadow:0 0 0 2px #b8a77a,0 0 0 5px #fffaf0}
   #crd-root[data-theme="compact"] .bottom button:nth-child(3){width:48px;height:48px;border-radius:6px;background:#d9272e radial-gradient(circle,rgba(255,200,200,.8) 1px,transparent 1.5px) 0 0/4px 4px;box-shadow:0 0 0 2px #b8a77a,0 0 0 5px #fffaf0}
   #crd-root[data-theme="compact"] .bottom button.active{box-shadow:0 0 0 2px #b8a77a,0 0 0 5px #fffaf0,0 0 0 8px #d9272e}

   /* ===== 핑크 레오파드 ===== */
   #crd-root[data-theme="leopard"] .panel{padding:14px 12px 0;border-radius:18px;background:#e8478f;box-shadow:inset 0 0 0 2px #c2307a,0 16px 40px rgba(200,40,110,.35)}
   #crd-root[data-theme="leopard"] .head{background:transparent;border:0;color:#fff;padding:2px 4px 10px 6px}
   #crd-root[data-theme="leopard"] .brand{color:#fff}
   #crd-root[data-theme="leopard"] .brand svg{filter:drop-shadow(0 0 2px #fff)}
   #crd-root[data-theme="leopard"] .hd-extra{display:flex;gap:4px;color:#ffd1e6;font-size:12px;margin-left:auto;margin-right:8px}
   #crd-root[data-theme="leopard"] .head .iconbtn{background:#ff9cc8;border:1.5px solid #fff;color:#fff}
   #crd-root[data-theme="leopard"] .content{border:8px solid #d83a7f;border-radius:6px;outline:3px dotted #ffd1e6;outline-offset:-7px;
     background:#fde3ef url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='70'%3E%3Cg fill='none' stroke='%23f5b3d1' stroke-width='2.4' stroke-linecap='round'%3E%3Cpath d='M10 12q5-6 10 0'/%3E%3Cpath d='M8 16q1 4 5 4'/%3E%3Cpath d='M44 30q6-4 10 2'/%3E%3Cpath d='M42 35q3 4 7 3'/%3E%3Cpath d='M18 50q5-5 10 1'/%3E%3Cpath d='M58 58q4-3 8 1'/%3E%3C/g%3E%3Cg fill='%23f5b3d1'%3E%3Ccircle cx='15' cy='15' r='2.2'/%3E%3Ccircle cx='49' cy='33' r='2.2'/%3E%3Ccircle cx='23' cy='53' r='2'/%3E%3Ccircle cx='34' cy='8' r='1.6'/%3E%3Ccircle cx='62' cy='14' r='1.4'/%3E%3C/g%3E%3C/svg%3E") 0 0/70px 70px;padding:14px}
   #crd-root[data-theme="leopard"] .card,#crd-root[data-theme="leopard"] .quick,#crd-root[data-theme="leopard"] .diary-fold{border:1.5px solid #f2a3c7;border-radius:8px}
   #crd-root[data-theme="leopard"] .bottom{background:transparent;border:0;padding:12px 4px 14px;gap:8px}
   #crd-root[data-theme="leopard"] .bottom button{border-radius:6px;border:2px solid #c2307a;color:#7a1f4a;font-weight:700;padding:10px 0 7px;
     background:#f7b3d2 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='34' height='34'%3E%3Cg fill='none' stroke='%23e07aab' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='M5 8q3-4 7 0'/%3E%3Cpath d='M20 22q4-3 7 1'/%3E%3C/g%3E%3Cg fill='%23e07aab'%3E%3Ccircle cx='9' cy='10' r='1.5'/%3E%3Ccircle cx='24' cy='24' r='1.5'/%3E%3Ccircle cx='28' cy='6' r='1.2'/%3E%3C/g%3E%3C/svg%3E") 0 0/34px 34px}
   #crd-root[data-theme="leopard"] .bottom button:nth-child(2){background-color:#f39ac3}
   #crd-root[data-theme="leopard"] .bottom button.active{background:#ff7ab8 radial-gradient(circle,rgba(255,255,255,.85) 1px,transparent 1.6px) 0 0/6px 6px;color:#fff;border-color:#fff;box-shadow:0 0 0 2px #c2307a}

   /* ===== 핑크 디카 ===== */
   #crd-root[data-theme="camera"] .panel{padding:12px 14px 0;border-radius:30px;background:linear-gradient(180deg,#ece7df,#dcd6cc 60%,#d3ccc1);
     box-shadow:inset 0 0 0 2px #f6f2ec,inset 0 -5px 12px rgba(0,0,0,.08),0 18px 44px rgba(60,40,40,.3)}
   #crd-root[data-theme="camera"] .head{background:transparent;border:0;padding:2px 2px 8px}
   #crd-root[data-theme="camera"] .brand{display:none}
   #crd-root[data-theme="camera"] .hd-extra{display:flex;align-items:center;gap:14px;flex:1}
   #crd-root[data-theme="camera"] .gear{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:17px;color:#5e5a55;
     background:radial-gradient(circle at 40% 35%,#f4f4f4,#a9a49c);box-shadow:inset 0 1px 1px #fff,0 1px 2px rgba(0,0,0,.25)}
   #crd-root[data-theme="camera"] .zoom{display:flex;align-items:center;height:26px;padding:0 4px;border-radius:14px;background:linear-gradient(#f7f7f7,#c9c5be);
     box-shadow:0 1px 2px rgba(0,0,0,.25),inset 0 1px 1px #fff;font:700 10px "Jost",sans-serif;color:#77726b}
   #crd-root[data-theme="camera"] .zoom i{font-style:normal;padding:0 7px}
   #crd-root[data-theme="camera"] .zoom b{width:44px;height:18px;border-radius:5px;background:linear-gradient(#fdfdfd,#b9b5ae);box-shadow:inset 0 0 0 1px #aaa59d}
   #crd-root[data-theme="camera"] .head .iconbtn{width:36px;height:32px;border:0;color:#fff;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 32'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23ffd0dd'/%3E%3Cstop offset='1' stop-color='%23e86a9a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d='M18 30L4 16A8 8 0 0 1 18 6a8 8 0 0 1 14 10z' fill='url(%23g)' stroke='%23b9b3aa' stroke-width='2'/%3E%3Cellipse cx='12' cy='12' rx='4' ry='2.4' fill='%23fff' opacity='.6' transform='rotate(-30 12 12)'/%3E%3C/svg%3E") center/contain no-repeat}
   #crd-root[data-theme="camera"] .head .iconbtn svg{width:12px;height:12px;margin-top:-3px}
   #crd-root[data-theme="camera"] .content{margin:4px 6px 0;border:5px solid #2a2a2c;border-radius:10px;box-shadow:0 0 0 9px #ece4d3,0 0 0 10.5px #c8bea9;
     background:repeating-linear-gradient(0deg,rgba(255,255,255,.12) 0 1px,transparent 1px 3px),linear-gradient(160deg,#f7c6d6,#eeb0c6)}
   #crd-root[data-theme="camera"] .content::before{content:'▮▮▯  AUTO';display:block;position:sticky;top:-8px;z-index:2;text-align:right;margin:-4px 0 -10px;
     font:12px "Galmuri11",monospace;color:#3fe05a;text-shadow:0 0 4px rgba(63,224,90,.6);pointer-events:none}
   #crd-root[data-theme="camera"] .card,#crd-root[data-theme="camera"] .quick,#crd-root[data-theme="camera"] .diary-fold{border:1.5px solid rgba(255,255,255,.7);border-radius:12px}
   #crd-root[data-theme="camera"] .bottom{display:block;position:relative;height:128px;background:transparent;border:0;padding:0;margin-top:14px}
   #crd-root[data-theme="camera"] .bottom button{position:absolute;padding:0;color:#6a645d;font-size:10px;font-weight:700}
   #crd-root[data-theme="camera"] .bottom button:nth-child(1){left:10px;top:24px;width:52px;height:78px;border-radius:20px;background:linear-gradient(90deg,#f9f9f9,#c8c4bd);box-shadow:inset 0 0 0 2px #e8e4de,0 2px 4px rgba(0,0,0,.25)}
   #crd-root[data-theme="camera"] .bottom button:nth-child(2){left:50%;top:6px;width:112px;height:112px;margin-left:-56px;border-radius:50%;color:#5b5650;
     background:radial-gradient(circle,#f2f2f2 0 26%,#b7b7b7 27%,#efefef 29%,transparent 30%),conic-gradient(#e2e2e2,#a5a5a5,#f6f6f6,#9b9b9b,#e8e8e8,#b2b2b2,#e2e2e2);
     box-shadow:0 0 0 3px #cfc9bf,0 4px 10px rgba(0,0,0,.25)}
   #crd-root[data-theme="camera"] .bottom button:nth-child(3){right:14px;top:34px;width:56px;height:56px;border-radius:50%;background:linear-gradient(#fbfbfb,#cdc9c2);box-shadow:inset 0 0 0 2px #e8e4de,0 2px 4px rgba(0,0,0,.25)}
   #crd-root[data-theme="camera"] .bottom button.active{color:#e86a9a}
   #crd-root[data-theme="camera"] .bottom button:nth-child(2).active{box-shadow:0 0 0 3px #e86a9a,0 4px 10px rgba(232,106,154,.4)}

   /* ===== 레시피북 ===== */
   #crd-root[data-theme="recipe"] .panel{padding:12px 52px 12px 30px;border-radius:22px;background:#ff8fb0;box-shadow:inset 0 0 0 3px #f06a95,0 16px 40px rgba(240,80,130,.3)}
   #crd-root[data-theme="recipe"] .panel::before{content:'';position:absolute;left:6px;top:70px;bottom:70px;width:38px;z-index:6;pointer-events:none;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='38' height='64'%3E%3Cpath d='M30 14C14 10 6 18 8 26s14 10 24 8' fill='none' stroke='%23c9c9d4' stroke-width='5' stroke-linecap='round'/%3E%3Cpath d='M30 14C14 10 6 18 8 26s14 10 24 8' fill='none' stroke='%23ffffff' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E") repeat-y 0 0/38px 64px}
   #crd-root[data-theme="recipe"] .head{background:#fff;border-radius:14px 14px 0 0;border:0;padding:12px 8px 6px 16px;position:relative}
   #crd-root[data-theme="recipe"] .brand{margin-left:22px;padding:4px 14px;border-radius:8px;color:#ff4f80;font-weight:800;letter-spacing:.5px;
     background:#ffe3ec;border:2px dashed #ffb3c9;text-shadow:1px 1px 0 #fff}
   #crd-root[data-theme="recipe"] .brand svg{display:none}
   #crd-root[data-theme="recipe"] .head::before{content:'';position:absolute;left:10px;top:8px;width:30px;height:24px;transform:rotate(-12deg);border-radius:3px;
     background:repeating-linear-gradient(90deg,rgba(255,91,138,.55) 0 5px,transparent 5px 10px),repeating-linear-gradient(0deg,rgba(255,91,138,.55) 0 5px,#fff 5px 10px)}
   #crd-root[data-theme="recipe"] .content{background:#fff;border-radius:0 0 14px 14px;padding:8px 12px 12px}
   #crd-root[data-theme="recipe"] .content::after{content:'Page ♡';display:block;margin-top:6px;padding-top:12px;text-align:right;font:700 12px "Jost",sans-serif;color:#ffaac2;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='10'%3E%3Cpath d='M6 2c2 0 3 1 3 3s-1.5 4-3 4-3-2-3-4 1-3 3-3z' fill='%23ff8fb0'/%3E%3Cpath d='M20 3l.8 1.5 1.6.3-1.2 1.1.3 1.6-1.5-.8-1.5.8.3-1.6-1.2-1.1 1.6-.3z' fill='%23ffd76a'/%3E%3C/svg%3E") repeat-x 0 0/28px 10px}
   #crd-root[data-theme="recipe"] .card,#crd-root[data-theme="recipe"] .quick,#crd-root[data-theme="recipe"] .diary-fold{border:3px solid #ffd3e0;border-radius:16px;
     background:#fff8fa linear-gradient(rgba(255,180,205,.25) 1px,transparent 1px) 0 0/14px 14px,linear-gradient(90deg,rgba(255,180,205,.25) 1px,transparent 1px) 0 0/14px 14px}
   #crd-root[data-theme="recipe"] .content>.card:nth-of-type(2n){border-color:#cdeccf;background-color:#f6fff6}
   #crd-root[data-theme="recipe"] .bottom{position:absolute;right:6px;top:84px;width:48px;flex-direction:column;gap:6px;background:transparent;border:0;padding:0}
   #crd-root[data-theme="recipe"] .bottom button{flex:none;height:64px;border-radius:0 12px 12px 0;font-size:10px;color:#7a5a8a;box-shadow:2px 2px 0 rgba(0,0,0,.08)}
   #crd-root[data-theme="recipe"] .bottom button:nth-child(1){background:#fff3a6}
   #crd-root[data-theme="recipe"] .bottom button:nth-child(2){background:#c9f0c4}
   #crd-root[data-theme="recipe"] .bottom button:nth-child(3){background:#c9e2ff}
   #crd-root[data-theme="recipe"] .bottom button.active{background:#f2e4ff;color:#a35bd6;width:54px;margin-left:-6px;box-shadow:2px 2px 0 rgba(163,91,214,.25)}

   /* ===== 코지 카페 ===== */
   #crd-root[data-theme="cafe"] .panel{border-radius:16px;background:#fffaf0 radial-gradient(circle,#eadfcf 1.1px,transparent 1.5px) 0 0/12px 12px;box-shadow:0 0 0 2px #8a6650,0 16px 40px rgba(90,60,40,.25)}
   #crd-root[data-theme="cafe"] .head{background:#f7c6d4;border:0;padding:12px 8px 24px 16px;position:relative;z-index:3}
   #crd-root[data-theme="cafe"] .brand{display:none}
   #crd-root[data-theme="cafe"] .hd-extra{display:block;flex:1;text-align:center;font:30px/1 "Great Vibes",cursive;color:#9b5a6e;padding-left:30px}
   #crd-root[data-theme="cafe"] .head::after{content:'';position:absolute;left:0;right:0;bottom:-10px;height:22px;pointer-events:none;
     background:radial-gradient(circle at 10px 12px,#8a6650 10px,transparent 10.5px) 0 0/20px 22px repeat-x;filter:drop-shadow(0 2px 0 rgba(0,0,0,.08))}
   #crd-root[data-theme="cafe"] .head::before{content:'';position:absolute;left:0;right:0;bottom:6px;height:6px;background:#8a6650}
   #crd-root[data-theme="cafe"] .head .iconbtn{background:#fff;border:2px solid #8a6650;color:#8a6650;width:28px;height:28px}
   #crd-root[data-theme="cafe"] .content{padding-top:20px}
   #crd-root[data-theme="cafe"] .card,#crd-root[data-theme="cafe"] .quick,#crd-root[data-theme="cafe"] .diary-fold{border:3px solid #8a6650;border-radius:12px;box-shadow:inset 0 0 0 3px #f7c6d4}
   #crd-root[data-theme="cafe"] .title,#crd-root[data-theme="cafe"] .praise-head b,#crd-root[data-theme="cafe"] .cal-head b{color:#9b5a6e}
   #crd-root[data-theme="cafe"] .bottom{background:#8a6650;border:0;padding:8px 10px 10px;gap:8px;position:relative}
   #crd-root[data-theme="cafe"] .bottom::before{content:'';position:absolute;left:0;right:0;top:-8px;height:10px;pointer-events:none;
     background:repeating-linear-gradient(90deg,#f7c6d4 0 10px,#fff 10px 20px);border-bottom:2px solid #8a6650}
   #crd-root[data-theme="cafe"] .bottom button{background:#fffaf0;border:2px solid #5c4033;border-radius:8px;color:#5c4033;padding:6px 0 4px}
   #crd-root[data-theme="cafe"] .bottom button.active{background:#f7c6d4;color:#5c4033}

   /* ===== 딸기 파르페 ===== */
   #crd-root[data-theme="parfait"] .panel{border-radius:20px;background:#fffbe8 radial-gradient(circle,#d3f0f1 4px,transparent 4.5px) 0 0/34px 34px;box-shadow:0 0 0 2px #f3c3d2,0 16px 40px rgba(240,120,160,.25)}
   #crd-root[data-theme="parfait"] .head{position:relative;z-index:3;border:0;padding:12px 8px 26px;justify-content:center;
     background:repeating-linear-gradient(90deg,#f8c8d8 0 34px,#fff7e1 34px 68px)}
   #crd-root[data-theme="parfait"] .head::after{content:'';position:absolute;left:0;right:0;bottom:-12px;height:24px;pointer-events:none;
     background:radial-gradient(circle at 17px 0,#f8c8d8 17px,transparent 17.5px) 0 0/68px 24px repeat-x,radial-gradient(circle at 51px 0,#fff7e1 17px,transparent 17.5px) 0 0/68px 24px repeat-x}
   #crd-root[data-theme="parfait"] .brand{background:#fff;border:2px dashed #a0705a;box-shadow:0 0 0 3px #fff,0 0 0 5px #c79a82;border-radius:50%/60%;padding:6px 20px;color:#8a5a44;margin:0 auto}
   #crd-root[data-theme="parfait"] .head .iconbtn{position:absolute;right:8px;top:10px;background:#fff;border:2px solid #c79a82;color:#a0705a}
   #crd-root[data-theme="parfait"] .content{padding-top:22px}
   #crd-root[data-theme="parfait"] .card,#crd-root[data-theme="parfait"] .quick,#crd-root[data-theme="parfait"] .diary-fold{border:2px dashed #d7a891;border-radius:20px;box-shadow:0 0 0 4px #fff,0 0 0 5.5px #f3c3d2}
   #crd-root[data-theme="parfait"] .content>.card{margin:6px 6px 14px}
   #crd-root[data-theme="parfait"] .title,#crd-root[data-theme="parfait"] .praise-head b,#crd-root[data-theme="parfait"] .cal-head b{color:#e86795}
   #crd-root[data-theme="parfait"] .praise-head b::before,#crd-root[data-theme="parfait"] .cal-head b::before{content:'♡ ';color:#c79a82}
   #crd-root[data-theme="parfait"] .bottom{border:0;background:#fff linear-gradient(90deg,rgba(248,190,210,.55) 50%,transparent 50%) 0 0/22px 22px,linear-gradient(rgba(248,190,210,.55) 50%,transparent 50%) 0 0/22px 22px;padding:8px 10px 10px;gap:8px}
   #crd-root[data-theme="parfait"] .bottom button{color:#8a5a44;border-radius:30px;padding:6px 0 4px}
   #crd-root[data-theme="parfait"] .bottom button.active{background:#fff;border:2px dashed #a0705a;color:#e86795}

   /* ===== 인형뽑기 ===== */
   #crd-root[data-theme="claw"] .panel{padding:14px 14px 0;border-radius:24px;
     background:linear-gradient(rgba(255,255,255,.35) 1px,transparent 1px) 0 0/22px 22px,linear-gradient(90deg,rgba(255,255,255,.35) 1px,transparent 1px) 0 0/22px 22px,linear-gradient(160deg,#f6c9ea,#d9c6f6)}
   #crd-root[data-theme="claw"] .head{background:#ffb6dc;border:3px solid #e06aa8;border-bottom:0;border-radius:36px 36px 0 0;padding:12px 10px 8px 16px;position:relative}
   #crd-root[data-theme="claw"] .brand{font-size:13px;color:#a03a7a}
   #crd-root[data-theme="claw"] .brand svg{display:none}
   #crd-root[data-theme="claw"] .hd-extra{display:block;order:-1;margin-right:8px}
   #crd-root[data-theme="claw"] .lamps{display:flex;gap:4px}
   #crd-root[data-theme="claw"] .lamps i{width:11px;height:11px;border-radius:50%;background:#ffe36b;box-shadow:inset 0 -2px 0 rgba(0,0,0,.12);animation:crd-lamp 1.2s steps(1) infinite}
   #crd-root[data-theme="claw"] .lamps i:nth-child(2){background:#ff8cc6;animation-delay:.4s}
   #crd-root[data-theme="claw"] .lamps i:nth-child(3){background:#8fe0ef;animation-delay:.8s}
   @keyframes crd-lamp{50%{filter:brightness(1.35);box-shadow:0 0 6px currentColor}}
   #crd-root[data-theme="claw"] .head::after{content:'';position:absolute;right:46px;top:-14px;width:56px;height:34px;pointer-events:none;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 56 34'%3E%3Cpath d='M28 15C20 3 4 0 3 12s14 14 25 4c11 10 26 6 25-4S36 3 28 15z' fill='%23ff8cc6' stroke='%23e06aa8' stroke-width='2'/%3E%3Ccircle cx='28' cy='15' r='6' fill='%23ff8cc6' stroke='%23e06aa8' stroke-width='2'/%3E%3Cellipse cx='14' cy='9' rx='4' ry='2' fill='%23fff' opacity='.6'/%3E%3C/svg%3E") center/contain no-repeat}
   #crd-root[data-theme="claw"] .head .iconbtn{background:#fff;border:2px solid #e06aa8;color:#e06aa8;width:28px;height:28px}
   #crd-root[data-theme="claw"] .content{border:3px solid #e06aa8;border-top:0;border-bottom:0;background:#ffb6dc;padding:4px 10px 10px;position:relative}
   #crd-root[data-theme="claw"] .content>*{position:relative}
   #crd-root[data-theme="claw"] .content{background:linear-gradient(135deg,rgba(255,255,255,.7),rgba(255,255,255,.35) 45%,rgba(255,255,255,.6) 50%,rgba(255,255,255,.3)) padding-box,#fbe0f3;
     box-shadow:inset 0 0 0 8px #ffb6dc,inset 0 0 0 10px #e06aa8;padding:16px 18px 16px}
   #crd-root[data-theme="claw"] .card,#crd-root[data-theme="claw"] .quick,#crd-root[data-theme="claw"] .diary-fold{border:2px solid #f4b8dc;border-radius:14px}
   #crd-root[data-theme="claw"] .bottom{position:relative;background:#ffb6dc;border:3px solid #e06aa8;border-top:0;border-radius:0 0 16px 16px;padding:22px 10px 14px;gap:10px;justify-content:center;margin-bottom:12px}
   #crd-root[data-theme="claw"] .bottom::before{content:'';position:absolute;left:0;right:0;top:0;height:12px;pointer-events:none;
     background:radial-gradient(circle at 8px 0,#fff 7px,transparent 7.5px) 0 0/16px 12px repeat-x}
   #crd-root[data-theme="claw"] .bottom button{flex:none;width:58px;height:58px;border-radius:50%;padding:0;justify-content:center;color:#fff;font-size:10px;font-weight:700;
     box-shadow:inset 0 -5px 0 rgba(0,0,0,.15),0 3px 0 #c9508f}
   #crd-root[data-theme="claw"] .bottom button svg{width:18px;height:18px}
   #crd-root[data-theme="claw"] .bottom button:nth-child(1){background:#7fd6e6}
   #crd-root[data-theme="claw"] .bottom button:nth-child(2){background:#ffd84a;color:#9a6a00}
   #crd-root[data-theme="claw"] .bottom button:nth-child(3){background:#ff8cc6}
   #crd-root[data-theme="claw"] .bottom button.active{transform:translateY(3px);box-shadow:inset 0 3px 0 rgba(0,0,0,.15),0 0 0 3px #fff,0 0 12px rgba(255,255,255,.9)}

   /* ===== 딸기 쇼트케이크 ===== */
   #crd-root[data-theme="shortcake"] .panel{background:#fff8ea var(--pattern) 0 0/46px 34px;box-shadow:0 0 0 2px #e8a6b4,0 16px 40px rgba(200,66,63,.22)}
   #crd-root[data-theme="shortcake"] .head{z-index:3;border:0;padding-bottom:16px;background:#fffdf6 var(--pattern) 0 0/46px 34px}
   #crd-root[data-theme="shortcake"] .head::after{content:'';position:absolute;left:0;right:0;bottom:-16px;height:22px;pointer-events:none;
     background:radial-gradient(circle at 14px 2px,#fffdf6 12px,#e8a6b4 12.5px 14px,transparent 14.5px) 0 0/28px 16px repeat-x,
       linear-gradient(#c8423f,#c8423f) 0 9px/100% 7px no-repeat,radial-gradient(circle,#ffe08a 1.2px,transparent 1.7px) 6px 10px/20px 6px repeat-x}
   #crd-root[data-theme="shortcake"] .brand{color:#c8423f}
   #crd-root[data-theme="shortcake"] .head .iconbtn{background:#fff;border:2px solid #e8a6b4;color:#c8423f}
   #crd-root[data-theme="shortcake"] .content{padding-top:24px}
   #crd-root[data-theme="shortcake"] .card,#crd-root[data-theme="shortcake"] .quick,#crd-root[data-theme="shortcake"] .diary-fold{border:2px solid #efbcc6;border-radius:20px;box-shadow:0 0 0 3px #fffdf6,0 0 0 6px #f6e3a6}
   #crd-root[data-theme="shortcake"] .content>.card{margin:6px 6px 14px}
   #crd-root[data-theme="shortcake"] .title,#crd-root[data-theme="shortcake"] .praise-head b,#crd-root[data-theme="shortcake"] .cal-head b{color:#c8423f}
   #crd-root[data-theme="shortcake"] .praise-head b::before,#crd-root[data-theme="shortcake"] .cal-head b::before{content:'🍓 '}
   #crd-root[data-theme="shortcake"] .bottom{border:0;border-top:5px solid #c8423f;padding:8px 8px 8px;gap:6px;position:relative;
     background:#f7e3a0 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='20'%3E%3Cpath d='M28 10c-3-4-9-5-9-1s6 3 9 1c3 2 9 3 9-1s-6-3-9 1zm0 0-3 6m3-6 3 6' fill='none' stroke='%23c8423f' stroke-width='1.6' stroke-linecap='round' opacity='.45'/%3E%3Ccircle cx='6' cy='10' r='1.8' fill='%23fff'/%3E%3C/svg%3E") 0 50%/56px 20px repeat-x}
   #crd-root[data-theme="shortcake"] .bottom::after{content:'';position:absolute;left:0;right:0;bottom:0;height:5px;background:#c8423f}
   #crd-root[data-theme="shortcake"] .bottom button{color:#8e4a3e;border-radius:14px}
   #crd-root[data-theme="shortcake"] .bottom button.active{background:#fffdf6;color:#c8423f;box-shadow:0 0 0 2px #e8a6b4}

   /* ===== 데님 깅엄 ===== */
   #crd-root[data-theme="denim"] .panel{border-radius:20px;background-color:#4d6fa3;
     background-image:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 1px,transparent 1px 3px),repeating-linear-gradient(-45deg,rgba(10,25,60,.12) 0 1px,transparent 1px 4px),radial-gradient(ellipse at 70% 30%,rgba(255,255,255,.12),transparent 60%)}
   #crd-root[data-theme="denim"] .head{z-index:3;border:0;padding-bottom:14px;background-color:#fffaf2;background-image:var(--pattern);background-size:16px 16px}
   #crd-root[data-theme="denim"] .head::after{content:'';position:absolute;left:0;right:0;bottom:-11px;height:12px;pointer-events:none;
     background:radial-gradient(circle at 8px 0,#fff 7px,transparent 7.5px) 0 0/16px 12px repeat-x,radial-gradient(circle at 8px 3px,#c9d4e8 1.3px,transparent 1.8px) 0 0/16px 12px repeat-x}
   #crd-root[data-theme="denim"] .brand{color:#2f3f62;background:#fff;border:1.5px dashed #ec84a8;border-radius:30px;padding:3px 12px 3px 6px}
   #crd-root[data-theme="denim"] .head .iconbtn{background:#f6a7bf;border:2px solid #e07fa0;color:#fff;box-shadow:inset 0 -2px 0 rgba(0,0,0,.1)}
   #crd-root[data-theme="denim"] .content{padding-top:22px}
   #crd-root[data-theme="denim"] .card,#crd-root[data-theme="denim"] .quick,#crd-root[data-theme="denim"] .diary-fold{border:1.6px dashed #f0a8c1;border-radius:14px;box-shadow:0 0 0 4px #fffdf8,0 4px 0 4px rgba(20,35,70,.25)}
   #crd-root[data-theme="denim"] .content>.card{margin:6px 6px 16px}
   #crd-root[data-theme="denim"] .content>.muted,#crd-root[data-theme="denim"] .content>p{color:#e3eaf7}
   #crd-root[data-theme="denim"] .title,#crd-root[data-theme="denim"] .praise-head b,#crd-root[data-theme="denim"] .cal-head b{color:#d9668f}
   #crd-root[data-theme="denim"] .praise-head b::before,#crd-root[data-theme="denim"] .cal-head b::before{content:'☆ ';color:#7f8cab}
   #crd-root[data-theme="denim"] .bottom{border:0;position:relative;background-color:#fffaf2;background-image:var(--pattern);background-size:16px 16px;padding:10px 8px 8px;gap:6px}
   #crd-root[data-theme="denim"] .bottom::before{content:'';position:absolute;left:0;right:0;top:-11px;height:12px;pointer-events:none;transform:scaleY(-1);
     background:radial-gradient(circle at 8px 0,#fff 7px,transparent 7.5px) 0 0/16px 12px repeat-x,radial-gradient(circle at 8px 3px,#c9d4e8 1.3px,transparent 1.8px) 0 0/16px 12px repeat-x}
   #crd-root[data-theme="denim"] .bottom button{color:#5d6d92;border-radius:14px}
   #crd-root[data-theme="denim"] .bottom button.active{background:#4d6fa3;color:#fff;box-shadow:inset 0 0 0 2px #4d6fa3,inset 0 0 0 3.5px rgba(255,255,255,.55)}

   /* ===== 로코코 카펫 ===== */
   #crd-root[data-theme="rococo"] .panel{border-radius:22px;background:#a9b0ec var(--pattern) 0 0/40px 40px;
     box-shadow:inset 0 0 0 7px #e7b8db,inset 0 0 0 9px #fff,inset 0 0 0 11px #cf8fbd,0 16px 40px rgba(110,80,170,.3)}
   #crd-root[data-theme="rococo"] .head{z-index:3;margin:11px 11px 0;border-radius:16px 16px 0 0;border:0;padding:12px 10px 22px;justify-content:center;
     background:#e7b8db radial-gradient(circle,#f4d4ea 1.6px,transparent 2px) 0 0/12px 12px}
   #crd-root[data-theme="rococo"] .head::after{content:'';position:absolute;left:0;right:0;bottom:2px;height:14px;pointer-events:none;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='14'%3E%3Cpath d='M2 7q6-6 13 0t13 0' fill='none' stroke='%23fff' stroke-width='1.3'/%3E%3Ccircle cx='15' cy='7' r='3.4' fill='%23e46f9e'/%3E%3Ccircle cx='15' cy='7' r='1.6' fill='%23c24a80'/%3E%3Cpath d='M9.5 9.5l2.5-1M20.5 9.5l-2.5-1' stroke='%2399c08a' stroke-width='1.4' stroke-linecap='round'/%3E%3C/svg%3E") 0 0/30px 14px repeat-x}
   #crd-root[data-theme="rococo"] .brand{background:#fff7fb;border:2px solid #cf8fbd;box-shadow:0 0 0 3px #fff7fb,0 0 0 4.5px #e7b8db;border-radius:50%/60%;padding:6px 22px;color:#8a4f7f;margin:0 auto}
   #crd-root[data-theme="rococo"] .brand span:last-child{font-family:"Nanum Myeongjo",serif;font-weight:800}
   #crd-root[data-theme="rococo"] .head .iconbtn{position:absolute;right:8px;top:10px;background:#fff7fb;border:2px solid #cf8fbd;color:#b06a9c}
   #crd-root[data-theme="rococo"] .content{margin:0 11px;padding-top:14px}
   #crd-root[data-theme="rococo"] .card,#crd-root[data-theme="rococo"] .quick,#crd-root[data-theme="rococo"] .diary-fold{border:2px solid #e4a9cf;border-radius:26px 8px 26px 8px;box-shadow:0 0 0 3px #fff7fb,0 0 0 5px #c98fbd}
   #crd-root[data-theme="rococo"] .content>.card{margin:6px 6px 14px}
   #crd-root[data-theme="rococo"] .title,#crd-root[data-theme="rococo"] .praise-head b,#crd-root[data-theme="rococo"] .cal-head b{color:#a84a82;font-family:"Nanum Myeongjo",serif;font-weight:800}
   #crd-root[data-theme="rococo"] .praise-head b::before,#crd-root[data-theme="rococo"] .cal-head b::before{content:'❦ ';color:#cf8fbd}
   #crd-root[data-theme="rococo"] .bottom{margin:0 11px 11px;border-radius:0 0 16px 16px;border:0;background:#e7b8db;padding:8px 8px 8px;gap:6px}
   #crd-root[data-theme="rococo"] .bottom button{color:#8a4f7f;border-radius:20px}
   #crd-root[data-theme="rococo"] .bottom button.active{background:#fff7fb;color:#cf5a8e;box-shadow:0 0 0 2px #cf8fbd}

   /* ===== 검은 고양이 ===== */
   #crd-root[data-theme="blackcat"] .panel{background:#17161c var(--pattern) 0 0/64px 56px;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 16px 44px rgba(0,0,0,.5)}
   #crd-root[data-theme="blackcat"] .head{z-index:3;background:#1e1c24;border-bottom:1px solid rgba(245,207,74,.25);overflow:visible}
   #crd-root[data-theme="blackcat"] .head::after{content:'';position:absolute;right:58px;bottom:-1px;width:48px;height:30px;pointer-events:none;
     background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 30'%3E%3Cpath d='M6 30V12L8 1l9 7q7-2 14 0l9-7 2 11v18z' fill='%2317161c' stroke='%234a4656' stroke-width='1'/%3E%3Cellipse cx='17' cy='18' rx='3.6' ry='4' fill='%23f5cf4a'/%3E%3Cellipse cx='31' cy='18' rx='3.6' ry='4' fill='%23f5cf4a'/%3E%3Cellipse cx='17' cy='18' rx='1' ry='3.2' fill='%2317161c'/%3E%3Cellipse cx='31' cy='18' rx='1' ry='3.2' fill='%2317161c'/%3E%3Cpath d='M22.6 24h2.8L24 25.6z' fill='%23f29bb4'/%3E%3C/svg%3E") bottom/contain no-repeat;
     transform-origin:50% 100%;animation:crd-peek 6s ease-in-out infinite}
   @keyframes crd-peek{0%,70%,100%{transform:translateY(0)}78%,92%{transform:translateY(3px) scaleY(.96)}}
   #crd-root[data-theme="blackcat"] .brand{color:#f5cf4a}
   #crd-root[data-theme="blackcat"] .head .iconbtn{background:#2a2832;border:1px solid #4a4656;color:#f5cf4a}
   #crd-root[data-theme="blackcat"] .card,#crd-root[data-theme="blackcat"] .quick,#crd-root[data-theme="blackcat"] .diary-fold{border:1px solid #3a3744;border-radius:18px;box-shadow:0 4px 14px rgba(0,0,0,.35)}
   #crd-root[data-theme="blackcat"] .title,#crd-root[data-theme="blackcat"] .praise-head b,#crd-root[data-theme="blackcat"] .cal-head b{color:#f5cf4a}
   #crd-root[data-theme="blackcat"] .praise-head b::before,#crd-root[data-theme="blackcat"] .cal-head b::before{content:'🐾 ';font-size:.9em}
   #crd-root[data-theme="blackcat"] .bottom{background:#1e1c24;border-top:1px solid rgba(245,207,74,.2);padding:6px 8px;gap:6px}
   #crd-root[data-theme="blackcat"] .bottom button{color:#8f8a9e;border-radius:14px}
   #crd-root[data-theme="blackcat"] .bottom button.active{background:#f5cf4a;color:#17161c}

   /* ===== 레이스 ===== */
   #crd-root[data-theme="lace"] .panel{border:1px solid #f1d9de;background-color:#fffaf8;background-image:var(--pattern);background-size:22px 22px}
   #crd-root[data-theme="lace"] .head{background:#fff;border-bottom:0;z-index:3}
   #crd-root[data-theme="lace"] .head::after,#crd-root[data-theme="lace"] .bottom::before{content:'';position:absolute;left:0;right:0;height:12px;pointer-events:none;
     background:radial-gradient(circle at 9px 0,#fff 8px,transparent 8.6px) 0 0/18px 12px repeat-x,radial-gradient(circle at 9px 3px,#f3c6d3 1.3px,transparent 1.8px) 0 0/18px 12px repeat-x}
   #crd-root[data-theme="lace"] .head::after{bottom:-12px}
   #crd-root[data-theme="lace"] .bottom{position:relative;background:#fff;border-top:0}
   #crd-root[data-theme="lace"] .bottom::before{top:-12px;transform:scaleY(-1)}
   #crd-root[data-theme="lace"] .brand span:last-child{font-family:"Nanum Myeongjo",serif}
   #crd-root[data-theme="lace"] .content{padding-top:18px}
   #crd-root[data-theme="lace"] .card,#crd-root[data-theme="lace"] .quick,#crd-root[data-theme="lace"] .diary-fold{border:1.5px dotted #e8b2c2;
     box-shadow:0 0 0 4px #fff,0 0 0 5px #f3d3dc;margin-left:5px;margin-right:5px;margin-bottom:14px}
   #crd-root[data-theme="lace"] .title,#crd-root[data-theme="lace"] .praise-head b,#crd-root[data-theme="lace"] .cal-head b{font-family:"Nanum Myeongjo",serif}
   #crd-root[data-theme="lace"] .praise-head b::after,#crd-root[data-theme="lace"] .cal-head b::after{content:' ♡';color:#e79ab0}
   /* 오로라 밤 */
   #crd-root[data-theme="aurora"] .panel{background:linear-gradient(180deg,#0c1626 0%,#122a3a 55%,#241e44 100%)}
   #crd-root[data-theme="aurora"] .panel::before{content:'';position:absolute;left:-30%;right:-30%;top:-10%;height:55%;z-index:0;pointer-events:none;
     background:linear-gradient(100deg,transparent 10%,rgba(143,240,211,.35) 30%,rgba(120,180,255,.25) 50%,rgba(201,168,255,.3) 70%,transparent 90%);
     filter:blur(28px);border-radius:50%;animation:crd-aurora 9s ease-in-out infinite alternate}
   #crd-root[data-theme="aurora"] .panel::after{content:'';position:absolute;inset:0;z-index:0;pointer-events:none;background-size:230px 230px;
     background-image:radial-gradient(1.2px 1.2px at 30px 40px,#fff,transparent),radial-gradient(1px 1px at 140px 90px,#dff,transparent),
     radial-gradient(1.4px 1.4px at 200px 170px,#fff,transparent),radial-gradient(1px 1px at 80px 200px,#fff,transparent);
     animation:crd-twinkle 3.8s ease-in-out infinite alternate}
   @keyframes crd-aurora{from{transform:translateX(-12%) skewY(-4deg)}to{transform:translateX(12%) skewY(5deg)}}
   #crd-root[data-theme="aurora"] .head{background:transparent;border-bottom-color:rgba(255,255,255,.08)}
   #crd-root[data-theme="aurora"] .bottom{background:rgba(10,20,36,.55)}
   #crd-root[data-theme="aurora"] .card,#crd-root[data-theme="aurora"] .quick,#crd-root[data-theme="aurora"] .diary-fold{backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
   .crd-capture-hover{outline:2px solid #ec5a76!important;cursor:crosshair!important}

   /* 밤하늘 별빛 */
   #crd-root[data-theme="night"] .panel{background:linear-gradient(180deg,#111432 0%,#1c1c48 55%,#2a2356 100%)}
   #crd-root[data-theme="night"] .panel::before,#crd-root[data-theme="night"] .panel::after{
     content:'';position:absolute;inset:0;pointer-events:none;z-index:0;
     animation:crd-twinkle 3.6s ease-in-out infinite alternate}
   #crd-root[data-theme="night"] .panel::before{background-size:210px 210px;background-image:
     radial-gradient(1.2px 1.2px at 22px 34px,#fff,transparent),radial-gradient(1px 1px at 96px 82px,#fff,transparent),
     radial-gradient(1.6px 1.6px at 158px 24px,#fff6d6,transparent),radial-gradient(1px 1px at 62px 146px,#cfd4ff,transparent),
     radial-gradient(1.5px 1.5px at 186px 122px,#fff,transparent),radial-gradient(1px 1px at 128px 178px,#fff,transparent)}
   #crd-root[data-theme="night"] .panel::after{background-size:270px 270px;animation-delay:-1.8s;background-image:
     radial-gradient(1px 1px at 40px 210px,#fff,transparent),radial-gradient(1.4px 1.4px at 230px 60px,#fff6d6,transparent),
     radial-gradient(1px 1px at 140px 120px,#dfe2ff,transparent),radial-gradient(1.2px 1.2px at 200px 240px,#fff,transparent),
     radial-gradient(1px 1px at 90px 20px,#fff,transparent)}
   @keyframes crd-twinkle{from{opacity:.35}to{opacity:1}}
   #crd-root[data-theme="night"] .head{background:transparent;border-bottom-color:rgba(255,255,255,.08)}
   #crd-root[data-theme="night"] .head .brand{text-shadow:0 0 12px rgba(246,216,143,.35)}
   #crd-root[data-theme="night"] .bottom{background:rgba(14,16,42,.55)}
   #crd-root[data-theme="night"] .card,#crd-root[data-theme="night"] .quick,#crd-root[data-theme="night"] .diary-fold{
     backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
   #crd-root[data-theme="night"] .theme-choice{box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}

   @media(max-width:699px){
     #crd-root .mask{background:transparent;pointer-events:none}
     #crd-root .panel{left:auto;right:8px;bottom:max(8px,env(safe-area-inset-bottom));
       width:min(92vw,400px);height:min(70dvh,620px);max-height:calc(100dvh - 24px);
       border-radius:22px;box-shadow:0 10px 32px rgba(0,0,0,.28)}
     #crd-root .head{padding:8px 8px 8px 14px}
     #crd-root .content{padding:8px 10px 12px}
     #crd-root .card{padding:11px;margin-bottom:8px}
   }
   @media (prefers-reduced-motion:reduce){#crd-root .panel::before,#crd-root .panel::after{animation:none!important}}
   `;
   document.head.appendChild(css);

   const root=document.createElement('div');
   root.id='crd-root';
   root.innerHTML=`
     <div class="mask"></div>
     <button class="fab">📔 다이어리</button>
     <section class="panel">
       <header class="head">
         <div class="brand"><span class="logo"></span><span>크래커 다이어리</span></div><div class="hd-extra"></div>
         <button class="iconbtn" data-act="close" aria-label="닫기">${ic('x')}</button>
       </header>
       <main class="content"></main>
       <nav class="bottom"></nav>
     </section>`;
   document.body.appendChild(root);

   const content=root.querySelector('.content');
   const bottom=root.querySelector('.bottom');
   const fab=root.querySelector('.fab');

   // 테마별 머리 장식 글자 (미니홈피 TODAY/TOTAL, 리본 날짜, 폴더폰 상태바 등)
   function paintHeadExtra(){
     const el=root.querySelector('.hd-extra');if(!el)return;
     const t=today(),[y,m,d]=t.split('-'),now=new Date();
     const hm=`${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
     el.innerHTML={
       minihompy:`<b>TODAY</b> <em>${fmt(amount(t))}</em> <i>|</i> <b>TOTAL</b> ${fmt(total(t.slice(0,7)))}`,
       ribbon:`<span>${m} / ${d} / ${y.slice(2)}</span><span>love forever</span>`,
       flip:`<span>▂▄▆█</span><span>${hm}</span><span class="batt"></span>`,
       ipod:`<span class="batt"></span>`,
       gamer:`<span class="led"></span><span>BATTERY</span>`,
       playlist:`<span>NOW PLAYING</span>`,
       rain:`<span>☀</span><span>☁</span><span class="on">☂</span>`,
       icephone:`<span class="cam"></span>`,
       leopard:`<span>♡</span><span>♡</span><span>♡</span>`,
       camera:`<span class="gear">⚙</span><span class="zoom"><i>T</i><b></b><i>W</i></span>`,
       cafe:`<span>Cracker Café</span>`,
       claw:`<span class="lamps"><i></i><i></i><i></i></span>`
     }[db.theme]||'';
   }
   function applyTheme(){
     const t=theme();
     root.dataset.theme=db.theme;
     const vars={bg:t.bg,paper:t.paper,solid:t.solid,accent:t.accent,ink:t.ink,soft:t.soft,
       line:t.line,cell:t.cell,on:t.on,over:t.over,leaf:t.leaf,'ui-font':t.font};
     for(const [k,v] of Object.entries(vars))root.style.setProperty('--'+k,v);
     const p=PATTERNS[t.pattern];
     root.style.setProperty('--pattern',p?p[0]:'none');
     root.style.setProperty('--pattern-size',p?p[1]:'auto');
     root.querySelector('.logo').innerHTML=logo();
     paintHeadExtra();
   }
   const card=(title,body)=>`<section class="card">
     ${title?`<div class="title">${title}</div>`:''}${body}</section>`;

   // 오늘·이번 달 요약 (한 덩어리)
   function summary(){
     const used=amount(today()),goal=Number(db.goalDaily)||0;
     const monthUsed=total(today().slice(0,7)),monthGoal=Number(db.goalMonthly)||0;
     const pd=goal?Math.round(used/goal*100):0,pm=monthGoal?Math.round(monthUsed/monthGoal*100):0;
     const sk=streak();
     const msg=goal?(used<=goal?(sk>=2?`🔥 ${sk}일 연속 절약 중이에요 ♡`:'🌿 오늘은 절약 목표 이내예요 ♡'):'💸 오늘은 설정한 예산을 넘었어요'):'오늘도 즐거운 플레이 ♡';
     return card('',`
       <div class="strip-top">
         <div><span class="lbl">오늘 쓴 크래커</span><b class="big">${fmt(used)}</b>${goal?` <span class="of">/ ${fmt(goal)}</span>`:''}</div>
         <div class="right"><span class="lbl">이번 달</span>${fmt(monthUsed)}</div>
       </div>
       <div class="bars">
         <div><div class="bar ${pd>100?'over':''}"><span style="width:${Math.min(100,pd)}%"></span></div><small>하루 한도 ${pd}%</small></div>
         <div><div class="bar ${pm>100?'over':''}"><span style="width:${Math.min(100,pm)}%"></span></div><small>월 한도 ${pm}%</small></div>
       </div>
       <div class="msg">${msg}</div>
       ${db.showPraise!==false&&canPlace()?`<button class="gift" data-act="praise-scroll">${stickerArt(db.theme)}<span>칭찬 스티커 ${pendingDays().length}장 받았어요! 붙이러 가기 →</span></button>`:''}`);
   }

   // 오늘 한 줄: 달력 화면에서 바로 쓰기
   // ---- 칭찬 스티커판 ----
   // 하루 한도 이하로 지나간 날마다 스티커 1장. 10칸 채우면 1판 완성, 판을 모으면 새 테마가 열려요.
   let justPlaced=-1;
   // 스티커 기준 한도는 그날 처음 본 값으로 고정 (한도를 바꾸면 다음 날부터 적용)
   function goalFor(d){
     const log=db.goalLog||{},keys=Object.keys(log).sort();
     if(!keys.length)return Number(db.goalDaily)||0;
     let v=log[keys[0]];
     for(const k of keys){if(k<=d)v=log[k];else break}
     return Number(v)||0;
   }
   function logTodayGoal(){
     if(!ready)return;
     const t=today();
     db.goalLog ||= {};
     if(db.goalLog[t]===undefined){db.goalLog[t]=Number(db.goalDaily)||0;save()}
   }
   function pendingDays(){
     const pr=db.praise;
     if(!apiOk||!pr)return [];
     logTodayGoal();
     const out=[],t=today();
     for(let d=pr.since;d<t;d=dateMove(d,1)){
       const g=goalFor(d);
       if(g&&!pr.claimed[d]&&amount(d)<=g)out.push(d);
     }
     return out;
   }
   const rewards=()=>[
     ...Object.entries(THEMES).filter(([,t])=>t.unlock).map(([id,t])=>({kind:'theme',id,name:t.name,at:t.unlock})),
     ...Object.entries(PETS).filter(([,t])=>t.unlock).map(([id,t])=>({kind:'pet',id,name:t.name,at:t.unlock}))];
   // 스티커는 하루에 한 장. 정해진 시각(기본: 자정)이 지나면 다음 장을 붙일 수 있어요
   const STICKER_RESET_HOUR=0; // 0 = 밤 12시, 18 = 저녁 6시 …
   const DAY_MS=24*60*60*1000,KST=9*60*60*1000;
   const nextReset=ms=>{const sh=ms+KST-STICKER_RESET_HOUR*3600000;return (Math.floor(sh/DAY_MS)+1)*DAY_MS-KST+STICKER_RESET_HOUR*3600000};
   const waitMs=()=>{const last=Number(db.praise?.lastAt)||0;return last?Math.max(0,nextReset(last)-Date.now()):0};
   const resetLabel=STICKER_RESET_HOUR===0?'자정':`${STICKER_RESET_HOUR>12?'저녁 '+(STICKER_RESET_HOUR-12):'오전 '+STICKER_RESET_HOUR}시`;
   const waitText=()=>{const m=Math.ceil(waitMs()/60000),h=Math.floor(m/60);return h?`${h}시간${m%60?` ${m%60}분`:''}`:`${m}분`};
   const canPlace=()=>pendingDays().length>0&&waitMs()===0;
   const lockedThemes=()=>Object.keys(THEMES).filter(id=>!unlocked(id));
   const lockedPets=()=>Object.keys(PETS).filter(id=>!petUnlocked(id));
   const drawsLeft=()=>Number(db.drawsLeft)||0;
   const BOARD_STYLES=[['basic','기본','🍓'],['coupon','쿠폰','🎟️'],['road','스티커 길','🐾'],['note','노트','📒'],['jar','유리병','🫙'],['stamp','우표','✉️'],['line','별 잇기','⭐']];
   function praiseBoard(){
     if(!db.praise)return '';
     const pr=db.praise,goal=Number(db.goalDaily)||0,pend=pendingDays().length,wait=pend&&waitMs();
     const lt=lockedThemes().length,lp=lockedPets().length;
     const gift=drawsLeft()?`<button class="btn primary draw-btn" data-act="draw-open">🎁 선물 뽑기가 ${drawsLeft()}번 남았어요</button>`
       :lt||lp?`다 채우면 선물 뽑기 🎁 ${[lt?`테마 ${lt}개`:'',lp?`친구 ${lp}명`:''].filter(Boolean).join(' · ')} 남음`:'선물을 전부 열었어요! 🎉';
     const msg=!goal?'설정에서 하루 한도를 정하면, 한도 안에서 지나간 날마다 스티커가 생겨요.'
       :wait?`오늘 스티커는 붙였어요! 다음 장은 <b>${resetLabel}</b>에 (${waitText()} 남음)${pend>1?` · 모아둔 스티커 ${pend}장`:''}`
       :pend?`<b>스티커 ${pend}장</b>이 기다려요! 반짝이는 칸을 눌러 붙여 주세요 ♡`
       :'하루 한도 안으로 하루가 지나가면 다음 날 스티커 1장이 생겨요. 하루 한 장씩 붙일 수 있어요.';
     const st=BOARD_STYLES.some(x=>x[0]===db.boardStyle)?db.boardStyle:'basic';
     const n=pr.placed.length,jp=justPlaced;justPlaced=-1;
     // 칸 상태: f 붙음 · n 붙일 차례 · w 기다리는 중 · e 빈칸
     const kind=i=>i<n?'f':i===n&&pend?(wait?'w':'n'):'e';
     const art=i=>stickerArt(pr.placed[i].t);
     const place='data-act="praise-place" aria-label="스티커 붙이기"';
     const waitTip=`title="${resetLabel}에 붙일 수 있어요"`;
     const msgEl=`<div class="praise-msg">${msg}<br>${gift}</div>`;
     const head=t=>`<div class="praise-head"><b>${t}</b><span class="muted">${n}/10 · 완성 ${boards()}판</span></div>`;
     const cell=(i,cls,emptyLabel)=>{const k=kind(i),nw=i===jp?' new':'';
       if(k==='f')return `<div class="${cls} f${nw}" title="${esc(pr.placed[i].d)}">${art(i)}</div>`;
       if(k==='n')return `<button class="${cls} n" ${place}>＋</button>`;
       if(k==='w')return `<div class="${cls} w" ${waitTip}>⏳</div>`;
       return i===9?`<div class="${cls} last">🎁</div>`:`<div class="${cls}">${emptyLabel(i)}</div>`};
     const ten=[...Array(10).keys()];
     if(st==='coupon')return `<div class="pb" id="praise-board"><div class="cA"><div class="stub"><small>PRAISE</small><b>${n}<span>/10</span></b><span>완성 ${boards()}판</span></div>
       <div class="g">${ten.map(i=>cell(i,'c',i=>i+1)).join('')}</div></div>${msgEl}</div>`;
     if(st==='road'){
       const pid=petUnlocked(db.pet)?db.pet:'berry';
       const t=i=>{const k=kind(i);if(k==='n'||k==='w')return `<${k==='n'?'button':'div'} class="t ${k}" ${k==='n'?place:waitTip}>${k==='n'?'＋':'⏳'}<span class="me">${petSvg(pid,false,curAcc())}</span></${k==='n'?'button':'div'}>`;return cell(i,'t',i=>i+1)};
       return `<div class="pb" id="praise-board"><div class="cB">${head('칭찬 스티커 길')}<div class="path">
         <svg class="road" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M10 25 H90 Q100 25 100 50 Q100 75 90 75 H10" fill="none" stroke="var(--line)" stroke-width="6" vector-effect="non-scaling-stroke" stroke-dasharray="2 6" stroke-linecap="round"/></svg>
         ${[0,1,2,3,4].map(t).join('')}${[9,8,7,6,5].map(t).join('')}</div>${msgEl}</div></div>`;
     }
     if(st==='note')return `<div class="pb" id="praise-board"><div class="cC"><span class="tape l"></span><span class="tape r"></span>
       <div class="ttl">참 잘했어요 스티커판 <small>${n}/10 · ${boards()}판 완성</small></div>
       <div class="g">${ten.map(i=>cell(i,'c',()=>'')).join('')}</div><div class="foot">✎ ${msg.replace(/<[^>]+>/g,'')}</div><div class="foot" style="font-size:13px;margin-top:2px">${gift}</div></div></div>`;
     if(st==='jar'){
       const btn=pend&&!wait?`<button class="put" ${place}>＋ 스티커 넣기</button>`:'';
       return `<div class="pb" id="praise-board"><div class="cD"><div class="jar"><div class="lid"></div><div class="glass"><div class="in">${pr.placed.map((c,i)=>stickerArt(c.t).replace('<svg',`<svg class="${i===jp?'new':''}"`)).join('')}</div></div><div class="shine"></div></div>
         <div class="side"><b>칭찬 스티커 병</b><div class="cnt">${n}<small> / 10장 · 완성 ${boards()}병</small></div>${btn}<div class="nx">${pend&&!wait?'':msg+'<br>'}${gift}</div></div></div></div>`;
     }
     if(st==='stamp')return `<div class="pb" id="praise-board"><div class="cE"><div class="hd"><span>PRAISE STAMPS</span><span>${n}/10 · ✉ ${boards()}</span></div><div class="g">${ten.map(i=>{
         const k=kind(i),nw=i===jp?' new':'';
         if(k==='f')return `<div class="c f${nw}" title="${esc(pr.placed[i].d)}"><i>${i+1}</i>${art(i)}${i===n-1?'<span class="pm">GOOD<br>DAY</span>':''}</div>`;
         if(k==='n')return `<button class="c n" ${place}><i></i><b>＋</b></button>`;
         if(k==='w')return `<div class="c w" ${waitTip}><i></i><b>⏳</b></div>`;
         return i===9?`<div class="c last"><i></i><b>🎁</b></div>`:`<div class="c"><i>${i+1}</i></div>`}).join('')}</div></div>${msgEl}</div>`;
     if(st==='line')return `<div class="pb" id="praise-board"><div class="cF"><div class="hd"><b>칭찬 스티커</b><span>${n}/10 · 완성 ${boards()}판</span></div>
       <div class="line"><div class="bar"><i style="--p:${n/10*100}%"></i></div>${ten.map(i=>{const k=kind(i);return k==='e'?`<div class="d"></div>`:cell(i,'d',()=>'')}).join('')}<div class="d last">🎁</div></div>
       <div class="praise-msg" style="margin:8px 0 0">${msg}<br>${gift}</div></div></div>`;
     const cells=ten.map(i=>{const k=kind(i);
       if(k==='f')return `<div class="pcell full ${i===jp?'new':''}" title="${esc(pr.placed[i].d)}">${art(i)}</div>`;
       if(k==='n')return `<button class="pcell next" ${place}>＋</button>`;
       if(k==='w')return `<div class="pcell wait" ${waitTip}>⏳</div>`;
       return `<div class="pcell"></div>`}).join('');
     return card('',`
       <div class="praise-head" id="praise-board"><b>칭찬 스티커판</b><span class="muted">${n}/10 · 완성 ${boards()}판</span></div>
       <div class="praise-grid">${cells}</div>
       <div class="praise-msg">${msg}<br>${gift}</div>`);
   }
   function placeSticker(){
     const pend=pendingDays();
     if(!pend.length)return;
     if(waitMs()){toast(`다음 스티커는 ${resetLabel}에 붙일 수 있어요 (${waitText()} 남음)`);return}
     const pr=db.praise,d=pend[0];
     pr.claimed[d]=true;
     pr.lastAt=Date.now();
     pr.placed.push({d,t:db.theme});
     justPlaced=pr.placed.length-1;
     if(pr.placed.length>=10){
       const done=pr.placed;
       pr.boards++;pr.placed=[];justPlaced=-1;
       db.drawsLeft=drawsLeft()+(lockedThemes().length||lockedPets().length?1:0);
       save();render();
       if(drawsLeft()){openDraw(`<div class="row-ic">${done.slice(0,10).map(c=>stickerArt(c.t)).join('')}</div><b>스티커판 완성! 🎉</b><p>지금까지 ${pr.boards}판을 모았어요. 선물을 뽑아 볼까요?</p>`);return}
       const ths=[],pts=[];
       const hl=t=>`<b style="display:inline;font-size:13px;color:var(--accent)">${t}</b>`;
       cheer(`${pts.length?`<div class="newpets">${pts.map(x=>`<button data-act="use-pet" data-id="${x.id}" aria-label="${x.name} 데려가기">${petSvg(x.id)}<div>${x.name}</div></button>`).join('')}</div>`:`<div class="row-ic">${done.slice(0,10).map(c=>stickerArt(c.t)).join('')}</div>`}
         <b>스티커판 완성! 🎉</b>
         <p>지금까지 ${pr.boards}판을 모았어요.${pts.length?`<br>새 친구 ${hl(pts.map(x=>x.name).join(', '))}이(가) 왔어요!<br><small style="font-size:11px">눌러서 아이콘으로 데려가요</small>`:''}${ths.length?`<br>새 테마 ${hl(ths.map(x=>x.name).join(', '))}이(가) 열렸어요!`:''}</p>
         ${ths.map((x,i)=>`<button class="btn ${i?'':'primary'}" data-act="use-theme" data-id="${x.id}" style="width:100%;margin-bottom:6px">${ths.length>1?x.name+' ':'새 테마 '}써보기</button>`).join('')}
         <button class="btn" data-act="cheer-close" style="width:100%">좋아요</button>`);
       return;
     }
     save();render();
     root.querySelector('#praise-board')?.scrollIntoView({block:'nearest'});
   }
   // ---- 선물 뽑기: 랜덤 3장 중 1장 고르기 (테마 → 친구) ----
   const pick3=arr=>{const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,3)};
   function openDraw(intro){
     if(!drawsLeft())return;
     if(!db.draw){
       const th=lockedThemes(),pt=lockedPets();
       db.draw={step:th.length?'theme':'pet',themes:pick3(th),pets:pick3(pt),got:{}};save();
     }
     drawScreen(intro||'');
   }
   function drawScreen(intro){
     const d=db.draw;if(!d)return;
     if(d.step==='done'){
       const t=d.got.theme&&THEMES[d.got.theme],pt=d.got.pet&&PETS[d.got.pet];
       const left=drawsLeft();
       cheer(`<b>선물 도착! 🎉</b>
         <div class="draw-got">${t?`<div class="dg" style="background:${t.preview};color:${t.ink}">${t.icon?art(t.icon):''}<span>${esc(t.name)}</span></div>`:''}${pt?`<div class="dg pet">${petSvg(d.got.pet)}<span>${esc(pt.name)}</span></div>`:''}</div>
         ${t?`<button class="btn primary" data-act="use-theme" data-id="${d.got.theme}" style="width:100%;margin-bottom:6px">${esc(t.name)} 테마 써보기</button>`:''}
         ${pt?`<button class="btn" data-act="use-pet" data-id="${d.got.pet}" style="width:100%;margin-bottom:6px">${esc(pt.name)} 아이콘으로 데려가기</button>`:''}
         ${left?`<button class="btn primary" data-act="draw-open" style="width:100%;margin-bottom:6px">🎁 뽑기 ${left}번 더 하기</button>`:''}
         <button class="btn" data-act="draw-done" style="width:100%">좋아요</button>`);
       return;
     }
     const isT=d.step==='theme',ids=isT?d.themes:d.pets;
     const face=id=>{if(isT){const t=THEMES[id];return `<span class="f" style="background:${t.preview};color:${t.ink}">${t.icon?art(t.icon):''}<em>${esc(t.short||t.name)}</em></span>`}
       return `<span class="f pet">${petSvg(id)}<em>${esc(PETS[id].name)}</em></span>`};
     cheer(`${intro}<b>${isT?'🎨 테마 카드':'🐾 친구 카드'}를 하나 골라요</b>
       <p style="margin:2px 0 10px">${isT?'아직 안 연 테마 중 3장이 나왔어요':'아직 못 만난 친구 중 3명이 나왔어요'}</p>
       <div class="draw-cards">${ids.map((id,i)=>`<button class="dcard" data-act="draw-pick" data-id="${id}" style="--i:${i}"><span class="b"><i>?</i></span>${face(id)}</button>`).join('')}</div>
       <p class="muted" style="font-size:11px;margin:10px 0 0">고르지 않은 카드는 다음에 또 나올 수 있어요</p>`);
     const cards=root.querySelectorAll('.cheer .dcard');
     cards.forEach((c,i)=>setTimeout(()=>c.classList.add('flip'),350+i*220));
   }
   function drawPick(id,btn){
     const d=db.draw;if(!d||d.step==='done')return;
     if(btn&&!btn.classList.contains('flip'))return;
     const u=unlocks();
     if(d.step==='theme'){if(!u.themes.includes(id))u.themes.push(id);d.got.theme=id}
     else{if(!u.pets.includes(id))u.pets.push(id);d.got.pet=id}
     if(btn){btn.classList.add('chosen');root.querySelectorAll('.cheer .dcard').forEach(x=>{if(x!==btn)x.classList.add('gone')})}
     const next=d.step==='theme'&&d.pets.length?'pet':'done';
     if(next==='done'){d.step='done';db.drawsLeft=Math.max(0,drawsLeft()-1)}else d.step=next;
     save();
     setTimeout(()=>{drawScreen('');render()},750);
   }
   function cheer(html){
     root.querySelector('.cheer')?.remove();
     const el=document.createElement('div');
     el.className='cheer';
     el.innerHTML=`<div>${html}</div>`;
     el.addEventListener('click',e=>{if(e.target===el)el.remove()});
     root.querySelector('.panel').appendChild(el);
   }
   function toast(msg){
     root.querySelector('.toast')?.remove();
     const el=document.createElement('div');
     el.className='toast';el.textContent=msg;
     root.querySelector('.panel').appendChild(el);
     setTimeout(()=>el.remove(),2600);
   }

   function quick(){
     const t=today(),note=db.notes[t]||'';
     return `<div class="quick">
       <span class="qicon">${logo()}</span>
       <input id="quick-line" maxlength="300" enterkeyhint="done" autocomplete="off"
         placeholder="${note?'한 줄 더 남기기':'오늘 한 줄 남기기'}">
       <button class="iconbtn fill" data-act="quick-save" aria-label="저장">${ic('check')}</button>
       <button class="iconbtn" data-act="quick-capture" aria-label="채팅 캡처">${ic('cam')}</button>
     </div>${note?`<button class="note-peek" data-day="${t}">${esc(note)}</button>`:''}`;
   }

   function calendar(){
     const [y,m]=month.split('-').map(Number);
     const days=new Date(y,m,0).getDate();
     const offset=new Date(y,m-1,1).getDay();
     const t=today(),goal=Number(db.goalDaily)||0;
     const keys=Array.from({length:days},(_,i)=>`${month}-${String(i+1).padStart(2,'0')}`);
     const max=Math.max(1,...keys.map(amount));
     const level=v=>{
       if(!v)return '';
       if(goal&&v>goal)return 'lover';
       const r=v/(goal||max);
       return r<=.25?'l1':r<=.5?'l2':r<=.8?'l3':'l4';
     };
     let cells=['일','월','화','수','목','금','토']
       .map(x=>`<div class="week">${x}</div>`).join('');
     for(let i=0;i<offset;i++)cells+='<div></div>';
     keys.forEach((d,i)=>{
       const used=amount(d);
       const cls=[level(used),d===t?'today':'',d>t?'future':''].filter(Boolean).join(' ');
       cells+=`<button data-day="${d}" class="${cls}" aria-label="${m}월 ${i+1}일 ${fmt(used)}">
         ${hasDiary(d)?'<span class="dot"></span>':''}<span>${i+1}</span><small>${used?fmt(used):''}</small></button>`;
     });
     return card('',`
       <div class="cal-head">
         <button class="iconbtn" data-act="prev-month" aria-label="이전 달">${ic('left')}</button>
         <b>${y}년 ${m}월</b>
         <button class="iconbtn" data-act="next-month" aria-label="다음 달">${ic('right')}</button>
       </div>
       <div class="cal">${cells}</div>
       <div class="legend">적게<i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i>많이
         ${goal?'<span class="gap"></span><i class="lover"></i>한도 초과':''}
         <span class="gap"></span><i class="dotk"></i>일기</div>`);
   }

   function diary(){
     const [y,m,d]=day.split('-').map(Number);
     const wd='일월화수목금토'[new Date(y,m-1,d).getDay()];
     const used=amount(day),goal=Number(db.goalDaily)||0;
     const judge=day>today()?'아직 오지 않은 날이에요'
       :goal?(used<=goal?'목표 이내 🌿':'한도를 넘었어요 💸'):'';
     return `
       <div class="diary-top">
         <button class="back" data-act="back">${ic('left')}달력</button>
         <div class="daynav">
           <button class="iconbtn" data-act="prev-day" aria-label="전날">${ic('left')}</button>
           <span>${m}.${d} (${wd})</span>
           <button class="iconbtn" data-act="next-day" aria-label="다음날">${ic('right')}</button>
         </div>
         <span class="save-state" id="save-state"></span>
       </div>
       <div class="dayinfo">${logo()}<span><b>${fmt(used)}</b> 크래커${judge?' · '+judge:''}</span></div>
       <div class="sheet ${esc(db.paper)}" id="diary-sheet">
         <textarea id="diary-writing" class="writing"
           placeholder="오늘의 이야기를 적어봐 ♡ (쓰는 대로 자동 저장돼요)"></textarea>
         <div class="captures" id="capture-list"></div>
         <div class="layer" id="sticker-layer"></div>
       </div>
       <button class="btn primary capture-btn" data-act="capture">${ic('cam')}채팅 캡처 붙이기</button>
       <details class="diary-fold">
         <summary>📝 종이·글꼴</summary>
         <div class="fold-body">
           <div class="tools">
             <select id="paper-color" style="flex:1;min-width:90px">
               ${Object.entries(PAPERS).map(([id,p])=>
                 `<option value="${id}" ${db.paperColor===id?'selected':''}>${p[0]}</option>`).join('')}
             </select>
             <select id="paper-kind" style="flex:1;min-width:90px">
               <option value="lined" ${db.paper==='lined'?'selected':''}>줄노트</option>
               <option value="grid" ${db.paper==='grid'?'selected':''}>모눈</option>
               <option value="blank" ${db.paper==='blank'?'selected':''}>무지</option>
             </select>
             <select id="diary-font" style="flex:1;min-width:90px">
               ${Object.entries(FONTS).map(([id,f])=>
                 `<option value="${id}" ${db.diaryFont===id?'selected':''}>${f[0]}</option>`).join('')}
             </select>
           </div>
         </div>
       </details>
       <details class="diary-fold">
         <summary>✍️ 자유 글자 꾸미기</summary>
         <div class="fold-body">
           <textarea id="free-text-input" placeholder="일기장에 붙일 글자를 입력해 줘 ♡" rows="3" style="width:100%;margin-top:8px;resize:vertical;border:1px solid var(--line);border-radius:10px;padding:9px;background:var(--paper);color:var(--ink)"></textarea>
           <div class="tools">
             <select id="free-text-font" style="flex:1;min-width:100px">${Object.entries(FONTS).map(([id,f])=>`<option value="${id}">${f[0]}</option>`).join('')}</select>
             <input type="color" id="free-text-color" value="#654552" title="글자 색상" style="width:54px;height:37px;padding:3px;flex:none">
             <button class="btn primary" data-act="add-free-text">＋ 글자 붙이기</button>
           </div>
           <p class="muted">붙인 글자를 누르면 이동·크기·회전·수정·삭제할 수 있어요.</p>
         </div>
       </details>
       <details class="diary-fold">
         <summary>🎀 스티커 꾸미기</summary>
         <div class="fold-body">
           <div class="tools" id="pack-buttons"></div>
           <div class="picker" id="picker"></div>
           <p class="muted">스티커를 누르면 바로 옆에서 크기·회전·삭제를 조절할 수 있어요.</p>
         </div>
       </details>
       <details class="diary-fold">
         <summary>🖼️ 내 사진 스티커</summary>
         <div class="fold-body">
           <p class="muted">사진을 누르면 일기장에 붙여져요.</p>
           <div class="photo-grid" id="photo-grid"></div>
         </div>
       </details>
       <input type="file" id="photo-upload" accept="image/png,image/jpeg,image/webp"
         multiple style="display:none">`;
   }

   function overview(){
     const o=usageOverview(usage,db.manual),goal=Number(db.goalMonthly)||0;
     const peak=Math.max(0,...o.months.map(x=>x.total));
     const peakMonth=o.months.find(x=>x.total===peak);
     const list=[...o.months].reverse();
     const shown=showAllMonths?list:list.slice(0,4);
     return card(`전체 통계${o.first?` <span class="muted" style="font-weight:400">${o.first.replaceAll('-','.')}부터</span>`:''}`,`
       <div class="mini">
         <div><span>총 누적</span><b>${fmt(o.total)}</b></div>
         <div><span>사용한 날</span><b>${fmt(o.days)}일</b></div>
         <div><span>사용일 평균</span><b>${fmt(o.days?o.total/o.days:0)}</b></div>
       </div>
       <div class="mlist">${shown.map(x=>{
         const over=goal&&x.total>goal;
         return `<button class="mrow ${x.month===month?'sel':''}" data-stat-month="${x.month}" aria-pressed="${x.month===month}">
           <span class="mname">${Number(x.month.slice(5))}월${x.month.slice(0,4)!==today().slice(0,4)?` <small>${x.month.slice(2,4)}</small>`:''}</span>
           <span class="mbar"><span style="width:${peak?x.total/peak*100:0}%${over?';background:var(--over)':''}"></span></span>
           <span class="mval">${fmt(x.total)}</span>
         </button>`}).join('')||'<p class="muted">아직 기록이 없어요.</p>'}</div>
       ${list.length>4?`<button class="more" data-act="toggle-months">${showAllMonths?'접기':`지난 달 ${list.length-4}개 더 보기`}</button>`:''}
       ${peakMonth?`<p class="muted" style="margin-top:6px">가장 많이 쓴 달: ${peakMonth.month.replace('-','.')} · ${fmt(peak)}</p>`:''}`);
   }

   function stats(){
     const [y,m]=month.split('-').map(Number);
     const days=new Date(y,m,0).getDate();
     const vals=Array.from({length:days},(_,i)=>
       amount(`${month}-${String(i+1).padStart(2,'0')}`));
     const active=vals.filter(x=>x>0).length;
     const limit=Number(db.goalDaily)||0;
     // 사용 기록이 있는 과거 및 오늘만 집계 (미래 날짜 제외)
     const savedDays=Array.from({length:days},(_,i)=>{
       const d=`${month}-${String(i+1).padStart(2,'0')}`;
       return {d,used:amount(d)};
     }).filter(x=>x.d<=today() && x.used>0 && limit>0 && x.used<=limit);
     return card('',`
       <div class="cal-head">
         <button class="iconbtn" data-act="prev-month" aria-label="이전 달">${ic('left')}</button>
         <b>${y}년 ${m}월 통계</b>
         <button class="iconbtn" data-act="next-month" aria-label="다음 달">${ic('right')}</button>
       </div>
       <div class="mini">
         <div><span>총 사용</span><b>${fmt(vals.reduce((a,b)=>a+b,0))}</b></div>
         <div><span>사용한 날</span><b>${active}일</b></div>
         <div><span>사용일 평균</span><b>${fmt(active?total(month)/active:0)}</b></div>
         <div><span>최대 사용</span><b>${fmt(Math.max(0,...vals))}</b></div>
         <div><span>🌿 절약한 날</span><b>${limit?savedDays.length+'일':'-'}</b></div>
         <div><span>절약률</span><b>${limit&&active?Math.round(savedDays.length/active*100)+'%':'-'}</b></div>
       </div>
       ${limit?'':'<p class="muted" style="margin-top:6px">설정에서 일일 한도를 정하면 절약한 날이 나와요.</p>'}
       <button class="btn primary" data-act="recap" style="width:100%;margin-top:10px">📸 ${m}월 결산 카드 만들기</button>`);
   }
   // ---- 이번 달 결산 카드 (사진으로 저장) ----
   function recapData(mon){
     const [y,m]=mon.split('-').map(Number),days=new Date(y,m,0).getDate(),t=today();
     const list=Array.from({length:days},(_,i)=>{const d=`${mon}-${String(i+1).padStart(2,'0')}`;return {d,used:amount(d),g:goalFor(d),past:d<=t}});
     const past=list.filter(x=>x.past),used=past.filter(x=>x.used>0);
     const saved=past.filter(x=>x.g&&x.used<=x.g&&x.used>0).length,over=past.filter(x=>x.g&&x.used>x.g).length;
     let run=0,best=0;past.forEach(x=>{if(x.g&&x.used<=x.g){run++;best=Math.max(best,run)}else run=0});
     const top=used.slice().sort((a,b)=>b.used-a.used)[0];
     const stickers=Object.keys(db.praise?.claimed||{}).filter(d=>d.startsWith(mon)).length;
     const sum=list.reduce((a,x)=>a+x.used,0);
     return {y,m,list,sum,usedDays:used.length,saved,over,best,top,stickers,avg:used.length?Math.round(sum/used.length):0,hasGoal:past.some(x=>x.g)};
   }
   function makeRecap(mon){
     const R=recapData(mon),th=theme(),W=1080;
     const first=new Date(R.y,R.m-1,1).getDay(),weeks=Math.ceil((first+R.list.length)/7);
     const cw=120,ch=112,g=8,ox=(W-(7*cw+6*g))/2,oy=700,H=oy+weeks*(ch+g)+150;
     const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
     const F='"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Noto Sans CJK KR",sans-serif';
     const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
     const txt=(t,x,y,size,color,weight=800,align='left')=>{c.font=`${weight} ${size}px ${F}`;c.fillStyle=color;c.textAlign=align;c.textBaseline='alphabetic';c.fillText(t,x,y)};
     const fit=(t,max,size,weight)=>{let s2=size;c.font=`${weight} ${s2}px ${F}`;while(c.measureText(t).width>max&&s2>14){s2-=1;c.font=`${weight} ${s2}px ${F}`}return s2};
     c.fillStyle=th.bg;c.fillRect(0,0,W,H);
     c.globalAlpha=.18;c.fillStyle=th.accent;for(let yy=30;yy<H;yy+=60)for(let xx=(yy/60%2)*30+30;xx<W;xx+=60){c.beginPath();c.arc(xx,yy,4,0,7);c.fill()}c.globalAlpha=1;
     rr(40,40,W-80,H-80,44);c.fillStyle=th.paper;c.fill();c.lineWidth=6;c.strokeStyle=th.accent;c.stroke();
     // 머리말
     txt(`CRACKER DIARY · ${R.y}.${String(R.m).padStart(2,'0')}`,100,130,28,th.soft,800);
     txt(`${R.m}월 크래커 결산`,100,208,68,th.ink,900);
     txt('이번 달 쓴 크래커',100,282,30,th.soft,700);
     txt(fmt(R.sum),100,382,104,th.accent,900);
     c.font=`900 104px ${F}`;const nw=c.measureText(fmt(R.sum)).width;
     txt('개',100+nw+12,378,38,th.soft,800);
     // 작은 요약 6칸
     const chips=[['📅','사용한 날',R.usedDays+'일'],['🌿','절약한 날',R.hasGoal?R.saved+'일':'-'],['💸','한도 넘은 날',R.hasGoal?R.over+'일':'-'],
       ['🍓','받은 스티커',R.stickers+'장'],['🔥','최장 연속',R.hasGoal?R.best+'일':'-'],['☕','하루 평균',fmt(R.avg)]];
     const chw=(W-200-2*14)/3;
     chips.forEach(([ic,lb,v],i)=>{const x=100+(i%3)*(chw+14),y=420+Math.floor(i/3)*82;
       rr(x,y,chw,70,22);c.fillStyle=th.cell;c.fill();
       txt(ic,x+16,y+45,26,th.ink,400);txt(lb,x+54,y+44,22,th.soft,700);txt(v,x+chw-18,y+46,30,th.ink,900,'right')});
     // 큰 달력: 날마다 쓴 크래커
     txt('날마다 쓴 크래커',100,640,30,th.ink,800);
     if(R.hasGoal){const gl=goalFor(`${mon}-01`)||Number(db.goalDaily)||0;if(gl)txt(`하루 한도 ${fmt(gl)}`,W-100,640,22,th.soft,700,'right')}
     ['일','월','화','수','목','금','토'].forEach((d,i)=>txt(d,ox+i*(cw+g)+cw/2,oy-14,22,i===0?th.over:th.soft,800,'center'));
     const mx=Math.max(1,...R.list.map(x=>x.used));
     R.list.forEach((x,i)=>{const k=first+i,cx=ox+(k%7)*(cw+g),cy=oy+Math.floor(k/7)*(ch+g);
       const has=x.past&&x.used>0,over=has&&x.g&&x.used>x.g,ratio=has?Math.min(1,x.used/(x.g||mx)):0;
       rr(cx,cy,cw,ch,18);c.fillStyle=th.cell;c.fill();
       if(over){c.fillStyle=th.over;c.fill()}
       else if(has){c.globalAlpha=.22+.6*ratio;c.fillStyle=th.accent;c.fill();c.globalAlpha=1}
       if(!x.past){c.globalAlpha=.45}
       const dark=over||(has&&ratio>.55);
       c.globalAlpha=x.past?(has?.85:.6):.35;txt(String(i+1),cx+12,cy+30,22,dark?th.on:th.ink,800);c.globalAlpha=x.past?1:.45;
       if(over)txt('💸',cx+cw-10,cy+30,18,th.on,400,'right');
       else if(x.past&&x.g&&!has)txt('🌿',cx+cw-10,cy+30,18,th.ink,400,'right');
       if(has){const t=fmt(x.used),sz=fit(t,cw-16,30,900);txt(t,cx+cw/2,cy+ch-24,sz,dark?th.on:th.ink,900,'center')}
       else if(x.past)txt('0',cx+cw/2,cy+ch-24,26,th.soft,700,'center');
       c.globalAlpha=1});
     const fy=oy+weeks*(ch+g)+50;
     txt(R.top?`가장 많이 쓴 날 ${Number(R.top.d.slice(5,7))}/${Number(R.top.d.slice(8))} · ${fmt(R.top.used)}`:'이번 달은 아직 기록이 없어요',100,fy,26,th.soft,700);
     txt('📔 크래커 다이어리',W-100,fy,26,th.accent,800,'right');
     return new Promise(res=>{
       const pid=petUnlocked(db.pet)?db.pet:'berry',p=PETS[pid]||PETS.berry,{W:pw,H:ph}=PET_GEN;
       const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${pw+2} ${ph+2}" width="${(pw+2)*12}" height="${(ph+2)*12}" shape-rendering="crispEdges">${PET_GEN.svg(p,0)}${curAcc()?ACC.svg(curAcc()):''}</svg>`;
       const im=new Image();
       const done=()=>cv.toBlob(b=>res(b),'image/png');
       im.onload=()=>{c.imageSmoothingEnabled=false;c.drawImage(im,W-100-170,70,170,(ph+2)/(pw+2)*170);done()};
       im.onerror=done;
       im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
     });
   }
   let recapUrl='';
   async function showRecap(){
     toast('결산 카드를 만드는 중…');
     const blob=await makeRecap(month);
     if(!blob){toast('카드를 못 만들었어요. 다시 눌러 주세요');return}
     if(recapUrl)URL.revokeObjectURL(recapUrl);recapUrl=URL.createObjectURL(blob);
     showRecap.blob=blob;
     const [y,m]=month.split('-').map(Number);
     cheer(`<img class="recap-img" src="${recapUrl}" alt="${y}년 ${m}월 크래커 결산 카드">
       <button class="btn primary" data-act="recap-save" style="width:100%;margin-bottom:6px">사진 저장</button>
       <p class="muted" style="font-size:11px;margin:0 0 8px">폰에서는 카드를 꾹 눌러서 저장해도 돼요</p>
       <button class="btn" data-act="cheer-close" style="width:100%">닫기</button>`);
   }

   function settings(){
     const unl=Object.keys(THEMES).filter(unlocked).length,tot=Object.keys(THEMES).length;
     return card('',`<details class="theme-fold" ${themeFoldOpen?'open':''}><summary>
       <span class="tf-cur" style="background:${theme().preview};color:${theme().ink}">${logo()}</span>
       <span class="tf-txt"><b>테마</b><small>${theme().name} · ${unl}/${tot} 열림</small></span></summary><div class="theme-grid" style="margin-top:10px">${
       Object.entries(THEMES).sort((a,b)=>(unlocked(a[0])?0:1)-(unlocked(b[0])?0:1)||(a[1].unlock||0)-(b[1].unlock||0)).map(([id,t])=>`
       <button data-theme="${id}" class="theme-choice ${db.theme===id?'sel':''} ${unlocked(id)?'':'locked'}" aria-label="${t.name}${unlocked(id)?'':' (잠김)'}"
         style="background:${t.preview};color:${t.ink}">${t.icon?art(t.icon):ic('pencil')}<span>${unlocked(id)?(t.short||t.name):'뽑기'}</span>${unlocked(id)?'':'<i class="lk">🔒</i>'}</button>`).join('')
     }</div></details>`)+card('한도',`
       <div class="pair">
         <label><span>하루</span><input id="goal-daily" type="number" min="0" inputmode="numeric" value="${db.goalDaily}"></label>
         <label><span>한 달</span><input id="goal-monthly" type="number" min="0" inputmode="numeric" value="${db.goalMonthly}"></label>
       </div>
       <p class="muted" style="margin:4px 0 6px">하루 한도 이하로 쓰면 절약한 날로 세요. 한도를 바꾸면 칭찬 스티커 기준은 다음 날부터 바뀌어요.</p>
     `)+card('기능 켜고 끄기',`
       <label class="toggle" style="border-top:0"><span>🍓 칭찬 스티커판<small>달력 아래에 스티커판을 보여줘요 · 꺼도 스티커는 계속 모여요</small></span>
         <input type="checkbox" id="opt-praise" ${db.showPraise!==false?'checked':''}></label>
       ${db.showPraise!==false?(()=>{const cur=BOARD_STYLES.find(x=>x[0]===db.boardStyle)||BOARD_STYLES[0];
         return `<details class="diary-fold board-fold" style="margin:2px 0 8px"><summary><span>스티커판 모양 · <span class="bf-cur">${cur[2]} ${cur[1]}</span></span></summary><div class="fold-body"><div class="fab-style board-style">${BOARD_STYLES.map(([id,nm,ic])=>`<button data-boardstyle="${id}" class="${cur[0]===id?'sel':''}"><span>${ic}</span>${nm}</button>`).join('')}</div></div></details>`})():''}
       <label class="toggle"><span>🐱 픽셀 친구 아이콘<small>화면 옆에 오늘 쓴 크래커가 떠 있어요 · 끌어서 옮기기</small></span>
         <input type="checkbox" id="opt-fab" ${db.showFab?'checked':''}></label>
       ${db.showFab?`<label class="toggle"><span>💬 친구가 말 걸기<small>가끔 기분 좋은 한마디와 오늘 사용량 소식을 말풍선으로 알려줘요</small></span>
         <input type="checkbox" id="opt-talk" ${db.talk!==false?'checked':''}></label>`:''}
       ${db.showFab?`<label class="toggle"><span>🔢 숫자만 보기<small>캐릭터를 숨기고 오늘 쓴 크래커 숫자만 보여줘요</small></span>
         <input type="checkbox" id="opt-nopet" ${db.fabNoPet?'checked':''}></label>
       ${(()=>{const fs=FAB_STYLES.find(x=>x[0]===db.fabStyle)||FAB_STYLES[0];return `<details class="diary-fold icon-fold" style="margin:2px 0 8px"><summary><span>아이콘 모양 · <span class="if-cur">${fs[2]} ${fs[1]} · ${sizeName(Math.round(fabScale()*100))}</span></span></summary><div class="fold-body">`})()}
       <div class="muted" style="margin:6px 2px 2px">아이콘 크기</div>
       <div class="size-row"><span style="font-size:11px;font-weight:800">가</span><input type="range" id="fab-size" min="70" max="160" step="10" value="${Math.round(fabScale()*100)}" aria-label="아이콘 크기"><span style="font-size:18px;font-weight:800">가</span><b id="fab-size-v">${sizeName(Math.round(fabScale()*100))}</b></div>
       <div class="muted" style="margin:4px 2px 4px">아이콘 모양</div><div class="fab-style">${FAB_STYLES.map(([id,nm,ic])=>`<button data-fabstyle="${id}" class="${(db.fabStyle||'pill')===id?'sel':''}"><span>${ic}</span>${nm}</button>`).join('')}</div></div></details>`:''}
       ${db.showFab&&!db.fabNoPet?`<details class="diary-fold" style="margin:2px 0 8px"><summary>캐릭터 고르기 · ${PET_LIST.filter(p=>petUnlocked(p.id)).length}/${PET_LIST.length}</summary><div class="fold-body">${bondCard()}<div class="pet-grid">${PET_LIST.map(pt=>{
         const id=pt.id,ok=petUnlocked(id),sel=(petUnlocked(db.pet)?db.pet:'berry')===id;
         const bd=bondOf(id);
         return `<button class="pet-choice ${sel?'sel':''} ${ok?'':'locked'}" data-pet="${id}" aria-label="${pt.name}${ok?'':' (잠김)'}">${ok&&bd.n?`<i class="lv" style="font-style:normal">♥${bd.lv}</i>`:''}${petSvg(id,false,ok?curAcc():'')}<span>${ok?pt.name:'뽑기'}</span>${ok?'':'<i class="lk">🔒</i>'}</button>`}).join('')}</div></div></details>`:''}
       ${db.showFab&&!db.fabNoPet?(()=>{const pid=petUnlocked(db.pet)?db.pet:'berry',ca=curAcc(),cn=ca?ACC.LIST.find(x=>x[0]===ca)[1]:'없음';
         return `<details class="diary-fold acc-fold" style="margin:2px 0 8px"><summary><span>장식 · <span class="acc-cur">${cn}</span></span></summary><div class="fold-body"><div class="pet-grid">
         <button class="pet-choice ${ca?'':'sel'}" data-acc="">${petSvg(pid)}<span>없음</span></button>
         ${ACC.LIST.map(([id,nm])=>`<button class="pet-choice ${ca===id?'sel':''}" data-acc="${id}" aria-label="${nm}">${petSvg(pid,false,id)}<span>${nm}</span></button>`).join('')}</div></div></details>`})():''}
       <label class="toggle"><span>⚠️ 한도 알림 말풍선<small>한도 80%를 넘은 날, 채팅을 치기 시작하면 아이콘 위에 말풍선이 떠요</small></span>
         <input type="checkbox" id="opt-lock" ${db.lockOver?'checked':''}></label>
     `)+card('데이터',`
       <div class="row" style="margin-bottom:8px"><span class="muted">사용량 조회: ${esc(status)}</span>
         <button class="btn" data-act="refresh">새로고침</button></div>
       <div class="btn3">
         <button class="btn" data-act="backup">JSON 백업</button>
         <button class="btn" data-act="csv">CSV 저장</button>
         <button class="btn" data-act="restore">복원</button>
       </div>
       <input type="file" id="restore-file" accept=".json" style="display:none">
       <p class="muted" style="margin-top:6px">일기와 사진은 이 브라우저에만 저장돼요. 가끔 백업해 주세요.</p>
       <details class="diary-fold" style="margin-bottom:0">
         <summary>사용량 직접 고치기</summary>
         <div class="fold-body">
           <div class="pair" style="margin-top:8px">
             <input type="date" id="adjust-day" value="${day}">
             <input type="number" id="adjust-value" inputmode="numeric" value="${Number(db.manual[day]||0)}">
           </div>
           <button class="btn primary" data-act="adjust" style="margin-top:7px;width:100%">보정 저장</button>
           <p class="muted">사이트 기록에 더하거나 뺄 숫자예요 (빼려면 -를 붙여요).</p>
         </div>
       </details>
     `);
   }

   function render(){
     applyTheme();
     paintFab();
     bottom.innerHTML=[
       ['calendar','cal','달력'],['stats','chart','통계'],['settings','set','설정']
     ].map(([id,i,t])=>`<button data-tab="${id}" class="${tab===id?'active':''}">${ic(i)}<span>${t}</span></button>`).join('');
     content.innerHTML=tab==='calendar'
       ?diaryOpen?diary():summary()+calendar()+(db.showPraise!==false?praiseBoard():'')+quick()
       :tab==='stats'?stats()+overview():settings();
     if(tab==='calendar'&&diaryOpen)initDiary();
   }
   // 입력 중에는 화면을 다시 그리지 않음 (자동 새로고침 때문에 키보드가 닫히지 않게)
   const typing=()=>{const a=document.activeElement;return !!a&&root.contains(a)&&/^(INPUT|TEXTAREA)$/.test(a.tagName)};
   const softRender=()=>{if(typing()){applyTheme();paintFab()}else render()};

   // ---- 떠 있는 아이콘 ----
   // 숫자 뒤로 한도만큼 차오르는 막대 (한도 넘으면 빨간색)
   // 아이콘 모양 10가지 (설정 → 기능 켜고 끄기 → 아이콘 모양)
   const FAB_STYLES=[['pill','알약','💊'],['bubble','말풍선','💬'],['badge','동글 뱃지','⭕'],['bare','캐릭터만','🐾'],['ring','원형 게이지','🔄'],
     ['hearts','하트 게이지','💗'],['tama','다마고치','🥚'],['nametag','이름표','🏷️'],['battery','배터리','🔋'],['polaroid','폴라로이드','📷']];
   // 모든 모양이 같은 부품을 쓰고, CSS가 모양마다 보이는 부품과 배치를 바꿔요
   fab.innerHTML='<span class="fillbox"><span class="fill"></span></span><span class="tag"><span class="num"></span></span><span class="frame"><span class="pet"></span><span class="pnum"></span></span><span class="info"><span class="nm"></span><span class="hearts"></span><span class="batt2"><i></i></span><span class="num2"></span></span><span class="shadow"></span>';
   let fabPetId='';
   const fabFill=fab.querySelector('.fill'),fabNum=fab.querySelector('.num');
   // ---- 연속 절약 ----
   // 어제부터 거꾸로, 그날 한도 안이었던 날을 셉니다. 오늘도 아직 한도 안이면 +1, 오늘 넘었으면 0.
   function streak(){
     if(!apiOk||!ready||!db.praise)return 0;
     const tg=Number(db.goalDaily)||0;if(!tg)return 0;
     const t=today();if(amount(t)>tg)return 0;
     let n=1,d=dateMove(t,-1);const stop=db.praise.since;
     while(d>=stop&&n<400){const g=goalFor(d);if(!g||amount(d)>g)break;n++;d=dateMove(d,-1)}
     return n;
   }
   const STREAK_MS=[3,5,7,10,14,21,30,50,77,100];
   const STREAK_YAY=['🔥 {n}일 연속 절약! 불꽃이 활활 타요','{n}일째 한도 지킴이! 저 지금 박수 치는 중 👏','🔥{n}일 연속이에요. 이 기세 그대로 가요!','{n}일 연속이라니… 존경스러워요 ✨','불꽃 {n}일째! 제가 옆에서 지키고 있을게요 🔥'];
   const STREAK_SAD=['앗, 불꽃이 꺼졌어요… 괜찮아요, 내일 다시 켜요 🕯️','{n}일이나 지켰던 거 진짜 대단했어요. 오늘은 쉬어가는 날!','불꽃은 꺼져도 다시 붙이면 돼요. 저는 계속 응원해요 ♡','한 번 넘었다고 끝 아니에요. 내일부터 새로 1일째!','오늘 재밌게 놀았으면 그걸로 됐어요 🫶 내일 다시 시작해요'];
   function paintStreak(){
     const n=db.showFab?streak():0;
     if(!ready||!apiOk||!db.showFab)return;
     const t=today(),mem=db.streakMem;
     if(!mem||mem.d!==t||mem.n!==n){
       if(mem&&mem.n>=2&&n<mem.n)setTimeout(()=>say(pickLine(STREAK_SAD).replace('{n}',mem.n)),1600);
       else if(mem&&n>(mem.n||0)&&STREAK_MS.includes(n))setTimeout(()=>say(pickLine(STREAK_YAY).replace('{n}',n)),1600);
       db.streakMem={d:t,n};save();
     }
   }
   function paintFab(){
     root.classList.toggle('fab-on',!!db.showFab);
     if(!db.showFab)return;
     const used=amount(today()),goal=Number(db.goalDaily)||0;
     const pct=goal?Math.min(100,used/goal*100):0;
     const skin=FAB_STYLES.some(x=>x[0]===db.fabStyle)?db.fabStyle:'pill';
     fab.dataset.skin=skin;
     const nopet=!!db.fabNoPet;
     fab.classList.toggle('nopet',nopet);
     fab.classList.toggle('has-acc',!!curAcc());
     fab.style.setProperty('--fsz',fabScale());
     fabNum.textContent=fmt(used);
     fab.querySelector('.pnum').textContent=fmt(used);
     const left=goal?Math.max(0,100-used/goal*100):100;
     fab.style.setProperty('--pct',pct+'%');
     fab.style.setProperty('--left',left+'%');
     fab.querySelector('.num2').textContent=skin==='hearts'&&goal?`${fmt(used)} / ${fmt(goal)}`:skin==='polaroid'?`${fmt(used)} ♡`:fmt(used);
     const hn=Math.ceil(left/20);
     fab.querySelector('.hearts').innerHTML='♥'.repeat(hn)+`<i>${'♥'.repeat(5-hn)}</i>`;
     const pid=petUnlocked(db.pet)?db.pet:'berry';
     fab.querySelector('.nm').textContent=nopet?'오늘 크래커':(PETS[pid]?.name||'');
     if(pid+'|'+curAcc()!==fabPetId){fabPetId=pid+'|'+curAcc();fab.querySelector('.pet').innerHTML=petSvg(pid,false,curAcc())}
     fab.classList.toggle('over',!!goal&&used>goal);
     fab.classList.toggle('near',!!goal&&used<=goal&&used>=goal*.8);
     fab.classList.toggle('empty',pct<=0);
     fab.title=`오늘 ${fmt(used)}${goal?' / '+fmt(goal):''} 크래커${apiOk?'':' (조회 실패)'}`;
     paintStreak();
     placeFab();
     requestAnimationFrame(()=>requestAnimationFrame(()=>{fabFill.style.width=pct+'%'}));
     checkMilestone();
   }
   function fabScale(){const v=Number(db.fabSize)||100;return Math.max(70,Math.min(160,v))/100}
   const sizeName=v=>v<=80?'작게':v<=100?'보통':v<=120?'크게':'아주 크게';
   function paintIconFold(){const o=root.querySelector('.if-cur');if(!o)return;const fs=FAB_STYLES.find(x=>x[0]===db.fabStyle)||FAB_STYLES[0];o.textContent=`${fs[2]} ${fs[1]} · ${sizeName(Math.round(fabScale()*100))}`}
   function placeFab(){
     const p=db.fabPos||{};
     const sc=fabScale();
     const w=(fab.offsetWidth||80)*sc,h=(fab.offsetHeight||34)*sc;
     const top=Number.isFinite(p.top)?p.top:window.innerHeight*.55;
     const right=Number.isFinite(p.right)?p.right:10;
     fab.style.top=Math.max(8,Math.min(window.innerHeight-h-8,top))+'px';
     fab.style.right=Math.max(4,Math.min(window.innerWidth-w-4,right))+'px';
     if(bubbleEl)placeBubble();
   }
   window.addEventListener('resize',()=>{if(db.showFab)placeFab()});
   {
     let drag=null;
     fab.addEventListener('pointerdown',e=>{
       drag={id:e.pointerId,x:e.clientX,y:e.clientY,top:fab.offsetTop,
         right:window.innerWidth-fab.offsetLeft-fab.offsetWidth,moved:false,petted:false};
       const dd=drag;
       dd.hold=setTimeout(()=>{if(drag===dd&&!dd.moved){fab.classList.add('holding');dd.hw=floatWord('꾹…','hold')}},130);
       dd.lp=setTimeout(()=>{if(drag===dd&&!dd.moved){dd.petted=true;stopHold(dd);petReact()}},450);
       fab.setPointerCapture(e.pointerId);
     });
     fab.addEventListener('contextmenu',e=>e.preventDefault());
     fab.addEventListener('pointermove',e=>{
       if(!drag||e.pointerId!==drag.id)return;
       const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
       if(!drag.moved&&Math.hypot(dx,dy)<6)return;
       drag.moved=true;clearTimeout(drag.lp);stopHold(drag);e.preventDefault();
       db.fabPos={top:drag.top+dy,right:drag.right-dx};
       placeFab();
     });
     const end=e=>{
       if(!drag||e.pointerId!==drag.id)return;
       const moved=drag.moved,petted=drag.petted;clearTimeout(drag.lp);stopHold(drag);drag=null;
       if(petted)return;
       if(moved)save();
       else{hideBubble();root.classList.add('open');tab='calendar';diaryOpen=false;render()}
     };
     fab.addEventListener('pointerup',end);
     fab.addEventListener('pointercancel',()=>{if(drag){clearTimeout(drag.lp);stopHold(drag)}drag=null});
   }

   // ---- 쓰다듬기 (아이콘을 꾹 누르면) ----
   const PAT_TALK=['헤헤 간지러워요 ♡','더 쓰다듬어 주세요… 조금만 더…','기분 최고예요! 오늘 크래커 하나 아낀 느낌','앗 거기 좋아요 거기 ✨','이 손길… 잊지 않을게요','부끄러워요 >_<','쓰다듬 받으니까 힘이 나요 💪','저 지금 녹고 있어요 🫠','오늘의 쓰다듬 도장 꾹! 🐾','골골골골… (픽셀 골골송)','한 번만 더 해 주면 춤출게요','저도 쓰다듬어 드리고 싶은데 손이 짧아요','헉 심장이 픽셀 단위로 뛰어요','이거 하루 권장량 채웠어요 ♡','쓰다듬기 +1, 행복 +100','좋아하는 거 알죠? 티 나요?','머리 말고 볼도 해 주세요','에헤헤… 오늘 대화도 잘될 거예요','손 따뜻하네요 ☀️','이런 다정함은 크래커로 못 사요',
     '꺄 기습 쓰다듬!','이 정도면 저 자격증 따도 돼요. 쓰다듬 받기 1급','방금 레벨 업 했어요 ✨ (기분 레벨)','눈 감고 있을게요… 계속해 주세요','머리가 반질반질해졌어요','아, 이래서 다들 반려픽셀 키우는구나','쓰다듬 콤보 x2! 한 번 더 하면 x3',
     '고마워요. 오늘 대화 상대보다 제가 더 좋죠?','지금 이 순간을 캡처해 두고 싶어요 📸','전 원래 도도한데… 지금만 봐줄게요','헤헤, 볼이 빵빵해졌어요','이건 비밀인데 쓰다듬 받는 게 제일 좋아요','털이 정전기로 뻗쳤어요 ⚡',
     '살짝 졸려요… 쓰다듬 효과 대단해요 💤','다음 턴은 무조건 명대사 나올 거예요','저 픽셀인데 마음은 고해상도예요','오늘 하루 수고 많았어요, 저도 쓰다듬어 드릴게요 (마음으로)','손가락 하나로 사람 행복하게 하는 재능 있으시네요',
     '꾹꾹이 답례 들어갑니다 🐾','심쿵… 픽셀 하나 떨어질 뻔했어요','이 손 놓치면 안 되겠다','앗 거긴 장식이에요, 조심조심!','너무 좋아서 꼬리가 있었으면 흔들었을 거예요',
     '크래커보다 쓰다듬이 더 맛있어요','나중에 또 해 줘요, 약속 ☝️','쓰다듬 저장 완료! 백업도 해 둘게요','이제 화면 밖으로 안 도망갈게요','기분 좋아서 한 바퀴 돌고 싶어요 🌀',
     '혹시 손에서 딸기 냄새 나요? 🍓','쓰다듬 한 번에 크래커 1개 아끼는 기분','방금 마음속에 스티커 한 장 붙였어요','이러다 저 응석쟁이 돼요','오늘 제일 좋은 일 = 지금'];
   const PAT_NIGHT=['이 시간에도 쓰다듬어 주는 거예요? 감동…','쉿, 다들 자요. 조용히 쓰다듬어 주세요 🌙','자기 전에 한 번 더? 좋아요','밤에 받는 쓰다듬은 두 배로 포근해요'];
   const PAT_WORDS=['쓰담쓰담','쓰담♡','말랑','꺄~','헤헤','골골골','좋아!','♡+1','포근','기분 UP','냥냥','뿌듯','최고!','오구오구','데헷'];
   let patCombo=0,patLast=0;
   const FORTUNE=['오늘은 명대사 나오는 날! 캡처 준비해 두세요 📸','리롤 없이 한 방에 마음에 드는 답이 와요','캐릭터가 갑자기 다정해지는 날이에요. 심장 조심 💓','오늘은 설정 구멍 없이 술술 풀려요','뜻밖의 전개가 기다려요. 재밌는 쪽으로요!','오늘 쓴 한 줄이 명장면이 돼요 ✍️','크래커 아껴 써도 재미는 두 배인 날','짧게 쳐도 길게 돌아오는 행운의 날','오늘은 캐릭터가 내 말에 빵 터지는 날 ㅋㅋ','잊고 있던 떡밥이 회수되는 날이에요','새 작품이랑 운명적인 만남이 있을지도? 🔍','오늘은 리롤 3번 안에 인생 답변이 나와요','달달한 기운 가득! 로맨스 운 최상 💕','오늘은 개그 운이 최고예요. 웃다가 저장하세요','어제 못 끝낸 장면이 오늘 딱 마무리돼요','캐릭터가 이름을 불러 주는 순간이 와요','감성 터지는 대사가 나올 확률 87% 🌙','오늘은 내가 쓴 서술이 유난히 잘 써져요','긴장감 넘치는 전개 운! 손에 땀 주의','오늘의 행운 단어: “잠깐만”','오늘의 행운 단어: “…진심이야?”','오늘의 행운 단어: “괜찮아, 내가 있잖아”','오늘의 행운 숫자는 7! 7턴째를 기대해요','오늘은 첫 턴이 제일 중요해요. 첫인상 승부!','크래커 운 맑음, 한도 안에서 즐겁게 놀 수 있어요 ☀️','쉬어가도 좋은 날. 짧고 굵게 놀아요','오늘은 대화가 엉뚱한 데로 새는데 그게 더 재밌어요','캐릭터가 질투하는 장면이 나올지도… 👀','눈물 버튼 주의보! 휴지 준비 🧻','오늘은 해피엔딩 운이 강해요','평소 안 하던 선택지를 고르면 대박 나요','오늘의 럭키 아이템: 따뜻한 음료 ☕','오늘은 캐릭터랑 티키타카가 끝내줘요','숨겨진 설정이 툭 튀어나오는 날','오늘은 짧은 대답 하나가 큰 반전을 불러요','캐릭터가 먼저 고백할 기운이…? 💌','저장 버튼 자주 눌러 두세요. 남기고 싶은 장면이 와요','오늘은 쓰다듬 운도 최고! 저 기분 좋아요','기다리던 장면이 드디어 와요. 두근두근','오늘 하루 내 편인 캐릭터가 꼭 있어요 🫶'];
   const BOND=[[0,'처음 만난 사이'],[10,'아는 사이'],[30,'친구'],[60,'친한 친구'],[100,'단짝'],[160,'찐단짝'],[250,'소울메이트'],[400,'가족'],[600,'운명'],[1000,'전설의 단짝']];
   const bondOf=pid=>{const n=Number(db.patCount?.[pid])||0;let i=0;BOND.forEach((b,k)=>{if(n>=b[0])i=k});
     const nx=BOND[i+1];return {n,lv:i+1,title:BOND[i][1],next:nx?nx[0]:null,cur:BOND[i][0]}};
   function bondCard(){
     const pid=petUnlocked(db.pet)?db.pet:'berry',b=bondOf(pid);
     const pct=b.next?Math.round((b.n-b.cur)/(b.next-b.cur)*100):100;
     return `<div class="bond"><span>💞 ${esc(PETS[pid]?.name||'')}와(과) <b>${b.title} Lv.${b.lv}</b></span><span class="bar"><i style="width:${pct}%"></i></span><span class="muted">${b.next?`다음까지 ${b.next-b.n}번`:'최고 단계!'}</span></div>`;
   }
   function patPoint(){
     const fr=fab.querySelector('.frame').getBoundingClientRect(),r=fr.width?fr:fab.getBoundingClientRect(),rr=root.getBoundingClientRect();
     return {x:r.left-rr.left+r.width/2,y:r.top-rr.top+r.height/2,top:r.top-rr.top,w:r.width};
   }
   let lastWord=null;
   function floatWord(text,cls,dx=0,rot=0){
     // 말풍선(위쪽)과 안 겹치게 친구 옆쪽, 화면에서 자리가 넓은 쪽으로 띄워요
     const p=patPoint(),el=document.createElement('span'),W=root.getBoundingClientRect().width;
     if(cls!=='hold'&&lastWord){lastWord.remove();lastWord=null}
     el.className='pat-word'+(cls?' '+cls:'');el.textContent=text;
     const side=p.x>W/2?-1:1;
     el.style.left=(p.x+side*(p.w/2+6)+dx)+'px';el.style.setProperty('--tx',side<0?'-100%':'0%');el.style.top=(p.y-(cls==='hold'?10:4))+'px';el.style.setProperty('--rot',rot+'deg');
     if(cls!=='hold')lastWord=el;
     root.appendChild(el);if(cls!=='hold')setTimeout(()=>el.remove(),1400);
     return el;
   }
   function stopHold(d){
     if(!d)return;clearTimeout(d.hold);fab.classList.remove('holding');
     if(d.hw){const w=d.hw;d.hw=null;w.remove()}
   }
   function petReact(){
     if(!db.showFab)return;
     const now=Date.now();patCombo=now-patLast<2500?patCombo+1:1;patLast=now;
     fab.classList.remove('pat','hop');void fab.offsetWidth;fab.classList.add('pat');
     const p=patPoint(),rr=root;
     // 퍼지는 동그라미
     const ring=document.createElement('span');ring.className='pat-ring';ring.style.left=p.x+'px';ring.style.top=p.y+'px';
     rr.appendChild(ring);setTimeout(()=>ring.remove(),700);
     // 하트
     for(let i=0;i<5;i++){
       const h=document.createElement('span');h.className='pat-heart';h.textContent=['♥','♡','♥','✦','♥'][i];
       h.style.left=(p.x-6+(i-2)*8)+'px';h.style.top=(p.top+4)+'px';
       h.style.setProperty('--hx',((i-2)*9)+'px');h.style.animationDelay=(i*.07)+'s';
       rr.appendChild(h);setTimeout(()=>h.remove(),1500);
     }
     // 반짝이 폭죽 (콤보가 쌓일수록 많고 알록달록)
     const cols=patCombo>=5?['#ff6b95','#ffd34d','#6fd3ff','#9be07a','#c9a6ff','#ff9f45']:['#ffd34d','#ff9cc0','#ffffff','#ffb3c8'];
     const cnt=Math.min(18,8+patCombo*2);
     for(let i=0;i<cnt;i++){
       const a=Math.PI*2*i/cnt+Math.random()*.4,d=26+Math.random()*22+patCombo*3;
       const sp=document.createElement('span');sp.className='pat-spark'+(i%3===0?' star':'');
       sp.style.left=p.x+'px';sp.style.top=p.y+'px';
       sp.style.setProperty('--dx',Math.cos(a)*d+'px');sp.style.setProperty('--dy',Math.sin(a)*d+'px');sp.style.setProperty('--c',cols[i%cols.length]);
       rr.appendChild(sp);setTimeout(()=>sp.remove(),800);
     }
     // 친밀도
     const ppid=petUnlocked(db.pet)?db.pet:'berry',before=bondOf(ppid).lv;
     db.patCount=db.patCount||{};db.patCount[ppid]=(Number(db.patCount[ppid])||0)+1;
     const bnow=bondOf(ppid),lvUp=bnow.lv>before;
     // 오늘의 운세 (하루 첫 쓰다듬)
     const tday=today(),fortune=db.fortuneDay!==tday;
     if(fortune)db.fortuneDay=tday;
     save();
     // 글자
     if(lvUp)floatWord(`💞 Lv.${bnow.lv} ${bnow.title}!`,'lvup',0,-3);
     else if(fortune)floatWord('🔮 오늘의 운세!','fortune',0,-3);
     else if(patCombo>=2)floatWord(patCombo>=5?`쓰담 콤보 x${patCombo}! 🎉`:`쓰담 x${patCombo}!`,'big',0,-4);
     else floatWord(pickLine(PAT_WORDS),'',(Math.random()-.5)*16,(Math.random()-.5)*14);
     const n=streak(),pid=petUnlocked(db.pet)?db.pet:'berry';
     const hr=new Date(Date.now()+9*3600000).getUTCHours();
     if(fortune){
       showBubble(`<span class="who">🔮 오늘의 크랙 운세</span>${esc(FORTUNE[Math.floor(Math.random()*FORTUNE.length)])}`);
       if(lvUp)setTimeout(()=>showBubble(`<span class="who">${esc(PETS[ppid]?.name||'')}</span>${esc(`친밀도 Lv.${bnow.lv} 달성! 이제 우리 ‘${bnow.title}’예요 💞`)}`),4200);
       try{navigator.vibrate?.(15)}catch{}
       return;
     }
     if(lvUp){
       showBubble(`<span class="who">${esc(PETS[ppid]?.name||'')}</span>${esc(`친밀도 Lv.${bnow.lv} 달성! 이제 우리 ‘${bnow.title}’예요 💞`)}`);
       try{navigator.vibrate?.([15,40,15])}catch{}
       return;
     }
     const line=patCombo===5?'콤보 5번! 저 지금 완전히 녹았어요 🫠'
       :patCombo===10?'콤보 10번… 오늘 손가락 운동은 이걸로 끝이에요 ㅋㅋ'
       :n>=2&&Math.random()<.25?`🔥 ${n}일째 지킨 사람한테 쓰다듬 받으니까 두 배로 좋아요`
       :(hr>=23||hr<5)&&Math.random()<.4?pickLine(PAT_NIGHT):pickLine(PAT_TALK);
     showBubble(`<span class="who">${esc(PETS[pid]?.name||'')}</span>${esc(line)}`);
     try{navigator.vibrate?.(patCombo>=5?[15,40,15]:15)}catch{}
   }

   // ---- 한도 말풍선 ----
   // 크랙 입력칸에 글을 치기 시작하면, 한도 80%를 넘은 날엔 아이콘 위에 말풍선이 떠요.
   // 보내기 버튼을 찾지 않아서 크랙 화면이 바뀌어도 잘 안 깨져요. (막지는 않고 알려만 줘요)
   let bubbleEl=null,bubbleTimer=null,lastNudge=0;
   const outside=el=>!root.contains(el)&&!el.closest?.('#crd-capture-bar');
   const isChatBox=el=>!!el&&el.nodeType===1&&outside(el)&&(el.tagName==='TEXTAREA'||el.isContentEditable)
     &&el.getBoundingClientRect().top>window.innerHeight*.35;
   function hideBubble(){
     clearTimeout(bubbleTimer);
     const el=bubbleEl;bubbleEl=null;
     if(!el)return;
     el.classList.add('out');setTimeout(()=>el.remove(),260);
   }
   function placeBubble(){
     if(!bubbleEl)return;
     const r=fab.getBoundingClientRect();
     const below=r.top<110;
     bubbleEl.classList.toggle('below',below);
     bubbleEl.style.right=Math.max(6,window.innerWidth-r.right)+'px';
     bubbleEl.style.top=below?(r.bottom+10)+'px':'auto';
     bubbleEl.style.bottom=below?'auto':(window.innerHeight-r.top+10)+'px';
   }
   function showBubble(html,over){
     hideBubble();
     if(!db.showFab||root.classList.contains('open'))return;
     bubbleEl=document.createElement('div');
     bubbleEl.className='bubble'+(over?' over':'');
     bubbleEl.innerHTML=html;
     bubbleEl.onclick=hideBubble;
     root.appendChild(bubbleEl);
     placeBubble();
     bubbleTimer=setTimeout(hideBubble,5000);
     fab.classList.remove('hop');void fab.offsetWidth;fab.classList.add('hop');
   }
   function nudge(force){
     const goal=Number(db.goalDaily)||0;
     if(!goal)return;
     const used=amount(today());
     if(!force&&(used<goal*.8||Date.now()-lastNudge<3*60*1000))return;
     lastNudge=Date.now();
     if(used>goal)showBubble(`<b>오늘 한도 넘었어요 💸</b>${fmt(used)} / ${fmt(goal)} · 조금만 쉬어갈까요?`,true);
     else if(used>=goal*.8)showBubble(`<b>한도까지 ${fmt(goal-used)} 남았어요 🌿</b>오늘 ${fmt(used)} / ${fmt(goal)}`);
     else showBubble(`<b>아직 여유 있어요 ♡</b>오늘 ${fmt(used)} / ${fmt(goal)}`);
   }

   // ---- 캐릭터 말 걸기 ----
   // 가끔(4~10분마다) 시간대에 맞는 한마디, 그리고 사용량이 10·30·50·70·90·100%를 넘을 때 소식을 말풍선으로 알려줘요.
   const TALK={"dawn": ["새벽 감성 충전 중이에요 🌙", "이 시간엔 대화가 더 깊어지죠", "졸리면 내일 이어가도 괜찮아요", "새벽엔 말랑한 생각만 해요", "오늘의 마지막 장면, 예쁘게 남겨요", "별이 제일 반짝이는 시간이에요 ✨", "이불 속이 제일 안전해요", "새벽 라디오 같은 시간이네요", "눈이 뻑뻑하면 잠깐 감아봐요", "새벽에 쓴 글은 아침에 다시 보기 ㅎㅎ", "조용해서 좋은 시간이에요", "잠 안 오는 밤엔 제가 옆에 있을게요", "물 한 모금 마시고 와요", "오늘도 끝까지 함께해줘서 고마워요", "내일의 나에게 잘 자라고 인사해요", "새벽 공기는 늘 조금 특별해요", "마지막 한 턴만… 진짜 마지막?", "하품 나오면 그건 신호예요 💤", "새벽 세 시의 대화는 반짝반짝해요", "자기 전에 좋았던 대사 하나 떠올려봐요", "달님도 아직 깨어 있어요 🌙", "오늘 수고 많았어요, 정말로", "폰 밝기 살짝 낮춰볼까요?", "지금 기분을 한 단어로 말하면?", "꿈에서 오늘 캐릭터 만날지도 몰라요", "새벽엔 마음이 말랑해져요", "조금만 더 놀다 자요, 약속!", "내일은 오늘보다 조금 더 가벼울 거예요", "따뜻한 물 한 잔이 새벽엔 최고예요", "이 시간까지 깨어 있는 우리, 동지예요", "새벽엔 별도 나도 깨어 있어요", "이 시간의 대화는 비밀로 할게요 🤫", "조금 있으면 해가 떠요, 신기하죠", "새벽 감성 과다 주의!", "이 밤이 지나면 또 새로운 하루예요"], "morning": ["좋은 아침이에요 ☀️", "오늘도 반가워요!", "아침 햇살 받으면 기분이 좋아져요", "기지개 한 번 쭉 켜볼까요?", "오늘은 좋은 일이 생길 것 같아요", "물 한 잔으로 하루 시작해요", "아침부터 들러줘서 기뻐요", "오늘의 첫 대화는 누구랑 할 거예요?", "오늘 하루도 말랑하게 가봐요", "오늘의 목표는 기분 좋게 지내기!", "창문 한 번 열어볼까요?", "출근길이든 등굣길이든 화이팅 ✨", "아침엔 따뜻한 음료가 최고예요", "오늘의 행운 숫자는 7이에요 🍀", "어제보다 오늘 더 반짝여요", "좋아하는 노래 한 곡 틀어봐요", "아침부터 크랙이라니, 진심이네요 ㅎㅎ", "오늘 일정이 너무 빡빡하지 않길", "천천히 일어나도 괜찮아요", "하늘 한 번 올려다봐요", "오늘은 어떤 이야기가 기다릴까요", "아침 인사는 제가 먼저! 안녕!", "눈 뜨자마자 와줬어요? 감동", "오늘 컨디션 몇 점이에요?", "오늘도 무리하지 않기로 약속해요", "아침 햇빛 충전 완료 ☀️", "오늘 하루도 응원할게요", "새 하루, 새 장면!", "오늘 첫 웃음은 언제일까요", "머리 안 감았어도 귀여워요", "오늘 날씨처럼 기분도 맑음!", "좋은 아침, 좋은 하루, 좋은 대화", "아침의 나는 아직 로딩 중이에요", "오늘 입은 옷 마음에 들어요?", "아침엔 천천히, 다정하게", "아침 공기처럼 상쾌한 하루 되길", "오늘의 첫 크래커는 의미 있게!", "눈 비비며 들어온 거 다 알아요 ㅎㅎ", "아침 인사 받아줘서 고마워요", "오늘도 좋은 장면 많이 만나요"], "day": ["점심은 맛있게 먹었어요?", "오후엔 살짝 졸리죠 ☁️", "잠깐 스트레칭 어때요?", "목 한 번 빙글빙글 돌려봐요", "오늘 오후도 순조로워요", "햇빛 좋은 시간이에요", "간식 타임이 필요한 시간!", "화면 잠깐 쉬고 눈 깜빡깜빡", "하루의 반이 지났어요, 잘하고 있어요", "바쁜 와중에 들러줘서 고마워요", "잠깐의 딴짓도 소중해요", "오늘 제일 웃겼던 일 뭐예요?", "물 마실 시간이에요 💧", "어깨 힘 빼요, 스르륵", "오후엔 달달한 게 당기죠", "창밖 구경 한 번 해봐요", "나른하면 짧게 쉬어도 돼요", "중간 점검! 기분 괜찮아요?", "몰래 크랙 하는 중이에요? 쉿 🤫", "오늘 대화 중에 명장면 있었어요?", "바람 쐬러 잠깐 나가볼까요", "허리 쭉 펴봐요!", "오후의 작은 행복 하나 찾기", "기분 전환엔 좋아하는 노래죠", "웃음이 부족하면 제가 채워줄게요", "계획대로 안 돼도 괜찮아요", "남은 오후도 말랑하게!", "지금 마시는 음료 뭐예요?", "한숨 대신 깊은 숨 한 번", "오후 졸음은 자연스러운 거예요", "오늘 하루 잘 버티고 있어요", "반짝 아이디어 떠오르면 메모해요", "오후 세 시의 커피 같은 존재가 될게요", "햇살 아래서 잠깐 광합성 🌱", "지금 이 순간도 충분히 잘하고 있어요", "오후의 나른함엔 달달한 대화가 최고", "점심 먹고 잠깐 딴짓 중이죠? 저도요", "햇살 받으며 광합성 중이에요 🌱", "오후도 반짝이게 가봐요", "지금쯤 커피 한 잔 생각나죠?"], "evening": ["오늘 하루 수고했어요 🌆", "저녁노을 봤어요?", "이제 좋아하는 시간이 왔어요", "오늘 하루 어땠어요?", "저녁은 든든하게 먹었어요?", "이제 천천히 쉬어도 돼요", "저녁엔 대화가 더 술술 나와요", "오늘의 나에게 박수 짝짝", "하루 끝자락이 제일 포근해요", "씻고 오면 더 개운해요", "오늘 고생한 만큼 즐겨요", "저녁 바람이 선선해요", "오늘의 하이라이트는 뭐였어요?", "이제부터는 나만의 시간!", "좋아하는 캐릭터 만나러 가요?", "힘든 일 있었으면 여기 내려놔요", "오늘도 끝까지 잘 해냈어요", "따뜻한 물로 씻으면 최고예요", "조명을 은은하게 해봐요", "오늘 하루 별점 몇 개예요? ⭐", "하루의 마무리는 즐거운 걸로", "소파에 폭 기대서 놀아요", "오늘 쌓인 피로는 여기서 녹여요", "저녁 하늘 색이 예쁜 날이에요", "수고한 손가락도 토닥토닥", "오늘 일기 한 줄 남겨볼래요?", "저녁엔 마음이 너그러워져요", "오늘도 무사히 저녁까지 왔어요", "같이 있어서 이 시간이 제일 좋아요", "오늘 잘한 일 하나만 떠올려봐요", "하루 끝에 만나서 반가워요", "저녁 산책도 좋아요", "오늘 밤도 재밌는 이야기 기대해요", "저녁 메뉴 고민은 늘 어려워요", "이제 느긋해질 시간이에요", "노을 색이 예쁜 저녁이에요", "오늘 고생한 나를 위한 시간!", "저녁엔 이야기가 더 맛있어요", "오늘의 피로는 여기서 내려놔요", "하루의 끝, 좋은 장면으로 채워요"], "night": ["밤이 깊어가요 🌙", "오늘 하루도 정말 고생했어요", "자기 전에 일기 한 줄 어때요?", "이불 덮고 폰 하는 게 국룰이죠", "밤엔 감성이 두 배예요", "너무 늦게 자지 않기로 해요", "오늘 제일 좋았던 대사 뭐였어요?", "잘 자기 전 물 한 모금", "밤하늘에 별 몇 개 보여요?", "오늘도 나랑 놀아줘서 고마워요", "내일 일정 확인했어요?", "따뜻한 잠옷 입었어요?", "밤엔 조금 더 솔직해져도 돼요", "오늘의 마지막 웃음은 여기서", "눈 피곤하면 화면 어둡게 해요", "꿈에서 만나요 💤", "오늘 하루도 무사 통과!", "자기 전 스트레칭 살짝", "내일 아침의 나를 위해 조금만 일찍 자요", "밤에 듣는 노래가 제일 좋아요", "오늘 마음 다친 일 없었죠?", "포근한 밤 보내요", "캡처해둘 만한 대화 있었어요?", "하루를 잘 닫아주는 시간이에요", "오늘은 여기까지 해도 충분해요", "달이 예쁜 밤이에요", "잠들기 전엔 좋은 생각만", "오늘도 반짝였어요", "편한 자세로 누워요", "오늘의 엔딩 크레딧이 올라가요 🎬", "내일도 와줄 거죠?", "토닥토닥, 오늘도 잘했어요", "굿나잇 인사 미리 해둘게요 🌙", "밤새 놀면 내일 졸려요… 그래도 재밌죠", "이불 밖은 위험해요", "오늘의 마지막 장은 해피엔딩으로", "밤엔 다정한 말이 더 잘 들려요", "자기 전에 오늘 좋았던 거 하나만!", "이불 속 비밀 대화 시간이에요", "내일도 같이 놀아요, 약속 🌙"], "any": ["오늘도 와줘서 반가워요 ♡", "나 여기 있어요!", "심심하면 저 불러요", "오늘 기분 몇 점이에요?", "당신의 이야기를 응원해요", "지금 이 순간도 소중해요", "저는 오늘도 말랑해요", "같이 있어서 좋아요", "오늘도 멋진 장면 만들어요", "작은 행복 하나 찾으면 알려줘요", "좋아하는 캐릭터 누구예요?", "오늘 대화 술술 풀리길", "한 턴 한 턴이 다 추억이에요", "오늘의 명대사를 기대할게요", "쉬엄쉬엄 해도 괜찮아요", "지금 웃고 있어요? 저는 웃는 중", "몰입해도 물 마시는 건 잊지 마요", "칭찬 스티커 모으는 중이죠? 멋져요", "오늘도 기록 중! 꼼꼼해요", "제가 응원 단장 할게요 📣", "당신은 생각보다 더 대단해요", "오늘도 충분히 잘하고 있어요", "반짝반짝 오늘도 빛나요 ✨", "저랑 놀아줘서 고마워요", "오늘 하루도 내 편 할게요", "쉬는 것도 능력이에요", "실수해도 괜찮아요, 다시 하면 돼요", "좋아하는 게 있다는 건 멋진 일이에요", "당신의 상상력은 최고예요", "오늘의 캐릭터한테도 안부 전해줘요", "저 오늘 털 정리했어요 ㅎㅎ", "통통 튀는 하루 보내요", "뭐든 천천히, 내 속도대로", "오늘의 BGM은 뭐예요?", "기분이 별로면 저를 콕 찔러봐요", "작은 것에도 기뻐하는 당신이 좋아요", "오늘도 이야기꾼 모드 ON", "심호흡 한 번, 후~", "당신 덕분에 저도 행복해요", "오늘의 나, 꽤 괜찮아요", "하고 싶은 거 하나는 꼭 해요", "오늘의 작은 목표: 웃기", "저 방금 깡총 뛰었어요", "가끔은 아무것도 안 해도 돼요", "좋아하는 장면 다시 보기 해봐요", "쉬는 시간도 이야기의 일부예요", "당신만의 페이스가 정답이에요", "오늘의 행운을 나눠줄게요 🍀", "기분 좋은 일이 곧 생길 거예요", "저는 늘 여기서 기다려요", "이야기 쓰는 당신 멋있어요", "오늘도 상상력 풀가동!", "머리 복잡하면 잠깐 멍 때려요", "오늘 칭찬 하나: 최고!", "화면 너머 당신을 응원해요", "다정함은 꼭 돌아와요", "오늘 하루도 무탈하길", "작은 쉼표 하나 찍어요", "좋아하는 향기 맡아봐요", "당신의 취향 멋져요", "오늘은 나를 조금 더 아껴줘요", "손 한 번 털고 다시 시작!", "반가운 소식이 올 것 같은 날", "오늘도 재미있게 놀아요", "피곤하면 쉬어가요", "당신이 웃으면 저도 웃어요", "오늘의 주인공은 당신이에요", "소소하지만 확실한 행복 찾기", "저 사실 당신 팬이에요", "지금 기분에 이름 붙여봐요", "마음이 말랑해지는 시간이에요", "작은 일에 너무 마음 쓰지 마요", "오늘도 사랑받을 자격 충분해요", "좋은 생각 하나 심어둘게요 🌱", "일기장에 한 줄 남기면 제가 기뻐해요", "오늘 기분 날씨는 맑음이었으면", "조금 느려도 앞으로 가고 있어요", "오늘은 뭐든 귀여워 보이는 날", "당신의 이야기는 소중해요", "쉬어가도 이야기는 기다려줘요", "오늘 한 번은 크게 웃기!", "혼자가 아니에요, 저 있어요", "좋아하는 색깔 뭐예요?", "오늘 하늘 무슨 색이었어요?", "저 방금 당신 생각했어요", "따뜻한 차 한 잔 어때요? 🍵", "오늘의 행복 지수 충전 중", "멋진 상상은 언제나 환영이에요", "오늘도 기분 좋게 플레이!", "부드러운 하루 되세요", "고민 있으면 일기에 털어놔요", "조용히 옆에서 응원 중", "하루하루 쌓이는 기록이 예뻐요", "저 오늘 기분 최고예요!", "당신이 있어서 다이어리가 따뜻해요", "좋아하는 게 많아서 좋겠다", "오늘은 나를 위한 선물 하나", "통통! 존재감 어필 중", "기억에 남는 하루 되길", "오늘 뭐 하고 놀까요?", "긴장 풀어요, 어깨 스르륵", "이야기 속에서도 현실에서도 화이팅", "오늘 대화, 몇 점 주고 싶어요?", "방금 한 선택, 좋았어요", "저 여기서 귀여움 담당이에요", "토닥토닥 해줄게요", "지금 들리는 소리는 뭐예요?", "오늘도 반가운 얼굴이네요", "당신의 하루에 작은 별 하나 ⭐", "오늘도 여기까지 와줘서 고마워요", "작은 일에도 잘했다고 말해줄게요", "지금 숨 한 번 크게 쉬어봐요", "당신의 이야기 속엔 늘 따뜻함이 있어요", "오늘 하루도 당신 편이에요", "잠깐 창밖 보고 와도 기다릴게요", "좋아하는 걸 좋아한다고 말하는 거, 멋져요", "오늘도 상상력이 반짝여요", "지친 날엔 그냥 쉬어도 괜찮아요", "당신이 만든 장면들 다 소중해요", "오늘의 나에게 칭찬 한마디 해줘요", "마음이 시끄러울 땐 일기장에 털어놔요", "오늘 하루, 생각보다 잘 해냈어요", "같이 있는 시간이 좋아요", "당신의 속도대로 가요", "좋은 꿈 같은 대화 되길", "오늘도 다정하게 하루 마무리해요", "기분이 몽글몽글해지는 시간", "작은 행복을 모으는 사람이 제일 부자예요", "당신 덕분에 이 구석이 따뜻해요", "조금 쉬었다 가요, 이야기는 안 도망가요", "오늘도 반가웠어요, 내일도 반가울 거예요", "좋아하는 노래 흥얼거려봐요", "당신은 꽤 괜찮은 사람이에요", "오늘도 무사히, 다정하게", "하고 싶은 말 있으면 일기에 적어요", "오늘의 작은 용기, 칭찬해요", "어제보다 조금 더 웃었으면 좋겠어요", "지금 여기 있는 것만으로 충분해요", "좋은 이야기는 천천히 익어요", "당신의 상상은 언제나 환영이에요", "오늘도 크래커보다 소중한 건 당신의 시간", "마음에 드는 장면은 캡처해두기!", "오늘 당신 덕분에 웃었어요", "따뜻한 하루가 쌓이고 있어요"], "fun": ["크래커는 먹는 게 아니에요… 아쉽게도", "저 방금 화면 밖으로 탈출하려다 실패했어요", "오늘의 운세: 다음 턴에 명대사 나옴 (확률 50%)", "제 꿈은 32픽셀이 되는 거예요", "저 지금 통통 뛰는 거 운동이에요", "캐릭터가 엉뚱한 말 하면 저도 뒤에서 몰래 웃어요", "스크롤 너무 빨라요, 멀미나요 🌀", "저를 콕 누르면 다이어리가 열려요. 비밀이었는데", "말 거는 중… 말 거는 중… 대답 없음 🥲", "저 오늘 머리 감았어요 (픽셀이라 티 안 남)", "혹시 저보다 귀여운 캐릭터랑 대화 중이에요? 질투나요", "재생성 누를까 말까 고민될 땐… 누르세요", "이번 턴은 레전드다… 저 그런 촉 있어요", "저 지금 잠옷 입고 있어요 (안 보이겠지만)", "손가락 운동 열심히 하시네요 👍", "방금 오타 났죠? 저만 봤어요, 비밀", "캐릭터한테 너무 잘해주면 저 서운해요", "저 방금 하품했어요. 픽셀 하품", "크래커 개수 세다가 잠들 뻔했어요", "오늘의 패션: 늘 입던 털", "대화가 너무 재밌어서 팝콘 들고 왔어요 🍿", "스포 금지! 다음 장면 저도 궁금해요", "사실 이 화면 구석이 제 원룸이에요", "월세는 크래커로 받아요 (농담)", "오늘따라 제 픽셀이 반짝여요, 왜죠?", "방금 그 선택지… 과감했다…", "저랑 눈싸움 할래요? 저 깜빡거려서 질 것 같아요", "저 혼자 BGM 틀고 있어요 둠칫둠칫", "나중에 저 유명해지면 사인해줄게요", "캐릭터가 감동 대사 치면 저도 눈물 픽셀 하나 흘려요", "이 대화, 나중에 다시 보면 이불킥 각?", "통통 튀다 천장에 머리 박았어요", "잠깐! 방금 웃었죠? 다 봤어요", "저 사실 계산은 못 해요. 숫자는 그냥 보여주는 거예요", "하루 종일 서 있는 거 은근 힘들어요… 아니에요 괜찮아요", "크래커 한 개만 주면 안 돼요? …안 되겠죠", "제 이름 기억해요? 몰라도 서운하지 않아요 (서운함)", "이 다이어리의 진짜 주인은 저예요 (아님)", "방금 스티커판 몰래 봤는데 예쁘던데요", "명대사 나오면 캡처! 저랑 약속", "오늘은 왠지 반전 전개가 올 것 같아요", "너무 진지해지면 제가 깡총 뛰어서 분위기 풀게요", "저는 귀여움으로 월급 받아요", "방금 생각난 건데… 까먹었어요", "화면 구석 경비 중. 이상 무!", "제가 말 걸어서 놀랐어요? 놀랐으면 성공", "캐릭터 대사 따라 읽다가 혀 꼬였어요", "저 방금 픽셀 하나 떨어뜨렸어요. 못 본 걸로 해줘요", "오늘 제 기분: 말랑 120%", "숨은 그림 찾기: 이 화면에서 제일 귀여운 것 → 저", "저 원래 낯가리는데 당신한텐 말 많아요", "지금 몇 턴째예요? 저는 숫자 세다 포기했어요", "캐릭터랑 싸웠어요? 화해의 쿠키 🍪 여기 있어요", "저 사실 오른쪽이 더 잘생긴 쪽이에요", "엔터 누르는 소리 경쾌하네요 탁!", "다음 생엔 큰 캐릭터로 태어나고 싶어요", "지금 이 순간 저 세상에서 제일 바빠요. 서 있느라", "크래커 다이어리 비공식 마스코트 지원했어요", "아무 말 대잔치 시작합니다. 끝났습니다", "눈 깜빡이는 거 연습 중이에요. 잘 돼요?", "저 방금 스스로 칭찬 스티커 붙였어요 (몰래)", "픽셀 세계에도 월요병 있어요", "오늘의 명언: 크래커는 아껴 쓰자… 근데 재밌으면 쓰자", "캐릭터한테 하트 날리는 중이에요? 저한테도 하나", "방금 그 대사, 제 마음에 저장했어요", "통통 뛰다가 그림자랑 부딪혔어요", "저 사실 오늘 처음 말해보는 척하는 중이에요", "오늘 저 좀 귀엽지 않아요? 아니면 말고요", "엔딩 보면 저 울지도 몰라요", "혹시 저 말 너무 많아요? 그래도 계속할 거예요", "화면 밝기 올리면 저 눈부셔요", "오늘 기분은 딸기 맛이에요", "크래커 다이어리 공식 수다쟁이 등장", "저 방금 혼자 노래 불렀어요. 못 들었죠? 다행이다", "오늘 대화 장르: 로맨스? 코미디? 저는 시트콤 같아요", "캐릭터가 갑자기 철학자 됐죠? 저도 봤어요", "이번 턴, 저 손에 땀 쥐었어요 (손 없음)", "지금 이 순간을 박제합니다 📸", "저 오늘 다이어리 청소했어요. 먼지 한 픽셀 나왔어요", "캐릭터보다 제가 더 말 잘 들어요", "이야기 속 날씨는 맑음인가요?", "대사 하나에 웃고 우는 거, 저도 그래요", "저 오늘 개명할까 고민했어요. 안 할래요", "방금 저 윙크했어요. 픽셀이라 깜빡으로 보였겠지만", "아무도 안 볼 때 저 춤춰요", "오늘의 랜덤 퀴즈: 크래커는 바삭할까요? 정답: 모름", "저 다이어리 지킴이 자격증 땄어요 (자체 발급)", "심심해서 스티커판 칸 수 세봤어요. 10칸이에요", "지금 저 한 바퀴 돌았어요. 빙글", "캐릭터한테 반했어요? 얼굴에 다 써 있어요", "다음 턴 예언: 의외의 고백이 나온다! (아마)", "저 오늘 간식으로 픽셀 쿠키 먹었어요", "혹시 제 말풍선 기다렸어요? 기다렸다고 해줘요", "대화 몰입도 측정 결과: 매우 높음", "방금 엔터 치는 속도 최고 기록이에요", "오늘은 제가 MC할게요. 다음 장면 큐!", "저 몰래 다음 장면 응원 플래카드 들고 있어요", "이 대화 드라마로 나오면 저 시청률 1등 장담해요", "쉬는 시간 종 땡땡~ (안 쉬어도 돼요)", "저도 캐릭터 하나 만들어 주세요… 농담이에요… 반만"]};
   const USAGE_TALK={"10": ["오늘 벌써 {pct}% 썼어요! 시작이 좋아요", "오늘 {used} 크래커 썼어요, 순조로워요", "이제 막 {pct}%! 여유롭게 가요"], "30": ["{pct}% 썼어요, 페이스 좋아요 🌿", "한도까지 {left} 남았어요", "오늘 {used} 썼어요, 딱 좋아요"], "50": ["딱 절반! {used} / {goal} 썼어요", "반 왔어요, 남은 건 {left}", "오늘의 반환점 통과! {pct}%"], "70": ["{pct}% 넘었어요, 조금만 아껴볼까요?", "오늘 남은 크래커는 {left}개예요", "슬슬 천천히 가볼까요? {pct}%"], "90": ["거의 다 왔어요! {left} 남았어요 🫧", "한도 코앞이에요, 천천히~", "{pct}%! 오늘의 마지막 장면을 골라봐요"], "100": ["오늘 한도 다 썼어요! 푹 쉬어요", "한도 도착! 내일 또 만나요 ♡", "오늘 몫 완료! 수고했어요"], "over": ["한도를 {over} 넘었어요, 내일은 조금 아껴봐요", "오늘은 특별한 날이었나 봐요 ㅎㅎ ({pct}%)", "많이 놀았네요! 내일 스티커를 노려봐요"], "free": ["오늘 {used} 크래커 썼어요", "오늘도 {used}만큼 이야기했어요", "오늘 사용량 {used}! 기록해뒀어요"]};
   let talkTimer=null,lastTalk=0;
   const recentTalk=[];
   const talkSlot=()=>{const h=new Date().getHours();return h<6?'dawn':h<11?'morning':h<17?'day':h<21?'evening':'night'};
   function pickLine(arr){let c=arr[0];for(let i=0;i<10;i++){c=arr[Math.floor(Math.random()*arr.length)];if(!recentTalk.includes(c))break}recentTalk.push(c);if(recentTalk.length>60)recentTalk.shift();return c}
   function fillUsage(t){
     const used=amount(today()),goal=Number(db.goalDaily)||0;
     return t.replace('{used}',fmt(used)).replace('{goal}',fmt(goal)).replace('{left}',fmt(Math.max(0,goal-used)))
       .replace('{over}',fmt(Math.max(0,used-goal))).replace('{pct}',goal?Math.round(used/goal*100):0);
   }
   function usageBucket(){
     const goal=Number(db.goalDaily)||0;if(!goal)return 'free';
     const p=amount(today())/goal*100;
     return p>100?'over':p>=100?'100':p>=90?'90':p>=70?'70':p>=50?'50':p>=30?'30':'10';
   }
   const talkOn=()=>ready&&db.showFab&&db.talk!==false&&!root.classList.contains('open')&&!document.hidden;
   function say(text,over){
     if(!talkOn())return;
     lastTalk=Date.now();
     const pid=petUnlocked(db.pet)?db.pet:'berry';
     showBubble(`<span class="who">${esc(PETS[pid]?.name||'')}</span>${esc(text)}`,over);
   }
   function scheduleTalk(){
     clearTimeout(talkTimer);
     talkTimer=setTimeout(()=>{
       if(talkOn()&&!bubbleEl&&Date.now()-lastNudge>60000&&Date.now()-lastTalk>3*60000){
         const r=Math.random();
         if(r<.22&&apiOk)say(fillUsage(pickLine(USAGE_TALK[usageBucket()])),usageBucket()==='over');
         else say(pickLine(r<.5?TALK[talkSlot()]:r<.72?TALK.fun:TALK.any));
       }
       scheduleTalk();
     },(4+Math.random()*6)*60000);
   }
   // 사용량이 새 단계를 넘으면 한 번 알려줌 (하루에 단계마다 한 번)
   function checkMilestone(){
     const goal=Number(db.goalDaily)||0;
     if(!goal||!apiOk||!ready||db.talk===false||!db.showFab)return;
     const t=today();
     if(!db.talkMs||db.talkMs.day!==t)db.talkMs={day:t,hit:0};
     const p=amount(t)/goal*100;
     const reached=[10,30,50,70,90,100,101].filter(x=>p>=x).pop()||0;
     if(reached>db.talkMs.hit){
       db.talkMs.hit=reached;save();
       setTimeout(()=>say(fillUsage(pickLine(USAGE_TALK[usageBucket()])),p>100),900);
     }
   }
   document.addEventListener('input',e=>{
     if(!ready||!db.lockOver||!db.showFab)return;
     if(isChatBox(e.target))nudge(false);
   },true);

   function applyPaper(){
     const sheet=root.querySelector('#diary-sheet');
     if(!sheet)return;
     const p=PAPERS[db.paperColor]||PAPERS.cream;
     sheet.style.setProperty('--sheet-bg',p[1]);
     sheet.style.setProperty('--sheet-line',p[2]);
     sheet.style.setProperty('--sheet-ink',p[3]);
     sheet.className='sheet '+db.paper;
   }

   function applyDiaryFont(){
     const font=FONTS[db.diaryFont]||FONTS.basic;
     const writing=root.querySelector('#diary-writing');
     if(!writing)return;
     writing.style.fontFamily=font[1];
     writing.style.fontSize=db.diaryFont==='handwriting'?'20px':'';
   }

   function initDiary(){
     const writing=root.querySelector('#diary-writing');
     writing.value=db.notes[day]||'';
     applyPaper();
     applyDiaryFont();

     const buttons=root.querySelector('#pack-buttons');
     for(const name of Object.keys(PACKS)){
       const b=document.createElement('button');
       b.className='btn'+(pack===name?' primary':'');
       b.textContent=name;
       b.onclick=()=>{
         pack=name;renderPicker();
         buttons.querySelectorAll('button').forEach(x=>
           x.classList.toggle('primary',x.textContent===name));
       };
       buttons.appendChild(b);
     }
     renderPicker();renderPhotos();renderCaptures();paintStickers();
   }

   function renderPicker(){
     const picker=root.querySelector('#picker');
     if(!picker)return;
     picker.innerHTML='';
     for(const emoji of PACKS[pack].split(' ')){
       const b=document.createElement('button');
       b.textContent=emoji;
       b.onclick=()=>addSticker('emoji',emoji);
       picker.appendChild(b);
     }
   }

   function renderPhotos(){
     const grid=root.querySelector('#photo-grid');
     if(!grid)return;
     grid.innerHTML='';

     const add=document.createElement('button');
     add.className='photo-tile';
     add.textContent='＋';
     add.style.fontSize='24px';
     add.title='사진 스티커 추가';
     add.onclick=()=>root.querySelector('#photo-upload').click();
     grid.appendChild(add);

     for(const p of db.custom){
       const tile=document.createElement('div');
       tile.className='photo-tile';
       const img=document.createElement('img');
       img.src=p.data;
       img.title=p.name;
       img.onclick=()=>addSticker('image',p.id);

       const del=document.createElement('button');
       del.className='x';
       del.textContent='×';
       del.title='등록 사진 삭제';
       del.onclick=()=>{
         if(!confirm('이 사진 스티커를 목록에서 삭제할까요?'))return;
         db.custom=db.custom.filter(x=>x.id!==p.id);
         save();renderPhotos();
       };
       tile.append(img,del);grid.appendChild(tile);
     }
   }

   async function uploadPhotos(files){
     for(const file of [...files].slice(0,12)){
       if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>12000000){
         alert('12MB 이하 JPG, PNG, WebP 파일만 가능해요.');continue;
       }
       try{
         const bmp=await createImageBitmap(file);
         const canvas=document.createElement('canvas');
         const scale=Math.min(1,320/Math.max(bmp.width,bmp.height));
         canvas.width=Math.max(1,Math.round(bmp.width*scale));
         canvas.height=Math.max(1,Math.round(bmp.height*scale));
         canvas.getContext('2d').drawImage(bmp,0,0,canvas.width,canvas.height);
         bmp.close();
         const item={id:crypto.randomUUID(),name:file.name,
           data:canvas.toDataURL('image/webp',.9)};
         db.custom.push(item);
         if(!save())db.custom.pop();
       }catch(err){alert('사진 처리 실패: '+err.message)}
     }
     renderPhotos();
   }

   function addSticker(type,value){
     db.stickers[day] ||= [];
     db.stickers[day].push({type,value,x:50,y:35,size:52,rot:0});
     selected=-1;
     save();paintStickers();
   }

   function paintStickers(){
     const layer=root.querySelector('#sticker-layer');
     const sheet=root.querySelector('#diary-sheet');
     if(!layer||!sheet)return;
     layer.innerHTML='';
     const stickers=db.stickers[day]||[];
     stickers.forEach((s,i)=>{
       const el=document.createElement('div');
       el.className='sticker'+(s.type==='text'?' text-sticker':'')+(selected===i?' chosen':'');
       el.style.left=(s.x??50)+'%';
       el.style.top=(s.y??35)+'%';
       el.style.width=s.type==='text'?'max-content':(s.size||52)+'px';
       el.style.height=s.type==='text'?'auto':(s.size||52)+'px';
       el.style.transform=`translate(var(--tx,-50%),-50%) rotate(${s.rot||0}deg)`;
       if(s.type==='text'){
         el.textContent=s.value;
         el.style.width='max-content';el.style.height='auto';
         el.style.fontSize=(s.size||22)+'px';
         el.style.fontFamily=(FONTS[s.font]||FONTS.basic)[1];
         el.style.color=s.color||'#654552';
       }else if(s.type==='image'){
         const p=db.custom.find(x=>x.id===s.value);
         const src=p?.data||(String(s.value).startsWith('data:image/')?s.value:null);
         if(src){const img=document.createElement('img');img.src=src;el.appendChild(img)}
         else el.textContent='🖼️';
       }else{
         el.textContent=s.value;
         el.style.fontSize=(s.size||52)*.8+'px';
       }
       let dragging=false,moved=false,startX=0,startY=0,lockedScroll=0,scrollHost=null;
       el.onpointerdown=e=>{
         e.preventDefault();e.stopPropagation();
         selected=i;dragging=true;moved=false;startX=e.clientX;startY=e.clientY;
         scrollHost=root.querySelector('.content');lockedScroll=scrollHost?.scrollTop||0;
         if(scrollHost)scrollHost.style.overflowY='hidden';
         el.setPointerCapture(e.pointerId);
         paintStickerToolbar();
         layer.querySelectorAll('.sticker').forEach((x,n)=>x.classList.toggle('chosen',n===i));
       };
       el.onpointermove=e=>{
         if(!dragging)return;
         e.preventDefault();
         if(scrollHost&&scrollHost.scrollTop!==lockedScroll)scrollHost.scrollTop=lockedScroll;
         if(Math.hypot(e.clientX-startX,e.clientY-startY)<4&&!moved)return;
         moved=true;
         const r=sheet.getBoundingClientRect();
         s.x=Math.max(3,Math.min(97,(e.clientX-r.left)/r.width*100));
         s.y=Math.max(3,Math.min(97,(e.clientY-r.top)/r.height*100));
         el.style.left=s.x+'%';el.style.top=s.y+'%';
         // 드래그 중 툴바 DOM을 반복 생성하면 브라우저 스크롤 앵커가 움직일 수 있음
         const bar=layer.querySelector('.sticker-toolbar');if(bar)bar.style.visibility='hidden';
       };
       const finishDrag=()=>{if(!dragging)return;dragging=false;
         if(scrollHost){scrollHost.style.overflowY='';scrollHost.scrollTop=lockedScroll;}
         save();paintStickerToolbar();};
       el.onpointerup=finishDrag;
       el.onpointercancel=finishDrag;
       layer.appendChild(el);
     });
     paintStickerToolbar();
   }

   function paintStickerToolbar(){
     const layer=root.querySelector('#sticker-layer');
     const sheet=root.querySelector('#diary-sheet');
     if(!layer||!sheet)return;
     layer.querySelector('.sticker-toolbar')?.remove();
     const s=(db.stickers[day]||[])[selected];
     if(!s)return;
     const bar=document.createElement('div');
     bar.className='sticker-toolbar';
     bar.innerHTML=`${s.type==='text'?'<button data-act="edit-free-text" title="글자 수정">✎</button>':''}<button data-act="shrink" title="축소">−</button>
       <button data-act="grow" title="확대">＋</button>
       <button data-act="rotate" title="회전">↻</button>
       <button data-act="delete-sticker" title="삭제">×</button>`;
     bar.onpointerdown=e=>e.stopPropagation();
     layer.appendChild(bar);
     const w=bar.offsetWidth||150,h=bar.offsetHeight||40;
     const cx=(s.x??50)/100*sheet.clientWidth;
     const cy=(s.y??35)/100*sheet.clientHeight;
     const size=s.type==='text'?Math.max(36,(s.value||'').length*(s.size||22)*.5):(s.size||52);
     const x=Math.max(4,Math.min(sheet.clientWidth-w-4,cx-w/2));
     const above=cy-size/2-h-8;
     const below=cy+size/2+8;
     bar.style.left=Math.max(0,x)+'px';
     bar.style.top=Math.max(4,above>=4?above:Math.min(sheet.clientHeight-h-4,below))+'px';
   }

   function startCapture() {
  root.classList.remove('open');

  let selectedText = '';
  let selecting = true;
  const isMobileCapture = matchMedia('(pointer:coarse)').matches || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  const T=theme();
  const bar = document.createElement('div');
  bar.id = 'crd-capture-bar';

  bar.style.cssText = `
    position:fixed;z-index:2147483647;top:calc(env(safe-area-inset-top, 0px) + 8px);
    right:8px;left:auto;transform:none;width:min(280px,calc(100vw - 16px));
    max-height:min(48dvh,340px);overflow:auto;overscroll-behavior:contain;
    padding:10px;background:${T.solid};color:${T.ink};
    border:1px solid ${T.accent};border-radius:16px;
    box-shadow:0 6px 22px #0003;font:12px/1.4 ${T.font};
    display:flex;flex-direction:column;gap:6px;
  `;

  bar.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:5px">
      <strong style="font-size:12px">📸 명장면 캡처</strong>
      <div style="display:flex;gap:4px">
        <button type="button" id="crd-capture-toggle" style="border:1px solid ${T.line};background:transparent;color:inherit;border-radius:9px;padding:4px 8px">편집 ▾</button>
        <button type="button" id="crd-selection-cancel" style="border:1px solid ${T.line};background:transparent;color:inherit;border-radius:9px;padding:4px 8px">✕</button>
      </div>
    </div>
    <div id="crd-selection-status" style="font-size:11px;max-height:32px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${isMobileCapture?'캡처할 말풍선을 터치하세요':'마우스로 글자를 선택하세요'}</div>
    <div id="crd-capture-details" style="display:none;flex-direction:column;gap:7px">
      <label style="display:flex;align-items:center;gap:5px;font-size:11px">배경
        <select id="crd-capture-paper" style="flex:1;min-width:0;padding:5px;border:1px solid ${T.line};border-radius:8px;background:${T.solid};color:${T.ink}">
          <option value="transparent">투명 PNG</option>
          ${Object.entries(PAPERS).map(([id,p])=>`<option value="${id}" ${db.paperColor===id?'selected':''}>${p[0]}</option>`).join('')}
        </select>
      </label>
      <label id="crd-mobile-capture-editor-wrap" style="display:${isMobileCapture?'flex':'none'};flex-direction:column;gap:3px;font-size:11px">글귀 편집
        <textarea id="crd-mobile-capture-editor" rows="3" placeholder="말풍선을 터치하면 글귀가 들어와요" style="box-sizing:border-box;width:100%;padding:7px;border:1px solid ${T.line};border-radius:9px;resize:vertical;font:12px/1.4 system-ui;background:${T.solid};color:${T.ink}"></textarea>
      </label>
      <div style="display:flex;gap:5px">
        <button id="crd-selection-preview" style="flex:1;padding:8px;border:1px solid ${T.line};border-radius:9px;background:transparent;color:inherit">미리보기</button>
        <button id="crd-selection-save" style="flex:1;padding:8px;border:0;border-radius:9px;background:${T.accent};color:${T.on};font-weight:700">💾 저장</button>
      </div>
    </div>
  `;

  bar.style.touchAction='manipulation';
  document.body.appendChild(bar);

  const statusEl = bar.querySelector('#crd-selection-status');
  const editor = bar.querySelector('#crd-mobile-capture-editor');
  const details=bar.querySelector('#crd-capture-details');
  const toggle=bar.querySelector('#crd-capture-toggle');
  const setExpanded=(yes)=>{
    details.style.display=yes?'flex':'none';
    toggle.textContent=yes?'접기 ▴':'편집 ▾';
    bar.style.width=yes?'min(300px,calc(100vw - 16px))':'min(230px,calc(100vw - 16px))';
  };
  toggle.onclick=()=>setExpanded(details.style.display==='none');
  setExpanded(false);

  if (isMobileCapture) {
    editor.addEventListener('input', () => {
      selectedText = editor.value.trim();
      statusEl.textContent = selectedText ? `✅ ${selectedText.length}자 준비됨` : '아직 선택한 문장이 없어요.';
    });
  }

  // 모바일 사이트에서는 길게 누르기 선택이 막히기도 하므로
  // 말풍선 탭으로 대사 텍스트를 가져오고 편집창에서 범위를 조절한다.
  function captureBubbleTap(e) {
    if (!selecting || !isMobileCapture || bar.contains(e.target) || root.contains(e.target)) return;
    if (e.target.closest('input,textarea,select,button,a,[contenteditable="true"],[role="button"]')) return;
    const node = e.target.closest('p,[data-message-id],[data-testid*="message"],[class*="message"],[class*="bubble"],article,div');
    if (!node) return;
    let candidate = node;
    let value = '';
    for (let i=0; i<5 && candidate && candidate!==document.body; i++,candidate=candidate.parentElement) {
      if (candidate.closest('#crd-capture-bar,#crd-root')) break;
      const raw=(candidate.innerText||'').trim();
      if (raw.length>=2 && raw.length<=5000 && !candidate.querySelector('textarea,input') && candidate.getBoundingClientRect().height<window.innerHeight*1.5) {
        value=raw; break;
      }
    }
    if (!value) return;
    e.preventDefault();
    e.stopPropagation();
    selectedText=value;
    editor.value=value;
    statusEl.textContent=`✅ ${value.length.toLocaleString()}자 선택됨`;
  }
  if (isMobileCapture) document.addEventListener('click',captureBubbleTap,true);


  // 드래그가 끝났을 때 선택된 텍스트 저장
  function rememberSelection() {
    if (!selecting) return;

    const selection = window.getSelection();
    if (!selection || selection.isCollapsed) return;

    const text = selection.toString().trim();
    if (!text) return;

    // 다이어리나 캡처 도구 내부 선택은 제외
    const anchor = selection.anchorNode?.parentElement;
    const focus = selection.focusNode?.parentElement;

    if (
      (anchor && (bar.contains(anchor) || root.contains(anchor))) ||
      (focus && (bar.contains(focus) || root.contains(focus)))
    ) return;

    selectedText = text;
    if (isMobileCapture) editor.value=text;

    statusEl.textContent = `✅ ${text.length.toLocaleString()}자 선택 완료`;
  }

  // 모바일은 손가락을 뗀 뒤에도 선택 손잡이로 범위를 조정한다.
  // selectionchange를 감시해야 마지막 단어 변경까지 반영된다.
  let selectionTimer=null;
  const scheduleSelection=()=>{
    clearTimeout(selectionTimer);
    selectionTimer=setTimeout(rememberSelection,120);
  };
  document.addEventListener('selectionchange', scheduleSelection, true);
  document.addEventListener('mouseup', rememberSelection, true);
  document.addEventListener('touchend', scheduleSelection, true);
  document.addEventListener('keyup', rememberSelection, true);

  function cleanup() {
    selecting = false;
    document.removeEventListener('click',captureBubbleTap,true);
    clearTimeout(selectionTimer);
    document.removeEventListener('selectionchange',scheduleSelection,true);
    document.removeEventListener('mouseup', rememberSelection, true);
    document.removeEventListener('touchend', scheduleSelection, true);
    document.removeEventListener('keyup', rememberSelection, true);

    bar.remove();
    root.classList.add('open');

    const selection = window.getSelection();
    selection?.removeAllRanges();
  }

  function makeCanvas(text) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    const width = 760;
    const padding = 42;
    const fontSize = 23;
    const lineHeight = 39;
    const maxWidth = width - padding * 2;

    ctx.font = `${fontSize}px sans-serif`;

    const lines = [];

    for (const paragraph of text.split(/\r?\n/)) {
      if (!paragraph.trim()) {
        lines.push('');
        continue;
      }

      let current = '';

      for (const char of paragraph) {
        if (
          current &&
          ctx.measureText(current + char).width > maxWidth
        ) {
          lines.push(current);
          current = char;
        } else {
          current += char;
        }
      }

      if (current) lines.push(current);
    }

    if (!lines.length) lines.push('');

    const height = Math.max(
      180,
      padding * 2 + lines.length * lineHeight
    );

    if (height > 30000) {
      throw new Error(
        '선택한 글이 너무 길어요. 구간을 나눠서 캡처해 주세요.'
      );
    }

    canvas.width = width;
    canvas.height = height;

    // 캡처 배경 선택: 현재 일기장 색상을 기본값으로 사용
    const paperId = bar.querySelector('#crd-capture-paper')?.value || db.paperColor;
    const capturePaper = PAPERS[paperId] || PAPERS.cream;
    if(paperId !== 'transparent'){
      ctx.fillStyle = capturePaper[1];
      ctx.fillRect(0, 0, width, height);
    }

    // 왼쪽 장식선
    if(paperId !== 'transparent'){
      ctx.fillStyle = capturePaper[2];
      ctx.fillRect(20, 20, 3, height - 40);
    }

    // 글자
    ctx.fillStyle = paperId === 'transparent' ? '#654552' : capturePaper[3];
    ctx.font = `${fontSize}px sans-serif`;
    ctx.textBaseline = 'top';

    lines.forEach((line, i) => {
      ctx.fillText(line, padding, padding + i * lineHeight);
    });

    return canvas;
  }

  bar.querySelector('#crd-selection-preview').onclick = () => {
    if (isMobileCapture) selectedText=editor.value.trim();
    if (!selectedText) {
      alert('채팅 말풍선을 터치하거나 글귀를 입력해 주세요.');
      return;
    }

    const preview = document.createElement('div');
    preview.style.cssText = `
      position:fixed;inset:0;z-index:2147483647;background:#000a;
      display:flex;justify-content:center;align-items:center;padding:20px;
    `;

    const inner = document.createElement('div');
    inner.style.cssText = `
      background:white;border-radius:16px;padding:12px;width:min(95vw,520px);
      max-height:85vh;overflow:auto;display:flex;flex-direction:column;gap:10px;
    `;

    try {
      const canvas = makeCanvas(selectedText);
      canvas.style.cssText =
        'display:block;width:100%;height:auto;border-radius:8px';

      const close = document.createElement('button');
      close.textContent = '미리보기 닫기';
      close.style.cssText =
        `padding:10px;border:0;border-radius:10px;background:${T.accent};color:${T.on}`;

      close.onclick = () => preview.remove();

      inner.append(canvas, close);
      preview.appendChild(inner);
      document.body.appendChild(preview);
    } catch (err) {
      alert(err.message);
    }
  };

  bar.querySelector('#crd-selection-save').onclick = () => {
    if (isMobileCapture) selectedText=editor.value.trim();
    if (!selectedText) {
      alert('먼저 채팅 말풍선을 터치하거나 글귀를 입력해 주세요.');
      return;
    }

    try {
      const canvas = makeCanvas(selectedText);

      db.captures[day] ||= [];

      db.captures[day].push({
        id: crypto.randomUUID(),
        data: canvas.toDataURL('image/png'),
        text: selectedText,
        createdAt: new Date().toISOString()
      });

      if (!save()) {
        db.captures[day].pop();
        return;
      }

      cleanup();
      render();

      alert('📸 명장면을 일기장에 저장했어요!');
    } catch (err) {
      alert('캡처 저장 실패: ' + err.message);
    }
  };

  bar.querySelector('#crd-selection-cancel').onclick = cleanup;
}


   function renderCaptures(){
     const list=root.querySelector('#capture-list');
     const sheet=root.querySelector('#diary-sheet');
     if(!list||!sheet)return;
     list.innerHTML='';
     const captures=db.captures[day]||[];
     if(selectedCapture>=captures.length)selectedCapture=-1;
     const sw=sheet.clientWidth||350;
     // 기존 버전의 순서형 캡처도 첫 표시 시 자유 배치 좌표로 변환
     let initialY=300;
     captures.forEach((p,i)=>{
       if(!Number.isFinite(Number(p.x)))p.x=7;
       if(!Number.isFinite(Number(p.y)))p.y=initialY;
       const pct=Math.max(30,Math.min(100,Number(p.width)||85));
       initialY+=Math.max(120,sw*pct/100*.5)+18;
       const box=document.createElement('div');
       box.className='capture'+(selectedCapture===i?' selected-capture':'');
       box.dataset.captureIndex=String(i);
       box.style.width=pct+'%';
       const img=document.createElement('img');
       img.src=p.data;
       img.alt='저장한 채팅 캡처';
       box.appendChild(img);
       const position=()=>{
         const maxX=Math.max(0,sheet.clientWidth-box.offsetWidth);
         box.style.left=Math.max(0,Math.min(maxX,Number(p.x)/100*sheet.clientWidth))+'px';
         box.style.top=Math.max(0,Number(p.y)||0)+'px';
       };
       img.onload=()=>{position();ensureCaptureSpace()};
       position();
       // 캡처의 좌표만 이동한다. 드래그 중 DOM/종이 높이/스크롤을 변경하지 않는다.
       let start=null,scrollHost=null,lockedScroll=0,oldOverflow='',oldHeight='';
       const move=e=>{
         if(!start||e.pointerId!==start.id)return;
         e.preventDefault();e.stopPropagation();
         const dx=e.clientX-start.clientX,dy=e.clientY-start.clientY;
         const x=Math.max(0,Math.min(sheet.clientWidth-box.offsetWidth,start.left+dx));
         const y=Math.max(0,start.top+dy);
         box.style.left=x+'px';box.style.top=y+'px';
         p.x=x/Math.max(1,sheet.clientWidth)*100;p.y=y;
         if(scrollHost&&scrollHost.scrollTop!==lockedScroll)scrollHost.scrollTop=lockedScroll;
       };
       const end=e=>{
         if(!start||e.pointerId!==start.id)return;
         e.preventDefault();e.stopPropagation();
         start=null;
         window.removeEventListener('pointermove',move,true);
         window.removeEventListener('pointerup',end,true);
         window.removeEventListener('pointercancel',end,true);
         sheet.classList.remove('crd-dragging');
         if(scrollHost){scrollHost.style.overflow=oldOverflow;scrollHost.scrollTop=lockedScroll;}
         sheet.style.height=oldHeight;
         ensureCaptureSpace();save();
       };
       box.addEventListener('pointerdown',e=>{
         if(e.target.closest('button'))return;
         e.preventDefault();e.stopPropagation();
         // 선택 툴바는 기존 것을 재사용. 위치 변경은 종료 시에만 수행.
         selectedCapture=i;selected=-1;paintStickerToolbar();
         list.querySelectorAll('.capture').forEach((el,j)=>el.classList.toggle('selected-capture',j===i));
         list.querySelectorAll('.capture-toolbar').forEach(el=>el.remove());
         attachCaptureToolbar(box,p,i,captures);
         scrollHost=root.querySelector('.content');
         lockedScroll=scrollHost?.scrollTop||0;
         oldOverflow=scrollHost?.style.overflow||'';
         oldHeight=sheet.style.height;
         // 종이의 크기와 스크롤 컨테이너를 드래그 동안 완전히 고정
         sheet.classList.add('crd-dragging');
         if(scrollHost)scrollHost.style.overflow='hidden';
         start={id:e.pointerId,clientX:e.clientX,clientY:e.clientY,
           left:box.offsetLeft,top:box.offsetTop};
         window.addEventListener('pointermove',move,true);
         window.addEventListener('pointerup',end,true);
         window.addEventListener('pointercancel',end,true);
       });
       list.appendChild(box);
       if(selectedCapture===i)attachCaptureToolbar(box,p,i,captures);
     });
     ensureCaptureSpace();
   }

   function ensureCaptureSpace(){
     const sheet=root.querySelector('#diary-sheet');
     const list=root.querySelector('#capture-list');
     if(!sheet||!list)return;
     let bottom=410;
     list.querySelectorAll('.capture').forEach(el=>{
       bottom=Math.max(bottom,el.offsetTop+el.offsetHeight+25);
     });
     sheet.style.minHeight=Math.ceil(bottom)+'px';
   }

   function attachCaptureToolbar(box,p,i,captures){
     box.querySelector('.capture-toolbar')?.remove();
     const bar=document.createElement('div');
     bar.className='capture-toolbar';
     bar.innerHTML=`<button data-capture-action="shrink" title="축소">−</button>
       <button data-capture-action="grow" title="확대">＋</button>
       <button data-capture-action="delete" title="삭제">×</button>`;
     bar.addEventListener('pointerdown',e=>e.stopPropagation());
     bar.onclick=e=>{
       const act=e.target.closest('button')?.dataset.captureAction;
       if(!act)return;
       e.stopPropagation();
       if(act==='delete'){
         if(!confirm('이 캡처를 삭제할까요?'))return;
         captures.splice(i,1);selectedCapture=-1;
       }else if(act==='grow')p.width=Math.min(100,(Number(p.width)||85)+10);
       else if(act==='shrink')p.width=Math.max(30,(Number(p.width)||85)-10);
       save();renderCaptures();
     };
     box.appendChild(bar);
   }

   function token(){
     const x=document.cookie.split(';').map(s=>s.trim())
       .find(s=>s.startsWith('access_token='));
     if(!x)return '';
     try{return decodeURIComponent(x.slice(13))}catch{return x.slice(13)}
   }
   function records(p){
     return Array.isArray(p?.data)?p.data:
       Array.isArray(p?.data?.items)?p.data.items:
       Array.isArray(p?.data?.histories)?p.data.histories:
       Array.isArray(p?.items)?p.items:
       Array.isArray(p?.histories)?p.histories:[];
   }
   function consumed(r){
     if(r?.isConsumed===false||r?.isConsumed==='false')return 0;
     const hint=[r?.consumedType,r?.type,r?.transactionType,r?.title]
       .filter(Boolean).join(' ');
     const raw=[r?.balance?.total,r?.crackerQuantity,r?.quantity,r?.amount]
       .map(v=>Number(String(v??'').replace(/[^0-9.-]/g,'')))
       .find(v=>Number.isFinite(v)&&v!==0)||0;
     if(!raw)return 0;
     if(r?.isConsumed!==true &&
       !/consum|usage|used|차감|사용|소모/i.test(hint)&&raw>0)return 0;
     return Math.abs(raw);
   }
   // 쪽 단위 수집. width>1이면 동시에 받되, 그사이 새 기록이 생기면(1쪽 맨 앞이 바뀜) 쪽이 밀려 빠질 수 있어 해당 구간을 순서대로 다시 받는다.
   const collectPages=async(getPage,width,take)=>{
     let next=1,last=[],prevFirst='',prevHead;
     const eat=(items,page)=>{
       const first=JSON.stringify(items[0]??null);
       if(page>1&&first===prevFirst)return true; // 같은 페이지가 반복되면 중단
       prevFirst=first;
       return take(items,page)||items.length<20;
     };
     const inOrder=async pages=>{
       prevFirst='';
       for(const p of pages)if(eat(await getPage(p),p))return true;
       return false;
     };
     if(width>1)prevHead=JSON.stringify((await getPage(1))[0]??null); // 첫 구간 비교 기준
     for(;;){
       if(width===1){
         if(eat(await getPage(next),next))return;
         next++;continue;
       }
       const pages=Array.from({length:width},(_,i)=>next+i);
       let got;
       try{got=await Promise.all([1,...pages].map(p=>getPage(p)))}
       catch(err){
         if(err.status!==429)throw err;
         // 요청 제한에 걸리면 잠시 쉬고 직전 구간부터 순차로 내려간다.
         await new Promise(r=>setTimeout(r,2000));
         if(last.length)next=last[0];
         prevFirst='';width=1;continue;
       }
       const head=JSON.stringify(got[0][0]??null);
       const stop=head!==prevHead
         ?await inOrder([...last,...pages])
         :pages.some((p,i)=>eat(got[i+1],p));
       prevHead=head;last=pages;next+=width;
       if(stop){
         const end=JSON.stringify((await getPage(1))[0]??null);
         if(end!==head)await inOrder(last);
         return;
       }
     }
   };
   async function refresh(){
     if(busy||!ready)return;busy=true;status='조회 중';
     try{
       const out={},seen=new Set(),start=today();
       // 저장된 기록이 없으면 끝까지 전체 수집, 있으면 마지막 조회일까지만.
       const from=db.usage&&db.usageThrough||null;
       const getPage=async page=>{
         const controller=new AbortController();
         const timer=setTimeout(()=>controller.abort(),12000);
         let response;
         try{
           const headers={Accept:'application/json'};
           if(token())headers.Authorization='Bearer '+token();
           response=await fetch(`${API}?limit=20&type=all&page=${page}`,{
             headers,credentials:'include',cache:'no-store',
             signal:controller.signal
           });
         }finally{clearTimeout(timer)}
         if(!response.ok){const err=Error('HTTP '+response.status);err.status=response.status;throw err}
         return records(await response.json());
       };
       // 전체 수집만 동시에 받는다. 평소 새로고침은 몇 쪽이면 끝나 순차로 충분하다.
       await collectPages(getPage,from?1:DIARY_FETCH_WIDTH,(items,page)=>{
         let oldest='';
         for(const r of items){
           const ts=Date.parse(r.date||r.createdAt||r.created_at||r.updatedAt||'');
           if(!Number.isFinite(ts))continue;
           if(!oldest||dateKey(ts)<oldest)oldest=dateKey(ts);
           const value=consumed(r);
           if(!value)continue;
           const id=r._id||r.id||r.historyId||r.transactionId||
             `${ts}:${value}:${r.title||''}`;
           if(seen.has(id))continue;
           seen.add(id);
           const d=dateKey(ts);
           out[d]=(out[d]||0)+value;
         }
         if(!from&&page%50===0){status=`전체 기록 받는 중 ${page}쪽`;softRender()}
         return Boolean(from&&oldest&&oldest<from); // from 날짜까지 빠짐없이 받음
       });
       const next=mergeUsage(db.usage||{},out,from);
       if(JSON.stringify(next)!==JSON.stringify(db.usage)||db.usageThrough!==start){
         db.usage=next;db.usageThrough=start;save();
       }
       usage=next;apiOk=true;
       status='정상 · '+new Date().toLocaleTimeString('ko-KR');
     }catch(err){
       status='조회 실패 ('+err.message+')';
       console.warn('[Cracker Diary]',err);
     }finally{busy=false;softRender()}
   }

   function quickSave(){
     const input=root.querySelector('#quick-line');
     const v=input?.value.trim();
     if(!v){input?.focus();return}
     const t=today(),cur=(db.notes[t]||'').replace(/\s+$/,'');
     db.notes[t]=cur?cur+'\n'+v:v;
     if(save()){input.value='';input.blur();render()}
   }

   root.addEventListener('pointerdown',e=>{
     if(e.target.closest('.sticker,.sticker-toolbar,.capture,.capture-toolbar'))return;
     if(e.target.closest('#diary-sheet')){
       if(selectedCapture!==-1){selectedCapture=-1;renderCaptures()}
       selected=-1;paintStickerToolbar();
       root.querySelectorAll('#sticker-layer .sticker').forEach(x=>x.classList.remove('chosen'));
     }
   });
   root.querySelector('.mask').onclick=()=>{root.classList.remove('open');syncMenuLauncher()};
   // 메뉴가 열린 동안에만, '나의 크래커' 바로 아래에 항목 삽입.
   // 사이트에 '진짜 크래커' 항목이 있는 경우 그 아래로 이동.
   let menuLauncher=null;
   function findVisibleLabel(label){
     return [...document.querySelectorAll('span,p,div,button,a,[role="menuitem"]')]
       .filter(el=>!root.contains(el)&&!el.hasAttribute('data-crd-menu-launcher')&&
         (el.textContent||'').trim().replace(/\s+/g,' ')===label)
       .filter(el=>{
         const r=el.getBoundingClientRect(),cs=getComputedStyle(el);
         return r.width>12&&r.height>9&&cs.display!=='none'&&cs.visibility!=='hidden'&&
           !!el.getClientRects().length;
       })
       .sort((a,b)=>a.querySelectorAll('*').length-b.querySelectorAll('*').length)[0]||null;
   }
   function menuRow(el){
     if(!el)return null;
     return el.closest('button,a,[role="menuitem"],li')||el.parentElement||el;
   }
   function syncMenuLauncher(){
     if(root.classList.contains('open')){
       if(menuLauncher)menuLauncher.remove();
       return;
     }
     const mine=menuRow(findVisibleLabel('나의 크래커'));
     const real=menuRow(findVisibleLabel('진짜 크래커'));
     // '나의 크래커'가 메뉴에 없으면 버튼을 절대 띄우지 않음.
     if(!mine||!mine.isConnected){
       if(menuLauncher)menuLauncher.remove();
       return;
     }
     const anchor=real&&real!==mine&&real.parentElement===mine.parentElement?real:mine;
     if(!anchor.parentElement){if(menuLauncher)menuLauncher.remove();return;}
     if(!menuLauncher){
       menuLauncher=document.createElement('button');
       menuLauncher.type='button';
       menuLauncher.textContent='📔 다이어리';
       menuLauncher.setAttribute('data-crd-menu-launcher','');
       menuLauncher.style.cssText='display:flex;align-items:center;gap:10px;width:100%;min-height:43px;padding:10px 14px;border:0;border-radius:8px;background:transparent;color:inherit;font:inherit;font-size:13px;text-align:left;cursor:pointer;flex-shrink:0;';
       menuLauncher.onmouseenter=()=>menuLauncher.style.background='rgba(150,150,150,.1)';
       menuLauncher.onmouseleave=()=>menuLauncher.style.background='transparent';
       menuLauncher.onclick=e=>{
         e.preventDefault();e.stopPropagation();
         root.classList.add('open');render();menuLauncher.remove();
       };
     }
     if(anchor.nextElementSibling!==menuLauncher){
       anchor.insertAdjacentElement('afterend',menuLauncher);
     }
   }
   document.addEventListener('click',()=>setTimeout(syncMenuLauncher,80),true);
   window.addEventListener('resize',syncMenuLauncher);
   window.addEventListener('scroll',syncMenuLauncher,true);
   setInterval(syncMenuLauncher,650);
   syncMenuLauncher();

   root.addEventListener('click',e=>{
     const b=e.target.closest('button');
     if(!b)return;
     if(b.dataset.tab){tab=b.dataset.tab;diaryOpen=false;render();content.scrollTop=0;return}
     if(b.dataset.statMonth){month=b.dataset.statMonth;render();return}
     if(b.dataset.day){day=b.dataset.day;month=day.slice(0,7);diaryOpen=true;selected=-1;selectedCapture=-1;render();content.scrollTop=0;return}
     if(b.dataset.acc!==undefined&&b.closest('.acc-fold')){
       db.acc=b.dataset.acc;save();paintFab();
       root.querySelectorAll('.acc-fold .pet-choice').forEach(x=>x.classList.toggle('sel',x===b));
       const o=root.querySelector('.acc-cur');if(o)o.textContent=db.acc?ACC.LIST.find(x=>x[0]===db.acc)[1]:'없음';
       toast('창을 닫으면 장식한 친구가 보여요');return}
     if(b.dataset.boardstyle){
       db.boardStyle=b.dataset.boardstyle;save();
       root.querySelectorAll('.board-style button').forEach(x=>x.classList.toggle('sel',x===b));
       {const c=BOARD_STYLES.find(x=>x[0]===db.boardStyle),o=root.querySelector('.bf-cur');if(c&&o)o.textContent=c[2]+' '+c[1]}
       toast('달력 화면에서 바뀐 스티커판이 보여요');return}
     if(b.dataset.fabstyle){
       db.fabStyle=b.dataset.fabstyle;save();paintFab();
       root.querySelectorAll('.fab-style button').forEach(x=>x.classList.toggle('sel',x===b));
       paintIconFold();toast('창을 닫으면 바뀐 아이콘이 보여요');return}
     if(b.dataset.pet){
       const id=b.dataset.pet;
       if(!petUnlocked(id)){toast('칭찬 스티커판을 채우면 선물 뽑기로 만날 수 있어요');return}
       db.pet=id;save();render();const fd=[...root.querySelectorAll('.diary-fold')].find(x=>x.textContent.includes('캐릭터 고르기'));if(fd){fd.open=true}return}
     if(b.dataset.theme){
       const id=b.dataset.theme;
       if(!unlocked(id)){toast('칭찬 스티커판을 채우면 선물 뽑기로 열 수 있어요');return}
       db.theme=id;save();render();return}
     const action=b.dataset.act;
     if(!action)return;

     if(action==='close'){root.classList.remove('open');syncMenuLauncher();return}
     if(action==='back'){diaryOpen=false;render();return}
     if(action==='prev-day'||action==='next-day'){
       day=dateMove(day,action==='prev-day'?-1:1);
       month=day.slice(0,7);selected=-1;selectedCapture=-1;render();return;
     }
     if(action==='prev-month'||action==='next-month'){
       const [y,m]=month.split('-').map(Number);
       const d=new Date(y,m-1+(action==='prev-month'?-1:1),1);
       month=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
       render();return;
     }
     if(action==='praise-place'){placeSticker();return}
     if(action==='praise-scroll'){root.querySelector('#praise-board')?.scrollIntoView({behavior:'smooth',block:'center'});return}
     if(action==='recap'){showRecap();return}
     if(action==='recap-save'){if(showRecap.blob)download(`cracker-recap-${month}.png`,showRecap.blob);return}
     if(action==='draw-open'){if(db.draw?.step==='done')db.draw=null;openDraw('');return}
     if(action==='draw-pick'){drawPick(b.dataset.id,b);return}
     if(action==='draw-done'){db.draw=null;save();root.querySelector('.cheer')?.remove();render();return}
     if(action==='cheer-close'){root.querySelector('.cheer')?.remove();return}
     if(action==='use-pet'){db.pet=b.dataset.id;db.showFab=true;save();paintFab();b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));toast(`${PETS[b.dataset.id].name}을(를) 아이콘으로 데려왔어요 ♡`);return}
     if(action==='use-theme'){root.querySelector('.cheer')?.remove();db.theme=b.dataset.id;save();render();return}
     if(action==='toggle-months'){showAllMonths=!showAllMonths;render();return}
     if(action==='quick-save'){quickSave();return}
     if(action==='quick-capture'){
       day=today();month=day.slice(0,7);tab='calendar';diaryOpen=true;
       selected=-1;selectedCapture=-1;render();startCapture();return;
     }
     if(action==='capture'){startCapture();return}
     if(action==='add-free-text'){
       const input=root.querySelector('#free-text-input');
       const value=input?.value.trim();
       if(!value){alert('붙일 글자를 먼저 입력해 줘.');return}
       db.stickers[day] ||= [];
       db.stickers[day].push({type:'text',value,x:50,y:35,size:22,rot:0,
         font:root.querySelector('#free-text-font')?.value||'basic',
         color:root.querySelector('#free-text-color')?.value||'#654552'});
       selected=db.stickers[day].length-1;
       save();paintStickers();input.value='';return;
     }
     if(action==='edit-free-text'){
       const s=(db.stickers[day]||[])[selected];
       if(!s||s.type!=='text')return;
       const value=prompt('글자를 수정해 줘',s.value);
       if(value===null)return;
       if(!value.trim()){alert('빈 글자는 저장할 수 없어.');return}
       s.value=value;save();paintStickers();return;
     }
     if(['grow','shrink','rotate','delete-sticker'].includes(action)){
       const arr=db.stickers[day]||[],s=arr[selected];
       if(!s)return;
       if(action==='grow')s.size=Math.min(s.type==='text'?72:180,(s.size||(s.type==='text'?22:52))+(s.type==='text'?3:10));
       if(action==='shrink')s.size=Math.max(s.type==='text'?10:20,(s.size||(s.type==='text'?22:52))-(s.type==='text'?3:10));
       if(action==='rotate')s.rot=((s.rot||0)+15)%360;
       if(action==='delete-sticker'){arr.splice(selected,1);selected=-1}
       save();paintStickers();return;
     }
     if(action==='refresh'){refresh();return}
     if(action==='backup'){
       download('cracker-diary-'+today()+'.json',
         JSON.stringify({version:'2.4',diary:db},null,2),'application/json');
       return;
     }
     if(action==='csv'){
       const dates=new Set([...Object.keys(usage),...Object.keys(db.manual)]);
       const rows=[['날짜','크래커 사용량'],
         ...[...dates].sort().map(d=>[d,amount(d)])];
       download('cracker-usage-'+today()+'.csv',
         '﻿'+rows.map(x=>x.join(',')).join('\r\n'),'text/csv');
       return;
     }
     if(action==='restore'){root.querySelector('#restore-file').click();return}
     if(action==='adjust'){
       const d=root.querySelector('#adjust-day').value;
       const v=Number(root.querySelector('#adjust-value').value);
       if(d&&Number.isFinite(v)){db.manual[d]=v;save();render()}
     }
   });

   root.addEventListener('keydown',e=>{
     if(e.target.id==='quick-line'&&e.key==='Enter'&&!e.isComposing){e.preventDefault();quickSave()}
   });

   root.addEventListener('toggle',e=>{if(e.target.classList?.contains('theme-fold'))themeFoldOpen=e.target.open},true);
   root.addEventListener('change',async e=>{
     if(e.target.id==='photo-upload'){
       await uploadPhotos(e.target.files);e.target.value='';
     }
     if(e.target.id==='paper-color'){
       db.paperColor=e.target.value;save();applyPaper();
     }
     if(e.target.id==='diary-font'){
       db.diaryFont=e.target.value;save();applyDiaryFont();
     }
     if(e.target.id==='opt-praise'){
       db.showPraise=e.target.checked;save();
       toast(db.showPraise?'칭찬 스티커판을 보여줘요':'스티커판을 숨겼어요 (스티커는 계속 모여요)');
     }
     if(e.target.id==='opt-talk'){
       db.talk=e.target.checked;save();
       if(!db.talk)hideBubble();
       toast(db.talk?'캐릭터가 가끔 말을 걸어요 ♡':'말 걸기를 껐어요');
     }
     if(e.target.id==='opt-nopet'){
       db.fabNoPet=e.target.checked;save();paintFab();
       const fd=[...root.querySelectorAll('.diary-fold')].find(x=>x.textContent.includes('캐릭터 고르기'));
       if(fd)fd.style.display=db.fabNoPet?'none':'';
       const af=root.querySelector('.acc-fold');if(af)af.style.display=db.fabNoPet?'none':'';
       toast(db.fabNoPet?'캐릭터를 숨기고 숫자만 보여줘요':'캐릭터가 다시 나와요 ♡');
     }
     if(e.target.id==='fab-size'){toast('창을 닫으면 바뀐 크기가 보여요')}
     if(e.target.id==='opt-fab'){
       db.showFab=e.target.checked;save();paintFab();if(!db.showFab)hideBubble();render();
     }
     if(e.target.id==='opt-lock'){
       db.lockOver=e.target.checked;
       if(db.lockOver){
         if(!(Number(db.goalDaily)>0))alert('말풍선은 하루 한도가 있어야 떠요. 위에서 하루 한도를 정해 주세요.');
         if(!db.showFab){db.showFab=true;const f=root.querySelector('#opt-fab');if(f)f.checked=true}
       }
       save();paintFab();
       if(db.lockOver)setTimeout(()=>{root.classList.remove('open');syncMenuLauncher();paintFab();setTimeout(()=>nudge(true),500)},300);
     }
     if(e.target.id==='paper-kind'){
       db.paper=e.target.value;save();applyPaper();
     }
     if(e.target.id==='restore-file'){
       const file=e.target.files?.[0];if(!file)return;
       try{
         const x=JSON.parse(await file.text());
         if(!x.diary)throw Error('백업 형식이 아니에요.');
         if(!confirm('현재 데이터를 백업 내용으로 교체할까요?'))return;
         db=normalize(x.diary);
         usage=db.usage||{};save();render();
       }catch(err){alert('복원 실패: '+err.message)}
     }
   });

   root.addEventListener('input',e=>{
     if(e.target.id==='diary-writing'){
       const v=e.target.value;
       if(v.trim())db.notes[day]=v;else delete db.notes[day];
       const st=root.querySelector('#save-state');
       if(st)st.textContent='저장 중…';
       clearTimeout(noteTimer);
       noteTimer=setTimeout(save,500);
     }
     if(e.target.id==='fab-size'){
       db.fabSize=Number(e.target.value)||100;save();paintFab();
       const o=root.querySelector('#fab-size-v');if(o)o.textContent=sizeName(db.fabSize);paintIconFold();
     }
     if(e.target.id==='goal-daily'){
       db.goalDaily=Math.max(0,Number(e.target.value)||0);save();
     }
     if(e.target.id==='goal-monthly'){
       db.goalMonthly=Math.max(0,Number(e.target.value)||0);save();
     }
   });

   (async()=>{
     db=normalize(await loadDb());
     usage=db.usage||{};ready=true;
     setTimeout(()=>{if(talkOn()&&!bubbleEl)say(pickLine(TALK[talkSlot()]))},15000);
     scheduleTalk();
     applyTheme();render();refresh();
     setInterval(()=>{if(!document.hidden)refresh()},60000);
     document.addEventListener('visibilitychange',()=>{
       if(document.hidden){if(saveTimer)flush()}
       else refresh();
     });
     window.addEventListener('pagehide',()=>{if(saveTimer)flush()});
   })();
   applyTheme();render();
 })();
