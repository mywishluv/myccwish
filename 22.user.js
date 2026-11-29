// ==UserScript==
// @name         반짝카메라 로그 캡처
// @namespace    https://crack.wrtn.ai/
// @author       muz
// @updateURL    https://raw.githubusercontent.com/mywishluv/myccwish/main/star_camera.user.js
// @downloadURL  https://raw.githubusercontent.com/mywishluv/myccwish/main/star_camera.user.js
// @version      5.1.6
// @description  크랙 채팅을 이름을 바꾼 예쁜 소설 원고 이미지로 저장 · 문단 콕콕 고르기 · 형광펜·밑줄·스티커 · 테마 18종·내 색·창 테두리 · 폰·PC 지원
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MTIgNTEyIj4gPGRlZnM+IDxsaW5lYXJHcmFkaWVudCBpZD0iYmciIHgxPSIwIiB5MT0iMCIgeDI9IjEiIHkyPSIxIj4gPHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjRkY4REJBIi8+PHN0b3Agb2Zmc2V0PSIuNTUiIHN0b3AtY29sb3I9IiNDNzdERkYiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiM3QzZDRjIiLz4gPC9saW5lYXJHcmFkaWVudD4gPHJhZGlhbEdyYWRpZW50IGlkPSJnbG93IiBjeD0iLjMiIGN5PSIuMiIgcj0iLjgiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI2ZmZiIgc3RvcC1vcGFjaXR5PSIuNDUiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiNmZmYiIHN0b3Atb3BhY2l0eT0iMCIvPjwvcmFkaWFsR3JhZGllbnQ+IDxsaW5lYXJHcmFkaWVudCBpZD0ic3RhciIgeDE9IjAiIHkxPSIwIiB4Mj0iMCIgeTI9IjEiPjxzdG9wIG9mZnNldD0iMCIgc3RvcC1jb2xvcj0iI0ZGRTI3QSIvPjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0ZGQjAyMCIvPjwvbGluZWFyR3JhZGllbnQ+IDwvZGVmcz4gPHJlY3Qgd2lkdGg9IjUxMiIgaGVpZ2h0PSI1MTIiIHJ4PSIxMTYiIGZpbGw9InVybCgjYmcpIi8+IDxyZWN0IHdpZHRoPSI1MTIiIGhlaWdodD0iNTEyIiByeD0iMTE2IiBmaWxsPSJ1cmwoI2dsb3cpIi8+IDxwYXRoIGQ9Ik0xMTIgMTg2YTQyIDQyIDAgMCAxIDQyLTQyaDMwbDIyLTMwaDEwMGwyMiAzMGgzMGE0MiA0MiAwIDAgMSA0MiA0MnYxNTJhNDIgNDIgMCAwIDEtNDIgNDJIMTU0YTQyIDQyIDAgMCAxLTQyLTQyeiIgZmlsbD0iI2ZmZiIvPiA8Y2lyY2xlIGN4PSIyNTYiIGN5PSIyNjIiIHI9Ijc4IiBmaWxsPSIjRjRFQ0ZGIi8+IDxjaXJjbGUgY3g9IjI1NiIgY3k9IjI2MiIgcj0iNzgiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0UyRDJGRiIgc3Ryb2tlLXdpZHRoPSI2Ii8+IDxwYXRoIGQ9Ik0yNTYgMjA0YzYgMzQgMTggNDYgNTIgNTItMzQgNi00NiAxOC01MiA1Mi02LTM0LTE4LTQ2LTUyLTUyIDM0LTYgNDYtMTggNTItNTJ6IiBmaWxsPSJ1cmwoI3N0YXIpIi8+IDxjaXJjbGUgY3g9IjM1NiIgY3k9IjE4MiIgcj0iOSIgZmlsbD0iI0ZGQjAyMCIvPiA8cGF0aCBkPSJNNDEwIDg0YzMgMTcgOSAyMyAyNiAyNi0xNyAzLTIzIDktMjYgMjYtMy0xNy05LTIzLTI2LTI2IDE3LTMgMjMtOSAyNi0yNnoiIGZpbGw9IiNGRkYzQjAiLz4gPHBhdGggZD0iTTk2IDM5MmMyIDExIDYgMTUgMTcgMTctMTEgMi0xNSA2LTE3IDE3LTItMTEtNi0xNS0xNy0xNyAxMS0yIDE1LTYgMTctMTd6IiBmaWxsPSIjRkZGM0IwIiBvcGFjaXR5PSIuOSIvPiA8L3N2Zz4=
// @match        https://crack.wrtn.ai/*
// @match        https://*.crack.wrtn.ai/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        GM_registerMenuCommand
// @grant        GM_setClipboard
// @grant        GM.xmlHttpRequest
// @grant        GM.registerMenuCommand
// @connect      fonts.googleapis.com
// @connect      fonts.gstatic.com
// @connect      cdn.jsdelivr.net
// @connect      hangeul.pstatic.net
// @connect      *
// @run-at       document-idle
// @noframes
// @license      MIT
// ==/UserScript==

/*
 * 쓰는 법
 *  1) 크랙 채팅방 화면의 작은 반짝카메라 버튼을 누른다 (끌어서 원하는 곳으로 옮길 수 있어요)
 *     (안 보이면 탬퍼몽키 메뉴의 '📷 익명 캡처 시작')
 *  2) 캡처할 시작 문단 → 끝 문단을 차례로 누른다
 *  3) 아래 탭: 이름(이름 바꾸기·★강조) / 꾸미기(형광펜·밑줄·스티커) / 모양 / 저장
 *
 * 크랙 화면 구조가 바뀌어 메시지를 못 찾으면 아래 CCParse 의 SELECTORS 를 고치면 돼요.
 *
 * 바뀐 점
 *  v3.9.0 빈 줄 자동 정리, 여러 문단 한꺼번에 고르기, 문단 메뉴 대사·서술·삭제로 단순화,
 *         새 테마 8개(바다·민트·모노·밀크티·줄노트·와인·포레스트·블랙), 내 배경색, 모양 탭 '세부 설정'으로 정리
 *  v3.9.1 새 테마 8개 다시 디자인, 모양 판 한 장으로(테마 가로 한 줄·더보기 접기), 판이 미리보기를 안 가림, 밑줄 띄우기
 *  v3.9.2 PC에서 테마·내 스타일 줄을 마우스 휠·끌기로 옆으로 넘기기
 *  v3.9.3 다크·포레스트·블랙에 은은한 무늬 추가
 *  v4.0.0 편집 단순화: 누르면 고르기(첫 낱말→끝 낱말), 아래 막대 하나로 형광펜·밑줄·대사·지문·삭제,
 *         꾸미기 탭·문단 팝업 없앰, 스티커는 위 버튼, 지문 진하기 자동
 *  v4.1.0 문단 여러 개 콕콕 고르기(떨어진 문단 일괄 삭제·대사·지문) 되살림, ✎ 칠하기 막대에 밑줄 모양·진하기,
 *         모양 판 순서 정리(테마 밑 장식, 대사 색 밖으로), 나누기 없앰
 *  v4.2.0 스티커를 칠하기 막대 안으로(형광펜|밑줄|스티커), 테마 6개 새 느낌: 크림 종이·연애편지·정원·흑백 잡지·다이어리·새벽 대본
 *  v4.2.1 이름 판 설명 쉽게, 크림 종이 다시(고급 편지지 결), 정원은 꽃만, 다이어리 테이프 뺌, 블랙 반짝이 많이
 *  v4.3.0 '이름에 색 넣기' 따로 분리(★ 없앰), 창 테두리(맥·옛날 윈도우) 추가, 크림 종이 → 모눈 종이, 블랙 반짝이 옅게
 *  v4.4.0 테두리 추가: 브라우저·휴대폰·폴라로이드(손글씨 날짜)·필름·게임 대화창, 윈도우 제목 글자 뺌
 *  v4.4.1 브라우저 테두리를 윈도우 크롬 느낌으로(글자 없이), 1개 골랐을 때 '다른 문단도 누르면 같이 골라져요' 안내
 *  v4.4.2 대사 색이 대사 글씨에도 들어가게(세로선·말풍선·따옴표에서도), 대사 색에 흰색 추가·주황·초록 뺌
 *  v4.5.0 위 막대 없앰: 닫기·되돌리기·글 고치기를 아래 막대로, 아래 막대는 떠 있고 끌어서 옮길 수 있게
 *  v4.6.0 이미지: 고를 때 미리 받기·자리 먼저 보여주기·진행 표시, 움직임(찰칵·원고 등장·버튼 눌림·고르기 체크·저장 하트)
 *  v4.7.0 이름을 '반짝카메라 로그 캡처'로, 아이콘을 별이 든 카메라로
 *  v4.8.0 폰 설정 판 높이를 손잡이로 끌어 작게·중간·크게 (기억함), 아주 내리면 닫힘
 *  v4.9.0 미리보기 두 손가락 확대·축소(PC는 Ctrl+휠), '글 고치기' 없앰
 *  v5.0.0 칠하기를 아래 막대로(모양 옆), 설정 판을 '빼기'로 떠 있는 창으로(옮기기·크기 조절, 작게), '붙이기'로 원래대로
 *  v5.0.1 폰에서 키보드가 올라오면 판이 보이는 화면에 맞춰 줄고 막대는 잠깐 숨김(회색 화면 밀림 고침), 판 버튼 글자 '⧉ 빼기'로 바로잡음
 *  v5.0.2 예전 하트카메라와 따로 쓰도록 별도 파일로 분리
 *  v5.0.3 배포 위치를 mywishluv/myccwish 의 star_camera.user.js 로 변경
 *  v5.0.4 폰에서 이미지 '불러오는 중'으로 멈추던 것 고침: 여러 방법 동시 시도, 최대 12초면 포기, 저장은 이미지를 2초만 기다리고 빼고 저장
 *  v5.0.5 코드블록(```) 문단을 하나씩 지우고 대사·지문으로 지정할 수 있게(그림에서는 한 상자로 이어짐)
 *  v5.0.6 한 문단 안 여러 줄(줄바꿈)이 한 줄로 붙던 것 고침, 캐릭터 대표(프로필) 사진이 캡처에 끼던 것 고침
 *  v5.0.7 창 테두리 '일기장'(가죽 표지·볼펜·리본) 추가
 *  v5.0.8 테마 '일기장'을 '구겨진 종이'로 바꿈
 *  v5.0.9 테마 '구겨진 종이'를 '빛바랜 일기장'(바랜 가장자리·얼룩·눈물 자국·줄)으로 바꿈
 *  v5.1.0 코드블록(```) 안의 대사(큰따옴표)는 회색 상자 대신 보통 대사·지문으로 나오게 (상태창은 상자 그대로)
 *  v5.1.1 코드블록(```) 글 전체를 회색 상자 없이 보통 글로, 글씨는 조금 작게
 *  v5.1.2 대사 표시에 '형광 띠'(글자 아래 연한 띠, 글자는 기본색)와 '굵게' 추가
 *  v5.1.3 양옆 여백 조절, 글자 크기 11까지, 세로선·형광 띠는 선/띠에만 색 + 진하기 조절, 무지개 버튼에 색 36개 판
 *  v5.1.4 테마 '내 색'도 색 판(바탕색 36개)으로, 대사 표시 옆에 '문단을 눌러 지정' 안내
 *  v5.1.5 문단을 고르고 '✎ 고치기'로 그 문단 글을 바로 고치기 (선택 막대의 칠하기 버튼 자리)
 *  v5.1.6 글꼴 13개 추가(부크크 명조·을유1945·조선일보 명조·KoPub 바탕·그랜디플로라·교보손글씨·온글잎 시우·카페24 고운밤·SUIT·에스코어 드림·기랑해랑·베이글·동해 독도), 창 테두리 줄 옆으로 밀기 잘 되게
 */
try {

/* ======== text.js ======== */
/*
 * 크랙 익명 캡처 — 글자 처리
 *  - 문구 바꾸기(조사 자동 맞춤 포함)
 *  - 문장부호 다듬기
 *  - 대사 / 서술 / 속마음 구분, 대사 줄 나누기
 *
 * runs: [{ t: '텍스트', b?: 굵게, i?: 기울임, hl?: 형광펜색, k?: 'n'|'d'|'t' }]
 */
(function (root) {
  'use strict';

  /* ---------- 서식 있는 글자 배열 <-> runs ---------- */

  function styleOf(run) {
    const s = {};
    for (const key in run) if (key !== 't' && run[key] !== undefined && run[key] !== false && run[key] !== null) s[key] = run[key];
    return s;
  }

  function sameStyle(a, b) {
    const ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (const k of ka) if (a[k] !== b[k]) return false;
    return true;
  }

  function toStyled(runs) {
    let text = '';
    const styles = [];
    for (const run of runs || []) {
      const t = String(run.t ?? '');
      if (!t) continue;
      const s = styleOf(run);
      text += t;
      for (let i = 0; i < t.length; i++) styles.push(s);
    }
    return { text, styles };
  }

  function fromStyled(text, styles) {
    const runs = [];
    let cur = null;
    for (let i = 0; i < text.length; i++) {
      const s = styles[i] || {};
      if (cur && sameStyle(cur.s, s)) cur.t += text[i];
      else {
        cur = { t: text[i], s };
        runs.push(cur);
      }
    }
    return runs.map(r => Object.assign({ t: r.t }, r.s));
  }

  function mergeRuns(runs) {
    const st = toStyled(runs);
    return fromStyled(st.text, st.styles);
  }

  function plainText(runs) {
    return (runs || []).map(r => r.t).join('');
  }

  function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /* ---------- 받침 판별 ---------- */
  // 0: 받침 없음, 1: 받침 있음(ㄹ 제외), 2: ㄹ 받침, -1: 판별 불가
  function finalSound(str) {
    const s = String(str || '').replace(/[\s"'“”‘’()[\]{}<>.,!?~…·\-_*「」『』]+$/u, '');
    if (!s) return -1;
    const ch = s[s.length - 1];
    const code = ch.charCodeAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) {
      const jong = (code - 0xAC00) % 28;
      if (jong === 0) return 0;
      return jong === 8 ? 2 : 1;
    }
    if (/[0-9]/.test(ch)) return { 0: 1, 1: 2, 2: 0, 3: 1, 4: 0, 5: 0, 6: 1, 7: 2, 8: 2, 9: 0 }[ch];
    if (/[a-zA-Z]/.test(ch)) {
      const c = ch.toLowerCase();
      if (c === 'l' || c === 'r') return 2;
      if (c === 'm' || c === 'n') return 1;
      return 0;
    }
    return -1;
  }

  // [받침 있을 때, 받침 없을 때, ㄹ 받침일 때(없으면 받침 있을 때와 같음)]
  const PARTICLES = [
    ['으로써', '로써', '로써'],
    ['으로서', '로서', '로서'],
    ['이라고', '라고'],
    ['이라는', '라는'],
    ['이에요', '예요'],
    ['이었', '였', null, true], // 뒤에 다른 글자가 붙어도 됨 (이었다/였다)
    ['으로', '로', '로'],
    ['이랑', '랑'],
    ['이나', '나'],
    ['이다', '다'],
    ['은', '는'],
    ['이', '가'],
    ['을', '를'],
    ['과', '와'],
    ['아', '야']
  ];
  const PARTICLE_FORMS = [];
  PARTICLES.forEach((p, gi) => {
    const forms = new Set([p[0], p[1], p[2] || p[0]]);
    forms.forEach(f => PARTICLE_FORMS.push({ form: f, group: gi }));
  });
  PARTICLE_FORMS.sort((a, b) => b.form.length - a.form.length);

  // 이름 뒤 '이' (지훈이가, 지훈이는 …) 다음에 올 수 있는 말
  const AFTER_NAME_I = ['한테', '에게', '까지', '처럼', '보다', '하고', '네', '가', '는', '를', '랑', '와', '야', '나', '로', '도', '만', '의', '라고', '라는', '예요', '였', '다'];

  function isHangul(ch) {
    if (!ch) return false;
    const c = ch.charCodeAt(0);
    return (c >= 0xAC00 && c <= 0xD7A3) || (c >= 0x3131 && c <= 0x318E);
  }

  function pickForm(group, sound) {
    const p = PARTICLES[group];
    if (sound === 0) return p[1];
    if (sound === 2) return p[2] || p[0];
    return p[0];
  }

  /*
   * 뒤에 오는 조사를 새 이름에 맞게 고친다.
   * 반환: { consume: 원래 글자 수, insert: 넣을 글자 } 또는 null
   */
  function adjustParticle(rest, fromSound, toSound) {
    if (toSound < 0) return null;

    // 지훈이가 → 민수가 (받침 있는 이름 뒤 '이' 정리)
    if (fromSound > 0 && rest[0] === '이') {
      const after = rest.slice(1);
      for (const word of AFTER_NAME_I) {
        if (!after.startsWith(word)) continue;
        const next = after[word.length];
        if (word === '였' || !isHangul(next)) {
          if (toSound === 0) return { consume: 1, insert: '' };
          return null;
        }
      }
    }

    for (const pf of PARTICLE_FORMS) {
      if (!rest.startsWith(pf.form)) continue;
      const anyNext = PARTICLES[pf.group][3];
      const next = rest[pf.form.length];
      if (!anyNext && isHangul(next)) continue;
      const want = pickForm(pf.group, toSound);
      if (want === pf.form) return null;
      return { consume: pf.form.length, insert: want };
    }
    return null;
  }

  /* ---------- 문구 바꾸기 ---------- */

  function cleanRules(rules) {
    const seen = new Set();
    return (rules || [])
      .map(r => ({ from: String(r.from || '').trim(), to: String(r.to ?? '').trim() }))
      .filter(r => {
        if (!r.from || seen.has(r.from)) return false;
        seen.add(r.from);
        return true;
      });
  }

  function ruleKey(rule) {
    return rule.from + '\u0000' + rule.to;
  }

  function buildMatcher(rules) {
    const list = cleanRules(rules).sort((a, b) => b.from.length - a.from.length);
    if (!list.length) return null;
    const map = new Map(list.map(r => [r.from, r.to]));
    const re = new RegExp(list.map(r => escapeRegExp(r.from)).join('|'), 'g');
    return { re, map };
  }

  function replaceStyled(text, styles, matcher, particles) {
    if (!matcher) return { text, styles };
    let out = '';
    const outStyles = [];
    let last = 0;
    matcher.re.lastIndex = 0;
    let m;
    while ((m = matcher.re.exec(text))) {
      if (m[0] === '') { matcher.re.lastIndex++; continue; }
      const start = m.index, end = start + m[0].length;
      for (let i = last; i < start; i++) { out += text[i]; outStyles.push(styles[i]); }
      const to = matcher.map.get(m[0]);
      const st = styles[start];
      for (let i = 0; i < to.length; i++) { out += to[i]; outStyles.push(st); }
      let cursor = end;
      if (particles && to) {
        const adj = adjustParticle(text.slice(end, end + 6), finalSound(m[0]), finalSound(to));
        if (adj) {
          const pst = styles[end] || st;
          for (let i = 0; i < adj.insert.length; i++) { out += adj.insert[i]; outStyles.push(pst); }
          cursor = end + adj.consume;
        }
      }
      last = cursor;
      matcher.re.lastIndex = cursor;
    }
    for (let i = last; i < text.length; i++) { out += text[i]; outStyles.push(styles[i]); }
    return { text: out, styles: outStyles };
  }

  function applyReplacements(runs, rules, options) {
    const matcher = buildMatcher(rules);
    if (!matcher) return runs;
    const st = toStyled(runs);
    const r = replaceStyled(st.text, st.styles, matcher, !options || options.particles !== false);
    return fromStyled(r.text, r.styles);
  }

  function replaceText(text, rules, options) {
    return plainText(applyReplacements([{ t: String(text || '') }], rules, options));
  }

  function countMatches(texts, from) {
    const f = String(from || '').trim();
    if (!f) return 0;
    let n = 0;
    for (const t of texts) {
      let i = 0;
      while ((i = t.indexOf(f, i)) !== -1) { n++; i += f.length; }
    }
    return n;
  }

  /* ---------- 문장부호 다듬기 ---------- */

  function regexReplaceStyled(text, styles, re, to) {
    let out = '';
    const os = [];
    let last = 0;
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text))) {
      for (let i = last; i < m.index; i++) { out += text[i]; os.push(styles[i]); }
      const rep = typeof to === 'function' ? to(m) : to;
      for (let i = 0; i < rep.length; i++) { out += rep[i]; os.push(styles[m.index] || {}); }
      last = m.index + m[0].length;
      if (m[0] === '') re.lastIndex++;
    }
    for (let i = last; i < text.length; i++) { out += text[i]; os.push(styles[i]); }
    return { text: out, styles: os };
  }

  function tidyRuns(runs, options) {
    const opt = Object.assign({ punctuation: true }, options);
    let { text, styles } = toStyled(runs);
    text = text.replace(/\r\n?/g, '\n').replace(/ /g, ' ');
    // 공백 정리
    ({ text, styles } = regexReplaceStyled(text, styles, /[ \t　]{2,}/g, ' '));
    ({ text, styles } = regexReplaceStyled(text, styles, / *\n */g, '\n'));
    ({ text, styles } = regexReplaceStyled(text, styles, /\n{3,}/g, '\n\n'));
    // 문단 안 빈 줄은 없앤다 (문단 사이 간격은 그림에서 따로 준다)
    if (opt.joinBlank) ({ text, styles } = regexReplaceStyled(text, styles, /\n{2,}/g, '\n'));
    // 화면에서 안 바뀐 *기울임*, **굵게** 표시를 진짜 서식으로
    {
      let out = '';
      const os = [];
      let last = 0;
      const re = /(\*\*|\*)(?=\S)([^*\n]*?\S)\1/g;
      let m;
      while ((m = re.exec(text))) {
        for (let i = last; i < m.index; i++) { out += text[i]; os.push(styles[i]); }
        const start = m.index + m[1].length;
        const add = m[1] === '**' ? { b: true } : { i: true };
        for (let i = 0; i < m[2].length; i++) { out += m[2][i]; os.push(Object.assign({}, styles[start + i], add)); }
        last = m.index + m[0].length;
      }
      for (let i = last; i < text.length; i++) { out += text[i]; os.push(styles[i]); }
      text = out;
      styles = os;
    }
    if (opt.punctuation) {
      ({ text, styles } = regexReplaceStyled(text, styles, /\.{3,}|…{2,}|。{3,}/g, '…'));
      // 곧은 따옴표 → 둥근 따옴표 (짝 맞추기)
      let open = true;
      const chars = text.split('');
      for (let i = 0; i < chars.length; i++) {
        if (chars[i] === '\n') open = true;
        if (chars[i] === '"') {
          chars[i] = open ? '“' : '”';
          open = !open;
        }
      }
      text = chars.join('');
    }
    // 앞뒤 공백 제거
    const lead = text.length - text.replace(/^\s+/, '').length;
    const trail = text.length - text.replace(/\s+$/, '').length;
    text = text.slice(lead, text.length - trail);
    styles = styles.slice(lead, styles.length - trail);
    return fromStyled(text, styles);
  }

  /* ---------- 대사 / 서술 / 속마음 ---------- */

  const DQ_PAIRS = { '“': '”', '「': '」', '『': '』', '"': '"', '＂': '＂' };
  const SQ_PAIRS = { '‘': '’' };

  function classifyText(text, styles, options) {
    const opt = Object.assign({ italicThought: true }, options);
    const kinds = new Array(text.length).fill('n');
    let i = 0;
    while (i < text.length) {
      const ch = text[i];
      const close = DQ_PAIRS[ch] || SQ_PAIRS[ch];
      if (close) {
        let j = text.indexOf(close, i + 1);
        const nl = text.indexOf('\n', i + 1);
        // 줄이 바뀌면 거기서 끝난 것으로 본다
        if (j === -1 || (nl !== -1 && nl < j)) j = (nl === -1 ? text.length : nl) - 1;
        const kind = DQ_PAIRS[ch] ? 'd' : 't';
        for (let x = i; x <= j; x++) kinds[x] = kind;
        i = j + 1;
        continue;
      }
      if (ch === "'") {
        const prev = text[i - 1];
        if (!prev || /[\s(\[]/.test(prev)) {
          const j = text.indexOf("'", i + 1);
          const nl = text.indexOf('\n', i + 1);
          if (j > i + 1 && (nl === -1 || nl > j)) {
            for (let x = i; x <= j; x++) kinds[x] = 't';
            i = j + 1;
            continue;
          }
        }
      }
      i++;
    }
    if (opt.italicThought) {
      for (let x = 0; x < text.length; x++) if (styles[x] && styles[x].i && kinds[x] === 'n') kinds[x] = 't';
    }
    return kinds;
  }

  function classifyRuns(runs, options) {
    const { text, styles } = toStyled(runs);
    const kinds = classifyText(text, styles, options);
    const forced = options && options.force;
    const ns = styles.map((s, i) => Object.assign({}, s, { k: forced || kinds[i] }));
    return fromStyled(text, ns);
  }

  function kindOf(runs) {
    let d = 0, n = 0, t = 0;
    for (const r of runs) {
      const len = r.t.replace(/\s/g, '').length;
      if (!len) continue;
      if (r.k === 'd') d += len;
      else if (r.k === 't') t += len;
      else n += len;
    }
    if (d && !n && !t) return 'dialogue';
    if (t && !n && !d) return 'thought';
    if (d) return 'mixed';
    return 'narration';
  }

  const SENTENCE_END = /[.!?…~。」』”’)\]！？♡♥]$/u;

  // 대사가 문장 중간에 끼어 있지 않을 때만 따로 줄을 나눈다
  function splitDialogue(runs) {
    const { text, styles } = toStyled(runs);
    if (!text) return [];
    const kinds = styles.map(s => (s.k === 'd' ? 'd' : 'x'));
    // 연속 구간
    const spans = [];
    let s = 0;
    for (let i = 1; i <= text.length; i++) {
      if (i === text.length || kinds[i] !== kinds[s]) {
        spans.push({ start: s, end: i, d: kinds[s] === 'd' });
        s = i;
      }
    }
    const cuts = new Set();
    spans.forEach(sp => {
      if (!sp.d) return;
      const before = text.slice(0, sp.start);
      const after = text.slice(sp.end);
      const beforeTrim = before.replace(/\s+$/, '');
      const okBefore = !beforeTrim || (/\s$/.test(before) && SENTENCE_END.test(beforeTrim));
      const okAfter = !after.trim() || /^\s/.test(after);
      if (okBefore && okAfter) {
        if (beforeTrim) cuts.add(sp.start);
        if (after.trim()) cuts.add(sp.end);
      }
    });
    if (!cuts.size) return [runs];
    const points = [0, ...Array.from(cuts).sort((a, b) => a - b), text.length];
    const pieces = [];
    for (let p = 0; p < points.length - 1; p++) {
      let a = points[p], b = points[p + 1];
      while (a < b && /\s/.test(text[a])) a++;
      while (b > a && /\s/.test(text[b - 1])) b--;
      if (b > a) pieces.push(fromStyled(text.slice(a, b), styles.slice(a, b)));
    }
    return pieces;
  }

  /* ---------- 꾸미기(형광펜·밑줄)와 이름 강조 ---------- */

  // marks: [{ start, end, text, type: 'hl'|'ul', color, wave }]
  function resolveMark(text, mark) {
    if (text.slice(mark.start, mark.end) === mark.text) return [mark.start, mark.end];
    if (!mark.text) return null;
    // 글이 조금 바뀌었으면 가장 가까운 같은 글을 찾는다
    let best = -1, bestD = Infinity, i = -1;
    while ((i = text.indexOf(mark.text, i + 1)) !== -1) {
      const d = Math.abs(i - mark.start);
      if (d < bestD) { bestD = d; best = i; }
    }
    return best === -1 ? null : [best, best + mark.text.length];
  }

  function applyMarks(runs, marks) {
    if (!marks || !marks.length) return runs;
    const st = toStyled(runs);
    const styles = st.styles.map(s => Object.assign({}, s));
    for (const mk of marks) {
      const r = resolveMark(st.text, mk);
      if (!r) continue;
      for (let i = r[0]; i < r[1]; i++) {
        if (mk.type === 'hl') {
          styles[i].hl = mk.color;
          if (mk.alpha !== undefined) styles[i].ha = mk.alpha; else delete styles[i].ha;
        } else {
          styles[i].ul = mk.color;
          styles[i].uw = mk.style || (mk.wave ? 'wave' : 'line');
          if (mk.alpha !== undefined) styles[i].ua = mk.alpha; else delete styles[i].ua;
        }
      }
    }
    return fromStyled(st.text, styles);
  }

  // ★ 강조는 이름 변경과 별개로 적용된다.
  // 대사만: 따옴표로 감싼 대사(k=d), 혹은 사용자가 대사로 지정한 문단에서만 이름에 색을 입힌다.
  // 전체: 옛 버전처럼 서술/속마음까지 포함한다. (이름 문자열을 삭제하거나 바꾸지는 않음)
  function applyEmphasis(runs, names, options) {
    const list = (names || []).map(n => String(n || '').trim()).filter(Boolean).sort((a, b) => b.length - a.length);
    if (!list.length) return runs;
    const dialogueOnly = !options || options.dialogueOnly !== false;
    const st = toStyled(runs);
    const styles = st.styles.slice();
    const re = new RegExp(list.map(escapeRegExp).join('|'), 'g');
    let m;
    while ((m = re.exec(st.text))) {
      const start = m.index, end = start + m[0].length;
      // 이름 일부만 대사 안에 걸쳐 있는 잘못된 매칭은 강조하지 않는다.
      if (!dialogueOnly || styles.slice(start, end).every(x => x && x.k === 'd')) {
        for (let i = start; i < end; i++) styles[i] = Object.assign({}, styles[i], { nm: true });
      }
      if (!m[0]) re.lastIndex++;
    }
    return fromStyled(st.text, styles);
  }

  // 누른 글자가 속한 낱말 범위 (앞뒤 따옴표는 뺀다)
  function wordAt(text, index) {
    if (index < 0 || index >= text.length || /\s/.test(text[index])) return null;
    let a = index, b = index + 1;
    while (a > 0 && !/\s/.test(text[a - 1])) a--;
    while (b < text.length && !/\s/.test(text[b])) b++;
    while (a < b - 1 && /[“"‘'「『(\[]/.test(text[a])) a++;
    while (b > a + 1 && /[”"’'」』)\]]/.test(text[b - 1])) b--;
    return [a, b];
  }

  // 나뉜 조각들이 원래 문단 글의 어디서 시작하는지
  function pieceOffsets(fullText, pieces) {
    let cursor = 0;
    return pieces.map(pc => {
      const t = plainText(pc);
      const at = fullText.indexOf(t, cursor);
      const off = at === -1 ? cursor : at;
      cursor = off + t.length;
      return off;
    });
  }

  const api = {
    applyMarks, applyEmphasis, resolveMark, wordAt, pieceOffsets,
    toStyled, fromStyled, mergeRuns, plainText, styleOf, sameStyle,
    finalSound, adjustParticle, cleanRules, ruleKey, buildMatcher,
    applyReplacements, replaceText, countMatches,
    tidyRuns, classifyRuns, kindOf, splitDialogue, escapeRegExp
  };
  root.CCText = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* ======== layout.js ======== */
/*
 * 크랙 익명 캡처 — 조판(줄 나누기·쪽 나누기)
 * 글자 폭 재기(measure)는 밖에서 넣어 준다. 같은 설정이면 미리보기와 저장 결과가 똑같이 나온다.
 */
(function (root) {
  'use strict';

  const FAMILIES = {
    serif: '"CC Serif", "CC Sans", serif',
    sans: '"CC Sans", sans-serif'
  };

  const CLOSING = /^[.,!?…~。、」』”’)\]}%:;！？，．·♡♥]$/u;

  function fontString(style, size, family) {
    const weight = style && style.b ? 700 : 400;
    const italic = style && style.i ? 'italic ' : '';
    return `${italic}${weight} ${size}px ${FAMILIES[family] || FAMILIES.serif}`;
  }

  /* ---------- 줄 나누기 ---------- */

  function tokenize(runs) {
    // 글자 단위 → 낱말/공백/줄바꿈 토큰. si = 문단 안에서의 글자 위치
    const tokens = [];
    let word = null;
    let si = 0;
    const flushWord = () => { if (word) { tokens.push(word); word = null; } };
    for (const run of runs) {
      const style = Object.assign({}, run);
      delete style.t;
      for (const ch of Array.from(run.t)) {
        const at = si;
        si += ch.length;
        if (ch === '\n') { flushWord(); tokens.push({ type: 'br' }); continue; }
        if (/\s/.test(ch)) { flushWord(); tokens.push({ type: 'space', style, si: at }); continue; }
        if (!word) word = { type: 'word', parts: [] };
        const last = word.parts[word.parts.length - 1];
        if (last && sameStyle(last.style, style)) last.text += ch;
        else word.parts.push({ text: ch, style, si: at });
      }
    }
    flushWord();
    return tokens;
  }

  function sameStyle(a, b) {
    if (a === b) return true;
    const ka = Object.keys(a || {}), kb = Object.keys(b || {});
    if (ka.length !== kb.length) return false;
    for (const k of ka) if (a[k] !== b[k]) return false;
    return true;
  }

  /*
   * runs → lines: [{ segs: [{ text, style, x, w }], w }]
   * ctx: { measure(font, text), size, family }
   */
  function breakLines(runs, maxW, ctx, firstIndent) {
    const tokens = tokenize(runs);
    const lines = [];
    let line = { segs: [], w: 0 };
    let pendingSpace = null;
    let indent = firstIndent || 0;
    line.w = indent;

    const m = (style, text) => ctx.measure(fontString(style, ctx.size, ctx.family), text);

    function pushSeg(text, style, w, si) {
      const last = line.segs[line.segs.length - 1];
      if (last && sameStyle(last.style, style) && Math.abs(last.x + last.w - line.w) < 0.01 && last.si + last.text.length === si) {
        last.text += text;
        last.w += w;
      } else {
        line.segs.push({ text, style, x: line.w, w, si });
      }
      line.w += w;
    }
    function newLine() {
      lines.push(line);
      line = { segs: [], w: 0 };
      pendingSpace = null;
    }

    for (const tk of tokens) {
      if (tk.type === 'br') {
        newLine();
        continue;
      }
      if (tk.type === 'space') {
        if (line.segs.length) pendingSpace = tk;
        continue;
      }
      const parts = tk.parts.map(p => ({ text: p.text, style: p.style, si: p.si, w: m(p.style, p.text) }));
      const wordW = parts.reduce((s, p) => s + p.w, 0);
      const spaceW = pendingSpace && line.segs.length ? m(pendingSpace.style, ' ') : 0;

      if (line.w + spaceW + wordW <= maxW + 0.01) {
        if (spaceW) pushSeg(' ', pendingSpace.style, spaceW, pendingSpace.si);
        parts.forEach(p => pushSeg(p.text, p.style, p.w, p.si));
        pendingSpace = null;
        continue;
      }
      if (line.segs.length && wordW <= maxW) {
        // 끝 문장부호 하나 정도는 줄 끝에 매달아 둔다
        const tail = parts.length === 1 && Array.from(parts[0].text).length === 1 && CLOSING.test(parts[0].text);
        if (tail) {
          if (spaceW) pushSeg(' ', pendingSpace.style, spaceW, pendingSpace.si);
          pushSeg(parts[0].text, parts[0].style, parts[0].w, parts[0].si);
          pendingSpace = null;
          continue;
        }
        newLine();
        parts.forEach(p => pushSeg(p.text, p.style, p.w, p.si));
        continue;
      }
      // 한 줄보다 긴 낱말: 글자 단위로 자른다
      if (spaceW && line.segs.length) {
        if (line.w + spaceW < maxW) pushSeg(' ', pendingSpace.style, spaceW, pendingSpace.si);
        else newLine();
      }
      pendingSpace = null;
      for (const p of parts) {
        let at = p.si;
        for (const ch of Array.from(p.text)) {
          const cw = m(p.style, ch);
          if (line.w + cw > maxW + 0.01 && line.segs.length && !CLOSING.test(ch)) newLine();
          pushSeg(ch, p.style, cw, at);
          at += ch.length;
        }
      }
    }
    if (line.segs.length || !lines.length) lines.push(line);
    return lines;
  }

  /* ---------- 흐름 만들기 ---------- */

  const LINE_HEIGHTS = { tight: 1.65, normal: 1.85, loose: 2.05 };
  const WIDTHS = { phone: 540, normal: 680, wide: 820 };
  const RATIOS = { long: 0, '4:5': 1.25, '9:16': 16 / 9, '3:4': 4 / 3 };

  function resolveOptions(o) {
    const width = WIDTHS[o.width] || Number(o.width) || WIDTHS.phone;
    const size = Number(o.fontSize) || 16;
    const lh = LINE_HEIGHTS[o.lineHeight] || Number(o.lineHeight) || LINE_HEIGHTS.normal;
    const padX = o.padX === undefined || o.padX === null || o.padX === '' ? NaN : Number(o.padX);
    const margin = Number.isFinite(padX) ? Math.max(6, Math.min(72, Math.round(padX))) : Math.round(Math.max(28, Math.min(64, width * 0.075)));
    const padY = o.padY === undefined || o.padY === null || o.padY === '' ? NaN : Number(o.padY);
    return {
      width,
      size,
      lineH: Math.round(size * lh * 100) / 100,
      margin,
      marginY: Number.isFinite(padY) ? Math.max(0, Math.min(120, Math.round(padY))) : margin,
      family: o.font || 'serif',
      pageHeight: Number(o.pageHeight) || 0,
      dialogueStyle: o.dialogueStyle || 'bar',
      indent: !!o.indent,
      showLabels: o.showLabels !== false,
      pageMode: RATIOS[o.pageMode] !== undefined ? o.pageMode : 'long',
      maxLongHeight: o.maxLongHeight || 5400,
      paraGap: Math.round(size * 0.85),
      turnGap: Math.round(size * 0.85), // 메시지 사이도 문단 사이와 같게 (틈 줄이기)
      title: String(o.title || '').trim(),
      pageNumbers: o.pageNumbers !== false
    };
  }

  /*
   * model: { turns: [{ id, role, label, blocks: [...] }] }
   * block: { pid, mi, type: 'p', kind, runs, forceBreak }
   *        { pid, mi, type: 'img', key, w, h }
   *        { pid, mi, type: 'hr' }
   *        { pid, mi, type: 'status', runs }
   */
  function buildFlow(model, opt, measure) {
    const flow = [];
    const blocks = {};
    const turns = {};
    const contentW = opt.width - opt.margin * 2;
    const S = opt.size;

    const textCtx = { measure, size: S, family: opt.family };
    const smallCtx = { measure, size: Math.round(S * 0.8 * 10) / 10, family: 'sans' };
    // 코드블록(```)에서 온 글: 상자 없이 보통 글처럼, 글씨만 조금 작게
    const codeS = Math.round(S * 0.88 * 10) / 10, codeCtx = { measure, size: codeS, family: opt.family }, codeLH = Math.round(opt.lineH * 0.88 * 100) / 100;
    const labelSize = Math.round(S * 0.78 * 10) / 10;

    if (opt.title) {
      const titleSize = Math.round(S * 1.35);
      const tctx = { measure, size: titleSize, family: opt.family };
      const lines = breakLines([{ t: opt.title, b: true }], contentW, tctx, 0);
      lines.forEach((ln, i) => flow.push({
        kind: 'line', h: Math.round(titleSize * 1.5), before: 0, x: 0, line: ln,
        size: titleSize, family: opt.family, role: 'title', keepNext: true, isTitle: true
      }));
      flow.push({ kind: 'rule', h: 1, before: Math.round(S * 0.9), x: 0, w: contentW, keepNext: true });
      flow.push({ kind: 'space', h: Math.round(S * 1.4), before: 0 });
    }

    let firstTurn = true;
    for (const turn of model.turns) {
      if (!turn.blocks.length) continue;
      const isUser = turn.role === 'user';
      const card = isUser;
      const cardPadX = card ? Math.round(S * 1.0) : 0;
      const cardPadY = card ? Math.round(S * 0.85) : 0;
      const turnX = cardPadX;
      const turnW = contentW - cardPadX * 2;
      turns[turn.id] = { card, x: 0, w: contentW, role: turn.role };

      const turnStartIndex = flow.length;
      const forceTurn = turn.blocks[0] && turn.blocks[0].forceBreak;
      const gapBefore = firstTurn ? 0 : opt.turnGap;
      firstTurn = false;

      if (card) flow.push({ kind: 'pad', h: cardPadY, before: gapBefore, turn: turn.id, keepNext: true });

      if (opt.showLabels && turn.label) {
        flow.push({
          kind: 'label', h: Math.round(labelSize * 1.9), before: card ? 0 : gapBefore, x: turnX,
          text: turn.label, size: labelSize, role: turn.role, turn: turn.id, keepNext: true
        });
      }

      let lastBox = null;
      turn.blocks.forEach((b0, bi) => {
        let b = b0;
        const bid = turn.id + ':' + bi;
        const first = bi === 0;
        // 첫 블록의 쪽 나누기는 차례(이름표 포함) 맨 앞에서 처리한다
        b = Object.assign({}, b, { forceBreak: first ? false : b.forceBreak });
        let before = first ? (flow.length > turnStartIndex ? Math.round(S * 0.15) : gapBefore) : opt.paraGap;

        if (b.type === 'p') {
          const isDialogueBlock = b.kind === 'dialogue';
          let deco = null;
          if (isDialogueBlock && opt.dialogueStyle === 'bar') deco = 'bar';
          if (isDialogueBlock && opt.dialogueStyle === 'bubble') deco = 'bubble';
          if (isDialogueBlock && opt.dialogueStyle === 'quote') deco = 'quote';
          if (isDialogueBlock && opt.dialogueStyle === 'band') deco = 'band';
          const barGap = deco === 'quote' ? Math.round(S * 1.6) : Math.round(S * 0.95);
          const padX = deco === 'bubble' ? Math.round(S * 0.85) : 0;
          const padY = deco === 'bubble' ? Math.round(S * 0.5) : 0;
          const indentBar = deco === 'bar' || deco === 'quote';
          const x = turnX + (indentBar ? barGap : 0) + padX;
          const avail = turnW - (indentBar ? barGap : 0) - padX * 2;
          const indent = opt.indent && (b.kind === 'narration' || b.kind === 'mixed') ? S : 0;
          const lines = breakLines(b.runs, avail, b.code ? codeCtx : textCtx, indent);
          const maxLineW = Math.max(...lines.map(l => l.w), S);
          blocks[bid] = {
            deco, pid: b.pid, turn: turn.id, color: b.color || null,
            x: turnX, w: deco === 'bubble' ? Math.min(turnW, maxLineW + padX * 2) : turnW,
            barX: turnX + Math.round(S * 0.12)
          };
          if (deco === 'bubble') {
            flow.push({ kind: 'pad', h: padY, before, block: bid, turn: turn.id, pid: b.pid, keepNext: true, forceBreak: b.forceBreak });
            before = 0;
          }
          lines.forEach((ln, li) => {
            flow.push({
              kind: 'line', h: b.code ? codeLH : opt.lineH, before: li === 0 ? before : 0, x, line: ln,
              size: b.code ? codeS : S, family: opt.family, block: bid, turn: turn.id, pid: b.pid, mi: b.mi, off: b.off || 0,
              keepNext: li === 0 && lines.length > 2, first: li === 0,
              forceBreak: li === 0 && deco !== 'bubble' ? b.forceBreak : false
            });
          });
          if (deco === 'bubble') flow.push({ kind: 'pad', h: padY, before: 0, block: bid, turn: turn.id, pid: b.pid });
        } else if (b.type === 'status') {
          const padX = Math.round(S * 0.8), padY = Math.round(S * 0.6);
          const lines = breakLines(b.runs, turnW - padX * 2, smallCtx, 0);
          const prevB = bi > 0 ? turn.blocks[bi - 1] : null;
          const cont = !!(b.code && prevB && prevB.type === 'status' && prevB.code === b.code && lastBox);
          const box = cont ? lastBox : bid;
          if (cont) { // 앞 상자 안에서 빈 줄 하나만큼 띄우고 이어 쓴다
            flow.push({ kind: 'pad', h: Math.max(0, Math.round(smallCtx.size * 1.6) - padY), before: 0, block: box, turn: turn.id, pid: b.pid });
          } else {
            blocks[bid] = { deco: 'status', pid: b.pid, turn: turn.id, x: turnX, w: turnW };
            flow.push({ kind: 'pad', h: padY, before, block: box, turn: turn.id, pid: b.pid, keepNext: true, forceBreak: b.forceBreak });
          }
          lastBox = box;
          lines.forEach(ln => flow.push({
            kind: 'line', h: Math.round(smallCtx.size * 1.6), before: 0, x: turnX + padX, line: ln,
            size: smallCtx.size, family: 'sans', block: box, turn: turn.id, pid: b.pid, mi: b.mi, status: true, off: 0
          }));
          flow.push({ kind: 'pad', h: padY, before: 0, block: box, turn: turn.id, pid: b.pid });
        } else if (b.type === 'img') {
          let w = Math.min(turnW, b.w || turnW);
          let h = b.w ? Math.round((b.h / b.w) * w) : Math.round(w * 0.75);
          flow.push({ kind: 'img', h, w, before, x: turnX + (turnW - w) / 2, key: b.key, pid: b.pid, mi: b.mi, turn: turn.id, ratio: b.h / b.w, maxW: turnW, forceBreak: b.forceBreak });
        } else if (b.type === 'hr') {
          flow.push({ kind: 'hr', h: Math.round(S * 1.4), before, x: turnX, w: turnW, pid: b.pid, mi: b.mi, turn: turn.id, forceBreak: b.forceBreak });
        }
      });

      if (card) flow.push({ kind: 'pad', h: cardPadY, before: 0, turn: turn.id });
      if (forceTurn) flow[turnStartIndex].forceBreak = true;
    }
    return { flow, blocks, turns, contentW };
  }

  /* ---------- 쪽 나누기 ---------- */

  function paginate(flowData, opt) {
    const { flow } = flowData;
    const ratio = RATIOS[opt.pageMode];
    const pageH = ratio ? (opt.pageHeight || Math.round(opt.width * ratio)) : 0;
    const contentH = ratio ? pageH - opt.marginY * 2 : opt.maxLongHeight - opt.marginY * 2;

    // 고정 비율이면 너무 큰 그림은 줄인다
    flow.forEach(it => {
      if (it.kind === 'img' && it.h > contentH * 0.92) {
        it.h = Math.round(contentH * 0.92);
        it.w = Math.round(it.h / (it.ratio || 1));
        it.x = it.x + 0; // 가운데 정렬은 아래에서 다시
      }
    });

    const pages = [];
    let cur = { items: [], used: 0 };
    const pushPage = () => { pages.push(cur); cur = { items: [], used: 0 }; };

    for (let i = 0; i < flow.length; i++) {
      const it = flow[i];
      if (it.forceBreak && cur.items.length) pushPage();
      const before = cur.items.length ? it.before : 0;
      // 다음 것과 붙어 있어야 하는 묶음 높이
      let chain = before + it.h;
      if (it.keepNext) {
        let j = i;
        while (flow[j] && flow[j].keepNext && flow[j + 1]) {
          chain += flow[j + 1].before + flow[j + 1].h;
          j++;
          if (chain > contentH * 0.5) break;
        }
      }
      if (cur.items.length && cur.used + chain > contentH + 0.01) {
        pushPage();
        cur.items.push(Object.assign({}, it, { y: 0 }));
        cur.used = it.h;
        continue;
      }
      if (!cur.items.length && (it.kind === 'space' || it.kind === 'pad') && !it.block && it.turn && pages.length) {
        // 쪽 맨 위에 남는 카드 여백은 그대로 둔다(카드 모양 유지)
      }
      cur.items.push(Object.assign({}, it, { y: cur.used + before }));
      cur.used += before + it.h;
    }
    if (cur.items.length) pages.push(cur);

    return pages.map((p, idx) => ({
      index: idx,
      w: opt.width,
      h: ratio ? pageH : Math.round(p.used + opt.marginY * 2),
      items: p.items
    }));
  }

  /* ---------- 장식(카드·말풍선·세로선) 위치 ---------- */

  function decorate(pages, flowData, opt) {
    pages.forEach(page => {
      const decos = [];
      const groups = new Map();
      const add = (key, it) => {
        if (!groups.has(key)) groups.set(key, { top: Infinity, bottom: -Infinity, items: [] });
        const g = groups.get(key);
        g.top = Math.min(g.top, it.y);
        g.bottom = Math.max(g.bottom, it.y + it.h);
        g.items.push(it);
      };
      page.items.forEach(it => {
        if (it.turn && flowData.turns[it.turn] && flowData.turns[it.turn].card) add('t|' + it.turn, it);
        if (it.block) add('b|' + it.block, it);
      });
      groups.forEach((g, key) => {
        const [type, id] = key.split('|');
        if (type === 't') {
          const t = flowData.turns[id];
          decos.push({ type: 'card', x: t.x, y: g.top, w: t.w, h: g.bottom - g.top, role: t.role, z: 0 });
        } else {
          const b = flowData.blocks[id];
          if (!b || !b.deco) return;
          if (b.deco === 'bar') {
            const lines = g.items.filter(x => x.kind === 'line');
            if (!lines.length) return;
            const top = lines[0].y + opt.lineH * 0.2;
            const bottom = lines[lines.length - 1].y + opt.lineH * 0.8;
            decos.push({ type: 'bar', x: b.barX, y: top, w: Math.max(2, Math.round(opt.size * 0.17)), h: bottom - top, z: 1, color: b.color });
          } else if (b.deco === 'band') {
            // 형광 띠: 대사 줄마다 글자 아래쪽 절반에 연한 띠
            g.items.filter(x => x.kind === 'line' && x.line && x.line.w > 0).forEach(x => decos.push({ type: 'band', it: x, z: 1, color: b.color }));
          } else if (b.deco === 'quote') {
            // 큰 따옴표는 대사 첫 줄이 있는 쪽에만
            const firstLine = g.items.find(x => x.kind === 'line' && x.first);
            if (firstLine) decos.push({ type: 'quote', x: b.x, y: firstLine.y, h: firstLine.h, z: 1, color: b.color });
          } else {
            decos.push({ type: b.deco, x: b.x, y: g.top, w: b.w, h: g.bottom - g.top, z: 1, pid: b.pid, color: b.color });
          }
        }
      });
      // 고정 비율 쪽에서 크게 줄인 그림 가운데 맞추기
      page.items.forEach(it => {
        if (it.kind === 'img' && it.maxW) {
          const t = flowData.turns[it.turn];
          const turnX = t && t.card ? Math.round(opt.size) : 0;
          it.x = turnX + (it.maxW - it.w) / 2;
        }
      });
      decos.sort((a, b) => a.z - b.z);
      page.decos = decos;
    });
    return pages;
  }

  function layout(model, options, measure) {
    const opt = resolveOptions(options || {});
    const flowData = buildFlow(model, opt, measure);
    const pages = decorate(paginate(flowData, opt), flowData, opt);
    return { pages, opt };
  }

  // 미리보기에서 누른 곳 찾기 (쪽 기준 좌표)
  function hitTest(page, opt, x, y) {
    const cy = y - opt.marginY;
    const cx = x - opt.margin;
    let best = null;
    for (const it of page.items) {
      if (!it.pid) continue;
      const top = it.y - (it.kind === 'line' ? 0 : 2);
      const bottom = it.y + it.h;
      if (cy >= top - 4 && cy <= bottom + 4 && cx >= -opt.margin && cx <= opt.width) {
        best = it;
        if (cy >= top && cy <= bottom) break;
      }
    }
    return best;
  }

  // 줄 안 x 위치 → 문단 안 글자 위치
  function charAt(item, x, measure) {
    const segs = item.line.segs;
    if (!segs.length) return null;
    const lx = x - item.x;
    let seg = segs[0];
    for (const sg of segs) { if (lx >= sg.x) seg = sg; }
    if (lx > seg.x + seg.w) return { index: item.off + seg.si + seg.text.length - 1, seg };
    const font = fontString(seg.style, item.size, item.family);
    let acc = seg.x, idx = 0;
    for (const ch of Array.from(seg.text)) {
      const w = measure(font, ch);
      if (lx < acc + w) break;
      acc += w;
      idx += ch.length;
    }
    idx = Math.min(idx, seg.text.length - 1);
    return { index: item.off + seg.si + idx, seg };
  }

  const api = { charAt, fontString, breakLines, tokenize, resolveOptions, layout, hitTest, FAMILIES, WIDTHS, RATIOS, LINE_HEIGHTS };
  root.CCLayout = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);

/* ======== render.js ======== */
/*
 * 크랙 익명 캡처 — 그리기 (canvas)
 */
(function (root) {
  'use strict';
  const L = root.CCLayout || (typeof require !== 'undefined' ? require('./layout.js') : null);

  const T = (o) => Object.assign({ hlAlpha: 0.34, cardLabel: o.accent, charLabel: o.accent }, o);
  // decor: 꾸밈 모드일 때 깔리는 무늬
  const THEMES = {
    paper: T({ name: '종이', decor: 'book', bg: '#FBF7EF', frame: '#E9E1D2', text: '#2A2018', narration: '#5E5146', thought: '#8C7B6B', accent: '#B9783A', dialogueColor: '#7A3B12', bubble: 'rgba(185,120,58,0.11)', card: '#F2E9DA', status: 'rgba(94,81,70,0.07)', rule: 'rgba(94,81,70,0.22)', nameColor: '#C2410C', sticker: '#E2457A', page: '#A39484' }),
    white: T({ name: '화이트', decor: 'dots', bg: '#FFFFFF', frame: '#E6E8EE', text: '#111114', narration: '#4A4A50', thought: '#8E8E93', accent: '#007AFF', dialogueColor: '#0A5BD3', bubble: '#F0F1F5', card: '#EEF4FF', status: '#F4F4F6', rule: 'rgba(60,60,67,0.16)', nameColor: '#D6336C', sticker: '#E2457A', page: '#AEAEB2' }),
    cream: T({ name: '모눈 종이', decor: 'grid', bg: '#F4F7F8', frame: '#DDE5E8', text: '#1F2A30', narration: '#4C5C64', thought: '#86959C', accent: '#4E8FA6', dialogueColor: '#24607A', bubble: 'rgba(78,143,166,0.10)', card: '#E6EEF1', status: 'rgba(76,92,100,0.06)', rule: 'rgba(76,92,100,0.18)', nameColor: '#D24D6E', sticker: '#D24D6E', page: '#93A3AA' }),
    rose: T({ name: '연애편지', decor: 'letter', bg: '#FFF7F5', bgTop: '#FDEFF0', frame: '#F1DCDD', text: '#3A2124', narration: '#6E5155', thought: '#A3888B', accent: '#C94F6A', dialogueColor: '#A23452', bubble: 'rgba(201,79,106,0.09)', card: '#FBEAEC', status: 'rgba(110,81,85,0.06)', rule: 'rgba(201,79,106,0.35)', nameColor: '#A23452', sticker: '#D63B6E', page: '#B89C9F', seal: '#B8323F' }),
    sakura: T({ name: '벚꽃', decor: 'petals', bg: '#FFF8FA', bgTop: '#FFEFF4', frame: '#F7DDE5', text: '#3A2329', narration: '#6E5258', thought: '#A38A90', accent: '#E58AA6', dialogueColor: '#B8456A', bubble: 'rgba(229,138,166,0.12)', card: '#FCE8EE', status: 'rgba(110,82,88,0.07)', rule: 'rgba(110,82,88,0.18)', nameColor: '#C2335E', sticker: '#E2457A', page: '#B99AA2' }),
    sunset: T({ name: '노을', decor: 'sun', bg: '#FBEFF3', bgTop: '#FFE6D2', frame: '#EED5D2', text: '#35202B', narration: '#6A5059', thought: '#A0848E', accent: '#E8865A', dialogueColor: '#B44A3A', bubble: 'rgba(232,134,90,0.12)', card: '#F8E1E1', status: 'rgba(106,80,89,0.07)', rule: 'rgba(106,80,89,0.18)', nameColor: '#C2335E', sticker: '#E2457A', page: '#B39AA2' }),
    sage: T({ name: '정원', decor: 'garden', bg: '#F5F8F1', bgTop: '#EDF3E6', frame: '#D7E2D0', text: '#1E2A21', narration: '#4C5B50', thought: '#829087', accent: '#5E8C6A', dialogueColor: '#2F6B45', bubble: 'rgba(94,140,106,0.11)', card: '#E5EDE1', status: 'rgba(76,91,80,0.06)', rule: 'rgba(76,91,80,0.18)', nameColor: '#B4532A', sticker: '#E2457A', page: '#97A49A' }),
    lavender: T({ name: '라벤더', decor: 'bokeh', bg: '#F8F5FD', frame: '#E5DDF3', text: '#2A2238', narration: '#5D5370', thought: '#948AA6', accent: '#8B6FD6', dialogueColor: '#6A44C2', bubble: 'rgba(139,111,214,0.12)', card: '#ECE6F8', status: 'rgba(93,83,112,0.07)', rule: 'rgba(93,83,112,0.2)', nameColor: '#D6336C', sticker: '#D6336C', page: '#A79FB8' }),
    sea: T({ name: '바다', decor: 'glow', glow: 'rgba(170,215,245,0.55)', grain: 0.35, bg: '#F8FBFD', bgTop: '#E3F1FA', frame: '#D9E8F2', text: '#13263A', narration: '#475C70', thought: '#8497A9', accent: '#2E7FB8', dialogueColor: '#1A5A8C', bubble: 'rgba(46,127,184,0.09)', card: '#E8F2FA', status: 'rgba(71,92,112,0.06)', rule: 'rgba(71,92,112,0.16)', nameColor: '#D9466F', sticker: '#D9466F', page: '#93A6B7' }),
    mint: T({ name: '민트', decor: 'glow', glow: 'rgba(175,235,215,0.55)', grain: 0.35, bg: '#F6FBF9', bgTop: '#E4F5EE', frame: '#D6EBE2', text: '#122C26', narration: '#465F58', thought: '#82998F', accent: '#1E9E80', dialogueColor: '#0E6F58', bubble: 'rgba(30,158,128,0.09)', card: '#E5F3ED', status: 'rgba(70,95,88,0.06)', rule: 'rgba(70,95,88,0.16)', nameColor: '#D9466F', sticker: '#D9466F', page: '#8EA79E' }),
    mono: T({ name: '흑백 잡지', decor: 'magazine', grain: 0.45, bg: '#F4F2EE', frame: '#E0DDD6', text: '#111111', narration: '#3F3F3D', thought: '#83827D', accent: '#111111', dialogueColor: '#111111', bubble: 'rgba(17,17,17,0.05)', card: '#E9E6E0', status: 'rgba(17,17,17,0.045)', rule: '#111111', nameColor: '#111111', sticker: '#C0392B', page: '#7D7B76' }),
    milktea: T({ name: '다이어리', decor: 'diary', bg: '#FBF6EE', frame: '#E9DFCF', text: '#3A2C22', narration: '#6A584B', thought: '#9F8D80', accent: '#C58B6A', dialogueColor: '#8E5134', bubble: 'rgba(197,139,106,0.11)', card: '#F3E8DA', status: 'rgba(106,88,75,0.06)', rule: 'rgba(106,88,75,0.16)', nameColor: '#C2456B', sticker: '#C2456B', page: '#AE9C8E' }),
    faded: T({ name: '빛바랜 일기장', decor: 'faded', lines: true, grain: 0.6, bg: '#F1E3C4', bgTop: '#F6ECD6', frame: '#E0CFAE', text: '#33271B', narration: '#5E4D3B', thought: '#998770', accent: '#8A5A3A', dialogueColor: '#5A3418', bubble: 'rgba(138,90,58,0.08)', card: 'rgba(255,248,232,0.55)', status: 'rgba(94,77,59,0.07)', rule: 'rgba(130,95,55,0.22)', nameColor: '#A5392F', sticker: '#A5392F', page: '#A08B70', marginLine: 'rgba(190,80,70,0.30)' }),
    note: T({ name: '줄노트', decor: 'none', lines: true, bg: '#FFFEFA', frame: '#ECEAE3', text: '#1E2128', narration: '#4A4F59', thought: '#8C919B', accent: '#4F72C2', dialogueColor: '#2D4F9E', bubble: 'rgba(79,114,194,0.08)', card: '#F1F3F9', status: 'rgba(74,79,89,0.05)', rule: 'rgba(110,140,200,0.24)', nameColor: '#D9466F', sticker: '#D9466F', page: '#9AA1AD', marginLine: 'rgba(230,110,120,0.3)' }),
    dark: T({ name: '새벽 대본', decor: 'script', bg: '#13161D', bgTop: '#1A2130', frame: '#06080C', text: '#ECEEF3', narration: '#B3B8C4', thought: '#828896', accent: '#8FA9D6', dialogueColor: '#DCE6FF', bubble: 'rgba(143,169,214,0.10)', card: '#1C2230', status: 'rgba(236,238,243,0.06)', rule: 'rgba(236,238,243,0.16)', nameColor: '#FFC08A', sticker: '#FF8FB1', page: '#6E7586', hlAlpha: 0.4, dark: true }),
    night: T({ name: '밤하늘', decor: 'stars', bg: '#0F1529', bgTop: '#151D38', frame: '#070B18', text: '#EEF1FA', narration: '#B9C0D6', thought: '#8890AA', accent: '#8FA8FF', dialogueColor: '#A9C1FF', bubble: 'rgba(143,168,255,0.12)', card: '#18213D', status: 'rgba(185,192,214,0.08)', rule: 'rgba(185,192,214,0.14)', nameColor: '#FFB4CB', sticker: '#FF8FB1', page: '#6C7594', hlAlpha: 0.4, dark: true }),
    wine: T({ name: '와인', decor: 'goldframe', grain: 0.6, bg: '#2A1016', bgTop: '#3A1820', frame: '#14070A', text: '#F7ECE6', narration: '#D6C1BA', thought: '#A68E8A', accent: '#D4A55A', dialogueColor: '#F0CC8E', bubble: 'rgba(212,165,90,0.12)', card: '#3A1A21', status: 'rgba(247,236,230,0.06)', rule: 'rgba(212,165,90,0.45)', nameColor: '#F3C97A', sticker: '#FF9EB1', page: '#9C7F7A', hlAlpha: 0.4, dark: true }),
    forest: T({ name: '포레스트', decor: 'forest', glow: 'rgba(150,200,140,0.14)', vignette: 0.32, grain: 0.6, bg: '#101C16', bgTop: '#1A3026', frame: '#08100C', text: '#E9F2EA', narration: '#B5C7B9', thought: '#83988A', accent: '#9ED39F', dialogueColor: '#C8EEC2', bubble: 'rgba(158,211,159,0.10)', card: '#1A2D24', status: 'rgba(233,242,234,0.06)', rule: 'rgba(233,242,234,0.13)', nameColor: '#FFC48A', sticker: '#FF9EB1', page: '#6E8475', hlAlpha: 0.4, dark: true }),
    black: T({ name: '블랙', decor: 'sheen', bg: '#0B0B0C', frame: '#000000', text: '#F5F5F7', narration: '#C2C2C7', thought: '#8A8A8F', accent: '#D1D1D6', dialogueColor: '#FFFFFF', bubble: 'rgba(255,255,255,0.07)', card: '#1A1A1C', status: 'rgba(255,255,255,0.06)', rule: 'rgba(255,255,255,0.14)', nameColor: '#FF9EB8', sticker: '#FF7AA8', page: '#6E6E73', hlAlpha: 0.42, dark: true })
  };

  /* 내 색: 고른 바탕색 하나로 글씨·대사 색을 밝기에 맞춰 만든다 */
  function hexRgb(h) {
    let c = String(h || '').trim();
    if (c[0] !== '#') c = '#' + c;
    if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
    const n = parseInt(c.slice(1, 7), 16);
    return Number.isFinite(n) ? [(n >> 16) & 255, (n >> 8) & 255, n & 255] : [251, 247, 239];
  }
  const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  function hslOf([r, g, b]) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2;
    if (mx === mn) return [0, 0, l];
    const d = mx - mn, s2 = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    const h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, s2, l];
  }
  const hsl = (h, s2, l) => `hsl(${Math.round(h)},${Math.round(s2 * 100)}%,${Math.round(l * 100)}%)`;
  function customTheme(bgHex) {
    const bg = hexRgb(bgHex);
    const lum = (0.2126 * bg[0] + 0.7152 * bg[1] + 0.0722 * bg[2]) / 255;
    const dark = lum < 0.5;
    const [h, s0] = hslOf(bg);
    const sat = Math.max(0.42, Math.min(0.7, s0 + 0.25));
    const text = dark ? mix(bg, [255, 255, 255], 0.92) : mix(bg, [0, 0, 0], 0.86);
    const tx = toHex(text);
    const tr = text.map(Math.round);
    return T({
      name: '내 색', decor: 'none', bg: toHex(bg), frame: toHex(mix(bg, text, 0.1)),
      text: tx, narration: toHex(mix(bg, text, 0.74)), thought: toHex(mix(bg, text, 0.5)),
      accent: hsl(h, sat, dark ? 0.68 : 0.42), dialogueColor: hsl(h, sat, dark ? 0.8 : 0.3),
      bubble: `rgba(${tr},${dark ? 0.1 : 0.07})`, card: toHex(mix(bg, text, 0.07)),
      status: `rgba(${tr},0.06)`, rule: `rgba(${tr},0.17)`,
      nameColor: dark ? '#FFB3C7' : '#D6336C', sticker: dark ? '#FF8FB1' : '#E2457A',
      page: toHex(mix(bg, text, 0.42)), hlAlpha: dark ? 0.4 : 0.34, dark
    });
  }
  function themeOf(look) {
    if (look && look.theme === 'custom') return customTheme(look.customBg);
    return THEMES[look && look.theme] || THEMES.paper;
  }

  // 예전 이름으로 저장된 색도 읽을 수 있게
  const NAMED = { yellow: '#FFD60A', pink: '#FF6BA6', green: '#34C778', blue: '#409CFF' };
  const PALETTE = [
    ['#FFD60A', '노랑'], ['#FF9F0A', '주황'], ['#FF453A', '빨강'], ['#FF6BA6', '분홍'], ['#B57BFF', '보라'],
    ['#409CFF', '파랑'], ['#5AC8FA', '하늘'], ['#34C778', '초록'], ['#1C1C1E', '검정']
  ];

  function rgba(color, alpha) {
    let c = NAMED[color] || color || '#FFD60A';
    if (c[0] === '#' && c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
    const n = parseInt(c.slice(1, 7), 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
  }

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function textColor(style, theme, look, item) {
    if (item.status) return theme.thought;
    if (item.isTitle) return theme.text;
    if (style.nm) return theme.nameColor;
    const k = style.k;
    if (k === 'd' && (look.dialogueStyle === 'band' || look.dialogueStyle === 'bar')) return theme.text; // 세로선·형광 띠는 선/띠에만 색, 글자는 기본색
    if (k === 'd') return look.dlgColor || (look.dialogueStyle === 'color' ? theme.dialogueColor : theme.text); // 대사 색을 고르면 어느 표시 방식이든 대사 글씨에 쓴다
    if (k === 't') return theme.thought;
    if (style.nf && typeof look.narrAlpha === 'number') return rgba(theme.text, look.narrAlpha);
    return look.muteNarration === false ? theme.text : theme.narration;
  }

  const metricCache = new Map();
  function clearMetrics() { metricCache.clear(); }
  function metrics(ctx, font) {
    if (metricCache.has(font)) return metricCache.get(font);
    ctx.save();
    ctx.font = font;
    const m = ctx.measureText('가Hg');
    ctx.restore();
    const v = { asc: m.fontBoundingBoxAscent || m.actualBoundingBoxAscent || 12, desc: m.fontBoundingBoxDescent || m.actualBoundingBoxDescent || 4 };
    metricCache.set(font, v);
    return v;
  }

  /* ---------- 배경 ---------- */
  function rand(seed) {
    let s = seed >>> 0 || 1;
    return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function sparkle(ctx, x, y, s, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.quadraticCurveTo(x, y, x + s, y);
    ctx.quadraticCurveTo(x, y, x, y + s);
    ctx.quadraticCurveTo(x, y, x - s, y);
    ctx.quadraticCurveTo(x, y, x, y - s);
    ctx.fill();
  }
  function heart(ctx, x, y, s, rot, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s * 1.1, -s * 0.35, -s * 0.45, -s * 1.05, 0, -s * 0.45);
    ctx.bezierCurveTo(s * 0.45, -s * 1.05, s * 1.1, -s * 0.35, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  }
  function petal(ctx, x, y, s, rot, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.bezierCurveTo(s * 0.8, -s * 0.6, s * 0.6, s * 0.7, 0, s);
    ctx.bezierCurveTo(-s * 0.6, s * 0.7, -s * 0.8, -s * 0.6, -s * 0.12, -s * 0.85);
    ctx.lineTo(0, -s * 0.7);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  function sprig(ctx, x, y, size, angle, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = size * 0.025;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(size * 0.5, -size * 0.12, size, 0);
    ctx.stroke();
    for (let i = 1; i <= 5; i++) {
      const t = i / 6, px = size * t, py = -size * 0.12 * 4 * t * (1 - t) * 0.5;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(side * 0.75 - 0.15);
        ctx.beginPath();
        ctx.ellipse(size * 0.07, 0, size * 0.09 * (1.1 - t * 0.4), size * 0.035, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  function drawStars(ctx, w, h, seed) {
    const r = rand(seed * 7919 + 17);
    const n = Math.round((w * h) / 2600);
    for (let i = 0; i < n; i++) {
      const x = r() * w, y = r() * h, s = 0.3 + r() * 0.7, a = 0.06 + r() * 0.22;
      ctx.fillStyle = `rgba(230,236,255,${a})`;
      ctx.beginPath();
      ctx.arc(x, y, s, 0, Math.PI * 2);
      ctx.fill();
    }
    const m = Math.max(2, Math.round((w * h) / 90000));
    for (let i = 0; i < m; i++) {
      const x = r() * w, y = r() * h, s = 2 + r() * 2.2, a = 0.16 + r() * 0.14;
      ctx.strokeStyle = `rgba(235,240,255,${a})`;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(x - s, y); ctx.lineTo(x + s, y);
      ctx.moveTo(x, y - s); ctx.lineTo(x, y + s);
      ctx.stroke();
      ctx.fillStyle = `rgba(245,248,255,${a + 0.15})`;
      ctx.beginPath();
      ctx.arc(x, y, 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    if (seed === 1) {
      // 첫 장 오른쪽 위 옅은 초승달
      const cx = w - 44, cy = 40, rr = 11;
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx.clip();
      ctx.beginPath();
      ctx.rect(cx - rr - 2, cy - rr - 2, rr * 2 + 4, rr * 2 + 4);
      ctx.arc(cx + rr * 0.5, cy - rr * 0.35, rr * 0.92, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(244,238,210,0.3)';
      ctx.fill('evenodd');
      ctx.restore();
    }
  }
  function drawGrain(ctx, w, h, theme, seed, amount) {
    const r = rand(seed * 104729 + 3);
    const n = Math.round((w * h) / 90 * (amount || 1));
    for (let i = 0; i < n; i++) {
      const a = 0.018 + r() * 0.035;
      ctx.fillStyle = theme.dark ? `rgba(255,255,255,${a})` : `rgba(90,70,40,${a})`;
      ctx.fillRect(r() * w, r() * h, 0.6 + r() * 0.9, 0.6 + r() * 0.9);
    }
  }

  function drawDecor(ctx, page, theme) {
    const w = page.w, h = page.h, seed = page.index + 1;
    const r = rand(seed * 2654435 + 97);
    const area = w * h;
    switch (theme.decor) {
      case 'stars': drawStars(ctx, w, h, seed); break;
      case 'book': {
        drawGrain(ctx, w, h, theme, seed, 0.6);
        ctx.strokeStyle = theme.rule;
        ctx.lineWidth = 0.8;
        ctx.strokeRect(12.5, 12.5, w - 25, h - 25);
        ctx.lineWidth = 0.5;
        ctx.strokeRect(16.5, 16.5, w - 33, h - 33);
        for (const [x, y] of [[14.5, 14.5], [w - 14.5, 14.5], [14.5, h - 14.5], [w - 14.5, h - 14.5]]) {
          ctx.fillStyle = theme.accent;
          ctx.globalAlpha = 0.45;
          ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.fillRect(-2.2, -2.2, 4.4, 4.4); ctx.restore();
          ctx.globalAlpha = 1;
        }
        break;
      }
      case 'dots': {
        ctx.fillStyle = 'rgba(60,60,67,0.09)';
        for (let y = 12; y < h; y += 18) for (let x = 12; x < w; x += 18) { ctx.beginPath(); ctx.arc(x, y, 0.75, 0, Math.PI * 2); ctx.fill(); }
        break;
      }
      case 'sparkle': {
        const n = Math.max(6, Math.round(area / 26000));
        for (let i = 0; i < n; i++) sparkle(ctx, r() * w, r() * h, 2.5 + r() * 4.5, `rgba(200,150,62,${0.14 + r() * 0.2})`);
        for (let i = 0; i < n * 2; i++) { ctx.fillStyle = `rgba(200,150,62,${0.1 + r() * 0.12})`; ctx.beginPath(); ctx.arc(r() * w, r() * h, 0.6 + r() * 0.8, 0, Math.PI * 2); ctx.fill(); }
        break;
      }
      case 'hearts': {
        const n = Math.max(8, Math.round(area / 16000));
        for (let i = 0; i < n; i++) heart(ctx, r() * w, r() * h, 4 + r() * 6, (r() - 0.5) * 0.9, `rgba(219,92,122,${0.12 + r() * 0.14})`);
        break;
      }
      case 'petals': {
        const n = Math.max(10, Math.round(area / 13000));
        for (let i = 0; i < n; i++) petal(ctx, r() * w, r() * h, 3.5 + r() * 5, r() * Math.PI * 2, `rgba(240,140,170,${0.2 + r() * 0.2})`);
        break;
      }
      case 'sun': {
        const cx = w * 0.82, cy = Math.min(h * 0.12, 90), R = Math.min(w, 420) * 0.32;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
        g.addColorStop(0, 'rgba(255,190,140,0.45)');
        g.addColorStop(0.45, 'rgba(255,175,150,0.18)');
        g.addColorStop(1, 'rgba(255,175,150,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, Math.min(h, cy + R));
        ctx.strokeStyle = 'rgba(255,255,255,0.55)';
        ctx.lineCap = 'round';
        const n = Math.max(3, Math.round(area / 90000));
        for (let i = 0; i < n; i++) {
          const y = 30 + r() * (h - 60), x = r() * w * 0.8, len = 40 + r() * 70;
          ctx.lineWidth = 1.2 + r() * 1.4;
          ctx.globalAlpha = 0.5 + r() * 0.4;
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(x + len * 0.25, y + 6); ctx.lineTo(x + len * 0.85, y + 6); ctx.stroke();
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'leaves': {
        const c = 'rgba(94,140,106,0.22)';
        sprig(ctx, w - 6, 8, 96, Math.PI * 0.78, c);
        sprig(ctx, w - 2, 34, 64, Math.PI * 0.9, c);
        sprig(ctx, 6, h - 8, 96, -Math.PI * 0.22, c);
        sprig(ctx, 2, h - 34, 64, -Math.PI * 0.1, c);
        break;
      }
      case 'bokeh': {
        const n = Math.max(4, Math.round(area / 50000));
        for (let i = 0; i < n; i++) {
          const x = r() * w, y = r() * h, R = 26 + r() * 54;
          const g = ctx.createRadialGradient(x, y, 0, x, y, R);
          g.addColorStop(0, `rgba(170,140,235,${0.1 + r() * 0.08})`);
          g.addColorStop(1, 'rgba(170,140,235,0)');
          ctx.fillStyle = g;
          ctx.fillRect(x - R, y - R, R * 2, R * 2);
        }
        for (let i = 0; i < n; i++) sparkle(ctx, r() * w, r() * h, 2 + r() * 3, `rgba(139,111,214,${0.18 + r() * 0.15})`);
        break;
      }
      case 'glow': {
        // 위쪽에서 은은하게 비치는 빛
        if (theme.grain) drawGrain(ctx, w, h, theme, seed, theme.grain);
        const R = Math.max(w, 420) * 0.9;
        const g = ctx.createRadialGradient(w * 0.78, -R * 0.15, 0, w * 0.78, -R * 0.15, R);
        g.addColorStop(0, theme.glow || 'rgba(255,255,255,0.4)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, Math.min(h, R));
        if (theme.vignette) {
          const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.4, w / 2, h / 2, Math.max(w, h) * 0.8);
          v.addColorStop(0, 'rgba(0,0,0,0)');
          v.addColorStop(1, `rgba(0,0,0,${theme.vignette})`);
          ctx.fillStyle = v;
          ctx.fillRect(0, 0, w, h);
        }
        break;
      }
      case 'grid': {
        // 옅은 모눈: 가는 칸 + 다섯 칸마다 조금 진한 줄
        const step = 14;
        for (let x = 0.5, k = 0; x < w; x += step, k++) { ctx.fillStyle = k % 5 === 0 ? 'rgba(78,143,166,0.16)' : 'rgba(78,143,166,0.08)'; ctx.fillRect(x, 0, 0.8, h); }
        for (let y = 0.5, k = 0; y < h; y += step, k++) { ctx.fillStyle = k % 5 === 0 ? 'rgba(78,143,166,0.16)' : 'rgba(78,143,166,0.08)'; ctx.fillRect(0, y, w, 0.8); }
        drawGrain(ctx, w, h, theme, seed, 0.3);
        break;
      }
      case 'letter': {
        // 연애편지: 가는 장미색 이중 테두리, 모서리 하트, 아래쪽 밀랍 봉인
        drawGrain(ctx, w, h, theme, seed, 0.5);
        ctx.strokeStyle = theme.rule; ctx.lineWidth = 0.9;
        ctx.strokeRect(14.5, 14.5, w - 29, h - 29);
        ctx.lineWidth = 0.5;
        ctx.strokeRect(18.5, 18.5, w - 37, h - 37);
        for (const [x, y] of [[14.5, 14.5], [w - 14.5, 14.5], [14.5, h - 14.5], [w - 14.5, h - 14.5]]) {
          ctx.fillStyle = theme.bg; ctx.fillRect(x - 6, y - 6, 12, 12);
          heart(ctx, x, y + 1, 5, 0, 'rgba(201,79,106,0.55)');
        }
        // 봉인
        const sx = w / 2, sy = h - 15, R = 11;
        ctx.save();
        ctx.fillStyle = theme.seal;
        ctx.beginPath();
        for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, rad = R * (0.92 + (k % 2) * 0.1); ctx.lineTo(sx + Math.cos(a) * rad, sy + Math.sin(a) * rad); }
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.arc(sx, sy, R * 0.68, 0, Math.PI * 2); ctx.stroke();
        heart(ctx, sx, sy + 1.2, 4.2, 0, 'rgba(255,225,225,0.85)');
        ctx.restore();
        break;
      }
      case 'garden': {
        // 정원: 위쪽 햇살 + 모서리마다 작은 꽃 무리 (잎 없이)
        const R0 = Math.max(w, 420) * 0.9;
        const g = ctx.createRadialGradient(w * 0.82, -R0 * 0.1, 0, w * 0.82, -R0 * 0.1, R0);
        g.addColorStop(0, 'rgba(255,240,190,0.5)'); g.addColorStop(1, 'rgba(255,240,190,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, Math.min(h, R0));
        drawGrain(ctx, w, h, theme, seed, 0.35);
        const flower = (x, y, s, c, rot) => {
          for (let k = 0; k < 5; k++) { const a = rot + k * 1.2566; petal(ctx, x + Math.cos(a) * s * 0.55, y + Math.sin(a) * s * 0.55, s * 0.55, a + Math.PI / 2, c); }
          ctx.fillStyle = 'rgba(245,200,90,0.9)'; ctx.beginPath(); ctx.arc(x, y, s * 0.24, 0, Math.PI * 2); ctx.fill();
        };
        const C = ['rgba(244,160,185,0.75)', 'rgba(255,255,255,0.95)', 'rgba(200,175,240,0.75)', 'rgba(255,190,150,0.75)'];
        const rr = rand(seed * 331 + 7);
        const cluster = (cx, cy, dx, dy) => {
          for (let k = 0; k < 6; k++) {
            const x = cx + dx * rr() * 70, y = cy + dy * rr() * 46, s = 4 + rr() * 6;
            flower(x, y, s, C[k % C.length], rr() * 6);
          }
        };
        cluster(14, 14, 1, 1);
        cluster(w - 14, h - 14, -1, -1);
        const n = Math.max(3, Math.round(area / 60000));
        for (let i = 0; i < n; i++) flower(30 + rr() * (w - 60), 60 + rr() * (h - 120), 2.6 + rr() * 2, 'rgba(244,160,185,0.28)', rr() * 6);
        break;
      }
      case 'magazine': {
        // 흑백 잡지: 위 굵은 줄 + 작은 머리글, 아래 가는 줄, 구석 망점
        if (theme.grain) drawGrain(ctx, w, h, theme, seed, theme.grain);
        ctx.fillStyle = '#111';
        ctx.fillRect(22, 14, w - 44, 3);
        ctx.fillRect(22, 20, w - 44, 0.7);
        ctx.font = '700 7.5px "Helvetica Neue", Arial, sans-serif';
        ctx.textBaseline = 'alphabetic';
        ctx.globalAlpha = 0.75;
        ctx.textAlign = 'left'; ctx.fillText('ISSUE N°' + String(seed).padStart(2, '0'), 22, 31);
        ctx.textAlign = 'right'; ctx.fillText('THE  STORY', w - 22, 31);
        ctx.textAlign = 'left';
        ctx.globalAlpha = 1;
        ctx.fillRect(22, h - 17, w - 44, 0.7);
        // 망점
        for (let y = 0; y < 70; y += 6) for (let x = 0; x < 70; x += 6) {
          const d = Math.hypot(x, y) / 70;
          if (d > 1) continue;
          ctx.globalAlpha = 0.16 * (1 - d);
          ctx.beginPath(); ctx.arc(w - 8 - x, h - 24 - y, 1.6 * (1 - d) + 0.3, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'faded': {
        // 빛바랜 일기장: 누렇게 바랜 가장자리, 갈색 얼룩 점, 커피잔 자국
        const rr = rand(seed * 4111 + 9);
        drawGrain(ctx, w, h, theme, seed, 0.8);
        for (let i = 0; i < area / 2600; i++) {
          const x = rr() * w, y = rr() * h, rad = 0.6 + rr() * 2.2;
          ctx.fillStyle = `rgba(140,95,45,${0.05 + rr() * 0.12})`; ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
        }
        // 눈물 자국: 종이에 떨어져 마른 물방울 (테두리가 조금 진하고 모양이 고르지 않다)
        const tear = (cx, cy, R) => {
          const n = 22, pts = [];
          for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; const rad = R * (0.82 + rr() * 0.3); pts.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad * (0.9 + rr() * 0.15)]); }
          ctx.beginPath(); pts.forEach((q, k) => { const nx = pts[(k + 1) % n]; const mx = (q[0] + nx[0]) / 2, my = (q[1] + nx[1]) / 2; k ? ctx.quadraticCurveTo(q[0], q[1], mx, my) : ctx.moveTo(mx, my); }); ctx.closePath();
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
          g.addColorStop(0, 'rgba(150,110,60,0.03)'); g.addColorStop(0.75, 'rgba(150,110,60,0.06)'); g.addColorStop(1, 'rgba(130,90,45,0.13)');
          ctx.fillStyle = g; ctx.fill();
          ctx.strokeStyle = 'rgba(125,85,40,0.16)'; ctx.lineWidth = 0.9; ctx.stroke();
          ctx.fillStyle = 'rgba(255,250,235,0.18)'; ctx.beginPath(); ctx.ellipse(cx - R * 0.25, cy - R * 0.3, R * 0.35, R * 0.22, -0.5, 0, Math.PI * 2); ctx.fill();
        };
        const drops = (bx, by) => { const c = 2 + Math.floor(rr() * 3); for (let k = 0; k < c; k++) tear(bx + (rr() - 0.5) * 70, by + (rr() - 0.5) * 60, 6 + rr() * 11); };
        drops(w - 90 - rr() * 60, 90 + rr() * 120);
        if (h > 1200) drops(70 + rr() * 120, h * (0.55 + rr() * 0.3));
        // 바랜 가장자리
        const e = 46;
        [[0, 0, w, e, 0, 0, 0, e], [0, h - e, w, e, 0, h, 0, h - e], [0, 0, e, h, 0, 0, e, 0], [w - e, 0, e, h, w, 0, w - e, 0]].forEach(([x, y, ww, hh, x1, y1, x2, y2]) => {
          const g = ctx.createLinearGradient(x1, y1, x2, y2);
          g.addColorStop(0, 'rgba(160,110,50,0.22)'); g.addColorStop(1, 'rgba(160,110,50,0)');
          ctx.fillStyle = g; ctx.fillRect(x, y, ww, hh);
        });
        break;
      }
      case 'diary': {
        // 다이어리: 점 모눈 + 날짜 칸
        ctx.fillStyle = 'rgba(120,95,75,0.16)';
        for (let y = 30; y < h - 10; y += 16) for (let x = 14; x < w - 6; x += 16) ctx.fillRect(x, y, 1.3, 1.3);
        ctx.strokeStyle = 'rgba(120,95,75,0.35)'; ctx.lineWidth = 0.8;
        ctx.font = '600 8px "Helvetica Neue", Arial, sans-serif';
        ctx.fillStyle = 'rgba(120,95,75,0.6)'; ctx.textAlign = 'right';
        ctx.fillText('DATE  .   .', w - 22, h - 14);
        ctx.beginPath(); ctx.moveTo(w - 78, h - 11); ctx.lineTo(w - 20, h - 11); ctx.stroke();
        ctx.textAlign = 'left';
        break;
      }
      case 'script': {
        // 새벽에 읽는 영화 대본: 위쪽 푸른 새벽빛, 왼쪽 철 구멍 3개, 위 작은 장면 머리글
        const R0 = Math.max(w, 420) * 0.95;
        const g = ctx.createRadialGradient(w * 0.5, -R0 * 0.25, 0, w * 0.5, -R0 * 0.25, R0);
        g.addColorStop(0, 'rgba(120,150,210,0.22)'); g.addColorStop(1, 'rgba(120,150,210,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, Math.min(h, R0));
        drawGrain(ctx, w, h, theme, seed, 0.8);
        const holes = h > 500 ? [h * 0.12, h * 0.5, h * 0.88] : [h * 0.2, h * 0.8];
        for (const y of holes) {
          ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.beginPath(); ctx.arc(11, y, 3.6, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = 'rgba(200,170,110,0.45)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(11, y, 4.6, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.font = '600 7.5px "Courier New", Courier, monospace';
        ctx.fillStyle = 'rgba(220,226,240,0.42)';
        ctx.textAlign = 'left'; ctx.fillText('INT. — DAWN', 24, 20);
        ctx.textAlign = 'right'; ctx.fillText(String(seed).padStart(2, '0') + '.', w - 22, 20);
        ctx.textAlign = 'left';
        const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.4, w / 2, h / 2, Math.max(w, h) * 0.8);
        v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.3)');
        ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
        break;
      }
      case 'spot': {
        // 위에서 비추는 은은한 조명 + 가장자리 어둡게
        drawGrain(ctx, w, h, theme, seed, 0.8);
        const R = Math.max(w, 420) * 0.85;
        const g = ctx.createRadialGradient(w / 2, -R * 0.2, 0, w / 2, -R * 0.2, R);
        g.addColorStop(0, 'rgba(120,160,255,0.16)');
        g.addColorStop(1, 'rgba(120,160,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, Math.min(h, R));
        const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
        v.addColorStop(0, 'rgba(0,0,0,0)');
        v.addColorStop(1, 'rgba(0,0,0,0.35)');
        ctx.fillStyle = v;
        ctx.fillRect(0, 0, w, h);
        break;
      }
      case 'forest': {
        // 안개 빛 + 모서리에 어두운 잎 가지
        drawGrain(ctx, w, h, theme, seed, 0.6);
        const R = Math.max(w, 420) * 0.9;
        const g = ctx.createRadialGradient(w * 0.3, -R * 0.15, 0, w * 0.3, -R * 0.15, R);
        g.addColorStop(0, 'rgba(160,215,150,0.16)');
        g.addColorStop(1, 'rgba(160,215,150,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, Math.min(h, R));
        const c = 'rgba(158,211,159,0.20)';
        sprig(ctx, w - 6, 8, 104, Math.PI * 0.78, c);
        sprig(ctx, w - 2, 36, 70, Math.PI * 0.9, c);
        sprig(ctx, 6, h - 8, 104, -Math.PI * 0.22, c);
        sprig(ctx, 2, h - 36, 70, -Math.PI * 0.1, c);
        const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.4, w / 2, h / 2, Math.max(w, h) * 0.8);
        v.addColorStop(0, 'rgba(0,0,0,0)');
        v.addColorStop(1, 'rgba(0,0,0,0.3)');
        ctx.fillStyle = v;
        ctx.fillRect(0, 0, w, h);
        break;
      }
      case 'sheen': {
        // 검정 유리에 비친 빛줄기 + 작은 은빛 반짝임
        ctx.save();
        ctx.translate(w * 0.15, 0);
        ctx.rotate(-Math.PI / 7);
        const lg = ctx.createLinearGradient(0, 0, 160, 0);
        lg.addColorStop(0, 'rgba(255,255,255,0)');
        lg.addColorStop(0.5, 'rgba(255,255,255,0.05)');
        lg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = lg;
        ctx.fillRect(0, -200, 160, Math.min(h, 900) + 400);
        ctx.fillStyle = 'rgba(255,255,255,0.025)';
        ctx.fillRect(190, -200, 34, Math.min(h, 900) + 400);
        ctx.restore();
        const n = Math.max(60, Math.round(area / 2800));
        for (let i = 0; i < n; i++) {
          const x = r() * w, y = r() * h, k = r();
          if (k < 0.25) sparkle(ctx, x, y, 1.6 + r() * 2.6, `rgba(235,235,250,${0.16 + r() * 0.2})`);
          else { ctx.fillStyle = `rgba(235,235,250,${0.1 + r() * 0.22})`; ctx.beginPath(); ctx.arc(x, y, 0.5 + r() * 0.8, 0, Math.PI * 2); ctx.fill(); }
        }
        break;
      }
      case 'editorial': {
        // 잡지처럼 위아래 가는 두 줄
        if (theme.grain) drawGrain(ctx, w, h, theme, seed, theme.grain);
        ctx.fillStyle = theme.rule;
        ctx.fillRect(22, 16, w - 44, 1.4); ctx.fillRect(22, 19.5, w - 44, 0.6);
        ctx.fillRect(22, h - 20, w - 44, 0.6); ctx.fillRect(22, h - 17, w - 44, 1.4);
        break;
      }
      case 'goldframe': {
        if (theme.grain) drawGrain(ctx, w, h, theme, seed, theme.grain);
        const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.4, w / 2, h / 2, Math.max(w, h) * 0.8);
        v.addColorStop(0, 'rgba(0,0,0,0)');
        v.addColorStop(1, 'rgba(0,0,0,0.3)');
        ctx.fillStyle = v;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = theme.rule;
        ctx.lineWidth = 0.7;
        ctx.strokeRect(13.5, 13.5, w - 27, h - 27);
        ctx.lineWidth = 0.4;
        ctx.strokeRect(17.5, 17.5, w - 35, h - 35);
        ctx.fillStyle = theme.accent;
        for (const [x, y] of [[w / 2, 13.5], [w / 2, h - 13.5]]) {
          ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4); ctx.globalAlpha = 0.8; ctx.fillRect(-2.6, -2.6, 5.2, 5.2); ctx.restore();
        }
        ctx.globalAlpha = 1;
        break;
      }
      case 'vignette': {
        drawGrain(ctx, w, h, theme, seed, 0.8);
        const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.75);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(1, 'rgba(0,0,0,0.35)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        break;
      }
    }
  }

  function drawBackground(ctx, page, theme, look) {
    if (theme.bgTop) {
      const g = ctx.createLinearGradient(0, 0, 0, Math.min(page.h, 1400));
      g.addColorStop(0, theme.bgTop);
      g.addColorStop(1, theme.bg);
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, page.w, page.h);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, page.w, Math.min(page.h, 1400));
    } else {
      ctx.fillStyle = theme.bg;
      ctx.fillRect(0, 0, page.w, page.h);
    }
    if (look.decor !== 'simple') drawDecor(ctx, page, theme);
    if (look.pattern === 'grain') drawGrain(ctx, page.w, page.h, theme, page.index + 1);
  }

  /* ---------- 형광펜·밑줄 ---------- */
  function runsOf(it, key) {
    const out = [];
    let run = null;
    for (const seg of it.line.segs) {
      const s = seg.style || {};
      const v = s[key];
      const sig = v ? [v, s[key === 'hl' ? 'ha' : 'ua'], s.uw].join('|') : null;
      if (sig && run && run.sig === sig && Math.abs(run.x + run.w - seg.x) < 0.5) run.w += seg.w;
      else { if (run) out.push(run); run = sig ? { sig, color: v, alpha: s[key === 'hl' ? 'ha' : 'ua'], style: s.uw, x: seg.x, w: seg.w } : null; }
    }
    if (run) out.push(run);
    return out;
  }

  function lineGeom(ctx, it) {
    const mt = metrics(ctx, L.fontString({}, it.size, it.family));
    const glyphH = mt.asc + mt.desc;
    const baseline = it.y + (it.h - glyphH) / 2 + mt.asc;
    return { mt, glyphH, top: it.y + (it.h - glyphH) / 2, baseline };
  }

  function drawMarksBehind(ctx, it, theme) {
    const g = lineGeom(ctx, it);
    for (const r of runsOf(it, 'hl')) {
      ctx.fillStyle = rgba(r.color, r.alpha !== undefined ? r.alpha : theme.hlAlpha);
      roundRect(ctx, it.x + r.x - 1.5, g.top + g.glyphH * 0.08, r.w + 3, g.glyphH * 0.9, 3);
      ctx.fill();
    }
    // 형광 밑줄: 글자 아래쪽 절반만
    for (const r of runsOf(it, 'ul')) {
      if (r.style !== 'marker') continue;
      const a = (r.alpha !== undefined ? r.alpha : 0.85) * 0.55;
      ctx.fillStyle = rgba(r.color, a);
      const y0 = g.baseline - g.mt.asc * 0.38;
      roundRect(ctx, it.x + r.x - 1, y0, r.w + 2, g.baseline + g.mt.desc * 0.35 - y0, 2);
      ctx.fill();
    }
  }

  function drawUnderlines(ctx, it) {
    const g = lineGeom(ctx, it);
    // 글자에 딱 붙지 않게 조금 띄운다
    const y = g.baseline + Math.max(3, g.mt.desc * 0.55) + it.size * 0.17;
    for (const r of runsOf(it, 'ul')) {
      if (r.style === 'marker') continue;
      ctx.save();
      ctx.strokeStyle = rgba(r.color, r.alpha !== undefined ? r.alpha : 0.85);
      const lw = Math.max(1.3, it.size * 0.09);
      ctx.lineWidth = lw;
      ctx.lineCap = 'round';
      const x0 = it.x + r.x, x1 = it.x + r.x + r.w;
      ctx.beginPath();
      if (r.style === 'wave') {
        const amp = it.size * 0.11, len = it.size * 0.42;
        ctx.moveTo(x0, y);
        let i = 0;
        for (let x = x0; x < x1; x += len / 2, i++) {
          const nx = Math.min(x1, x + len / 2);
          ctx.quadraticCurveTo((x + nx) / 2, y + (i % 2 ? amp : -amp) * 1.6, nx, y);
        }
      } else if (r.style === 'dot') {
        ctx.setLineDash([0.01, lw * 2.6]);
        ctx.lineWidth = lw * 1.5;
        ctx.moveTo(x0 + lw, y); ctx.lineTo(x1, y);
      } else if (r.style === 'double') {
        ctx.lineWidth = lw * 0.75;
        ctx.moveTo(x0, y - lw * 0.9); ctx.lineTo(x1, y - lw * 0.9);
        ctx.moveTo(x0, y + lw * 1.1); ctx.lineTo(x1, y + lw * 1.1);
      } else {
        ctx.moveTo(x0, y); ctx.lineTo(x1, y);
      }
      ctx.stroke();
      ctx.restore();
    }
  }

  /* ---------- 스티커 ---------- */
  const STICKER_SIZES = { s: 1.35, m: 1.85, l: 2.5 };

  function stickerLayout(ctx, st, opt) {
    const base = opt.size * (STICKER_SIZES[st.size] || STICKER_SIZES.m) * (st.style === 'hand' ? 1 : 0.62);
    const font = st.style === 'hand' ? `400 ${base}px "CC Hand", "CC Sans", sans-serif` : `700 ${base}px "CC Sans", sans-serif`;
    ctx.save();
    ctx.font = font;
    const lines = String(st.text || '').split('\n');
    const widths = lines.map(l => ctx.measureText(l).width);
    ctx.restore();
    const lineH = base * (st.style === 'hand' ? 1.05 : 1.3);
    const padX = st.style === 'hand' ? base * 0.15 : base * 0.75;
    const padY = st.style === 'hand' ? base * 0.1 : base * 0.45;
    const w = Math.max(...widths, base) + padX * 2;
    const h = lines.length * lineH + padY * 2;
    return { font, lines, lineH, padX, padY, w, h, base };
  }

  function drawSticker(ctx, st, opt, theme) {
    const lay = stickerLayout(ctx, st, opt);
    const rot = (st.rot || 0) * Math.PI / 180;
    st.box = { cx: st.x, cy: st.y, w: lay.w, h: lay.h, rot };
    ctx.save();
    ctx.translate(st.x, st.y);
    ctx.rotate(rot);
    const x0 = -lay.w / 2, y0 = -lay.h / 2;
    let fg = theme.sticker;
    if (st.style === 'bubble') {
      ctx.shadowColor = 'rgba(0,0,0,0.14)';
      ctx.shadowBlur = lay.base * 0.5;
      ctx.shadowOffsetY = lay.base * 0.12;
      ctx.fillStyle = '#FFFFFF';
      roundRect(ctx, x0, y0, lay.w, lay.h, Math.min(lay.h / 2, lay.base * 1.1));
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x0 + lay.w * 0.22, y0 + lay.h - 1);
      ctx.lineTo(x0 + lay.w * 0.16, y0 + lay.h + lay.base * 0.55);
      ctx.lineTo(x0 + lay.w * 0.34, y0 + lay.h - 1);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      fg = '#1C1C1E';
    } else if (st.style === 'neon') {
      ctx.shadowColor = theme.sticker;
      ctx.shadowBlur = lay.base * 0.8;
      ctx.fillStyle = theme.sticker;
      roundRect(ctx, x0, y0, lay.w, lay.h, lay.h / 2);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      fg = '#FFFFFF';
    }
    ctx.font = lay.font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    lay.lines.forEach((ln, i) => {
      const y = y0 + lay.padY + lay.lineH * (i + 0.5);
      if (st.style === 'hand') {
        ctx.lineJoin = 'round';
        ctx.lineWidth = lay.base * 0.09;
        ctx.strokeStyle = theme.bg;
        ctx.strokeText(ln, 0, y);
      }
      ctx.fillStyle = fg;
      ctx.fillText(ln, 0, y);
    });
    ctx.restore();
  }

  /*
   * 한 쪽 그리기. ctx 에는 배율이 이미 걸려 있다.
   * look: { theme, dialogueStyle, muteNarration, pageNumbers, pattern, frame }
   * page.frame 이 있으면 바깥 여백 + 카드 모양으로 그린다.
   */
  /* 창 테두리: 원고는 (F, F+T) 에서 시작. 아래는 F + chromeB */
  const WINDOW_KINDS = ['mac', 'win', 'polaroid', 'film', 'rpg', 'phone', 'browser', 'diary'];
  function drawWindow(ctx, page, theme, kind) {
    const F = page.frame, T = page.chrome || 0, B = page.chromeB || 0, w = page.w, h = page.h;
    const W = w + F * 2, H = h + F * 2 + T + B;
    const top = F + T; // 원고 시작 y
    if (kind === 'mac') {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      if (theme.dark) { g.addColorStop(0, '#24262C'); g.addColorStop(1, '#17181C'); }
      else { g.addColorStop(0, '#EEF0F4'); g.addColorStop(1, '#DFE3EA'); }
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.28)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 8;
      ctx.fillStyle = theme.bg; roundRect(ctx, F, F, w, T + h, 11); ctx.fill();
      ctx.restore();
      ctx.save();
      roundRect(ctx, F, F, w, T + h, 11); ctx.clip();
      const tg = ctx.createLinearGradient(0, F, 0, F + T);
      if (theme.dark) { tg.addColorStop(0, '#3A3A3E'); tg.addColorStop(1, '#2E2E32'); }
      else { tg.addColorStop(0, '#F3F2F1'); tg.addColorStop(1, '#E6E5E3'); }
      ctx.fillStyle = tg; ctx.fillRect(F, F, w, T);
      ctx.fillStyle = theme.dark ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.13)'; ctx.fillRect(F, F + T - 0.6, w, 0.6);
      [['#FF5F57', '#E0443E'], ['#FEBC2E', '#DEA123'], ['#28C840', '#1AAB29']].forEach(([c, b], i) => {
        ctx.beginPath(); ctx.arc(F + 18 + i * 20, F + T / 2, 6, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill();
        ctx.lineWidth = 0.6; ctx.strokeStyle = b; ctx.stroke();
      });
      ctx.restore();
      ctx.strokeStyle = theme.dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)'; ctx.lineWidth = 0.6;
      roundRect(ctx, F, F, w, T + h, 11); ctx.stroke();
    } else if (kind === 'win') {
      ctx.fillStyle = '#008080'; ctx.fillRect(0, 0, W, H);
      const x0 = F - 6, y0 = F - 6, ww = w + 12, hh = T + h + 12;
      ctx.fillStyle = '#C0C0C0'; ctx.fillRect(x0, y0, ww, hh);
      const bevel = (x, y, bw, bh, lt, rb, lt2, rb2) => {
        ctx.fillStyle = lt; ctx.fillRect(x, y, bw, 1); ctx.fillRect(x, y, 1, bh);
        ctx.fillStyle = rb; ctx.fillRect(x, y + bh - 1, bw, 1); ctx.fillRect(x + bw - 1, y, 1, bh);
        if (lt2) { ctx.fillStyle = lt2; ctx.fillRect(x + 1, y + 1, bw - 2, 1); ctx.fillRect(x + 1, y + 1, 1, bh - 2); }
        if (rb2) { ctx.fillStyle = rb2; ctx.fillRect(x + 1, y + bh - 2, bw - 2, 1); ctx.fillRect(x + bw - 2, y + 1, 1, bh - 2); }
      };
      bevel(x0, y0, ww, hh, '#DFDFDF', '#000000', '#FFFFFF', '#808080');
      const ty = F - 3, th = T - 7;
      const tg = ctx.createLinearGradient(F - 3, 0, F + w + 3, 0);
      tg.addColorStop(0, '#000080'); tg.addColorStop(1, '#1084D0');
      ctx.fillStyle = tg; ctx.fillRect(F - 3, ty, w + 6, th);
      ctx.textBaseline = 'middle';
      const bs = th - 4;
      ['×', '□', '_'].forEach((g2, i) => {
        const bx = F + w - 1 - (i + 1) * (bs + 3) + (i ? 0 : 1), by = ty + 2;
        ctx.fillStyle = '#C0C0C0'; ctx.fillRect(bx, by, bs + 2, bs);
        bevel(bx, by, bs + 2, bs, '#FFFFFF', '#000000', '#DFDFDF', '#808080');
        ctx.fillStyle = '#000'; ctx.font = '700 10px Tahoma, Arial, sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(g2, bx + (bs + 2) / 2, by + bs / 2 + (g2 === '_' ? -2 : 0.5));
      });
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      // 글 칸: 안으로 들어간 테두리
      bevel(F - 2, F + T - 2, w + 4, h + 4, '#808080', '#FFFFFF', '#000000', '#DFDFDF');
    } else if (kind === 'polaroid') {
      // 폴라로이드: 흰 테두리, 아래 넓게, 손글씨 날짜
      ctx.fillStyle = '#FBFAF6'; ctx.fillRect(0, 0, W, H);
      const rr = rand(7 + page.index);
      for (let i = 0; i < W * H / 120; i++) { ctx.fillStyle = `rgba(120,110,90,${0.02 + rr() * 0.03})`; ctx.fillRect(rr() * W, rr() * H, 1, 1); }
      ctx.fillStyle = 'rgba(0,0,0,0.10)'; ctx.fillRect(F - 1, top - 1, w + 2, h + 2);
      ctx.fillStyle = '#4A4640'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = '400 30px "CC Hand", "Nanum Pen Script", cursive';
      ctx.fillText(page.caption || '', W / 2, top + h + (H - top - h) / 2 + 2);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    } else if (kind === 'film') {
      // 필름: 검은 띠 + 양옆 네모 구멍 + 주황 숫자
      ctx.fillStyle = '#121110'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(240,236,226,0.92)';
      for (let y = 10; y < H - 12; y += 24) { roundRect(ctx, F / 2 - 6, y, 12, 15, 2.5); ctx.fill(); roundRect(ctx, W - F / 2 - 6, y, 12, 15, 2.5); ctx.fill(); }
      ctx.save(); ctx.fillStyle = '#E8A23A'; ctx.font = '700 8px "Courier New", monospace'; ctx.globalAlpha = 0.85;
      for (let y = 60, n = page.index * 4 + 1; y < H - 20; y += 120, n++) { ctx.save(); ctx.translate(F - 5, y); ctx.rotate(-Math.PI / 2); ctx.fillText('▸ ' + n + 'A', 0, 0); ctx.restore(); }
      ctx.restore();
    } else if (kind === 'rpg') {
      // 레트로 게임 대화창: 짙은 바탕 + 픽셀 흰 테두리 + 오른쪽 아래 ▼
      ctx.fillStyle = '#0E0F1E'; ctx.fillRect(0, 0, W, H);
      const x0 = 8, y0 = 8, bw = W - 16, bh = H - 16, p = 4;
      ctx.fillStyle = theme.bg; ctx.fillRect(x0 + p, y0 + p, bw - 2 * p, bh - 2 * p);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x0 + p, y0, bw - 2 * p, p); ctx.fillRect(x0 + p, y0 + bh - p, bw - 2 * p, p);
      ctx.fillRect(x0, y0 + p, p, bh - 2 * p); ctx.fillRect(x0 + bw - p, y0 + p, p, bh - 2 * p);
      ctx.fillRect(x0 + p, y0 + p, p, p); ctx.fillRect(x0 + bw - 2 * p, y0 + p, p, p); ctx.fillRect(x0 + p, y0 + bh - 2 * p, p, p); ctx.fillRect(x0 + bw - 2 * p, y0 + bh - 2 * p, p, p);
      ctx.fillStyle = '#0E0F1E';
      ctx.fillRect(x0 + 2 * p, y0 + 2 * p, bw - 4 * p, 2); ctx.fillRect(x0 + 2 * p, y0 + bh - 2 * p - 2, bw - 4 * p, 2);
      ctx.fillRect(x0 + 2 * p, y0 + 2 * p, 2, bh - 4 * p); ctx.fillRect(x0 + bw - 2 * p - 2, y0 + 2 * p, 2, bh - 4 * p);
      ctx.fillStyle = theme.dark ? '#FFFFFF' : theme.accent;
      const ax = W - 34, ay = H - 26, a = 5;
      for (let i = 0; i < 4; i++) ctx.fillRect(ax - (3 - i) * 2 + 0, ay + i * 2, (3 - i) * 4 + 2, 2);
    } else if (kind === 'phone') {
      // 휴대폰 화면: 검은 몸체, 둥근 화면, 위 시계·배터리, 아래 홈 막대
      ctx.fillStyle = theme.dark ? '#1A1B1F' : '#E7E8EC'; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
      ctx.fillStyle = '#121214'; roundRect(ctx, 6, 6, W - 12, H - 12, 40); ctx.fill(); ctx.restore();
      ctx.fillStyle = '#2A2A2E'; ctx.lineWidth = 1.5; ctx.strokeStyle = '#3A3A40'; roundRect(ctx, 6, 6, W - 12, H - 12, 40); ctx.stroke();
      ctx.fillStyle = theme.bg; roundRect(ctx, 16, 16, W - 32, H - 32, 30); ctx.fill();
      ctx.fillStyle = '#000'; roundRect(ctx, W / 2 - 46, 24, 92, 24, 12); ctx.fill();
      ctx.fillStyle = theme.text; ctx.font = '700 13px -apple-system, "SF Pro Text", "CC Sans", sans-serif'; ctx.textBaseline = 'middle';
      ctx.fillText('9:41', 40, 37);
      const bx = W - 62;
      for (let i = 0; i < 4; i++) ctx.fillRect(bx + i * 4.5, 41 - (i + 1) * 2.6, 3, (i + 1) * 2.6);
      ctx.globalAlpha = 0.9; ctx.lineWidth = 1; ctx.strokeStyle = theme.text; roundRect(ctx, bx + 22, 32, 22, 11, 3.2); ctx.stroke();
      ctx.fillRect(bx + 24, 34, 15, 7); ctx.fillRect(bx + 45, 35.5, 1.6, 4); ctx.globalAlpha = 1;
      ctx.textBaseline = 'alphabetic';
      ctx.globalAlpha = 0.45; roundRect(ctx, W / 2 - 60, H - 30, 120, 5, 2.5); ctx.fill(); ctx.globalAlpha = 1;
    } else if (kind === 'diary') {
      // 일기장: 가죽 겉표지 + 바느질선 + 겹친 종이 + 오른쪽에 끼운 볼펜 + 아래로 나온 리본 책갈피
      const D = theme.dark;
      ctx.fillStyle = D ? '#121316' : '#E8E3DB'; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
      const cg = ctx.createLinearGradient(0, 0, W, 0);
      if (D) { cg.addColorStop(0, '#24262C'); cg.addColorStop(0.5, '#2E3038'); cg.addColorStop(1, '#25272D'); }
      else { cg.addColorStop(0, '#6E4A30'); cg.addColorStop(0.5, '#86593A'); cg.addColorStop(1, '#704B31'); }
      ctx.fillStyle = cg; roundRect(ctx, 4, 4, W - 8, H - 8, 16); ctx.fill(); ctx.restore();
      // 가죽 결
      const rr = rand(31 + page.index);
      ctx.save(); roundRect(ctx, 4, 4, W - 8, H - 8, 16); ctx.clip();
      for (let i = 0; i < W * H / 90; i++) { ctx.fillStyle = rr() < 0.5 ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.04)'; ctx.fillRect(rr() * W, rr() * H, 1.2, 1.2); }
      ctx.restore();
      // 바느질선
      ctx.save(); ctx.setLineDash([5, 4]); ctx.lineWidth = 1; ctx.strokeStyle = D ? 'rgba(220,220,230,0.28)' : 'rgba(255,236,210,0.5)';
      roundRect(ctx, 11, 11, W - 22, H - 22, 11); ctx.stroke(); ctx.restore();
      // 겹친 종이 (오른쪽·아래로 살짝)
      ctx.fillStyle = D ? '#07080B' : '#E6DCCB'; ctx.fillRect(F + 3, top + 3, w + 2, h + 2);
      ctx.fillStyle = D ? '#3A3D45' : '#F1E9DA'; ctx.fillRect(F + 1.5, top + 1.5, w + 1, h + 1);
      ctx.fillStyle = theme.bg; ctx.fillRect(F, top, w, h);
      // 리본 책갈피: 종이 아래로 빠져나온 끝
      const rx = F + Math.round(w * 0.72), ry = top + h + 2, rl = Math.max(10, H - ry - 6);
      ctx.fillStyle = '#B8323F';
      ctx.beginPath(); ctx.moveTo(rx, ry - 2); ctx.lineTo(rx + 11, ry - 2); ctx.lineTo(rx + 11, ry + rl); ctx.lineTo(rx + 5.5, ry + rl - 6); ctx.lineTo(rx, ry + rl); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(rx + 1.5, ry - 2, 1.5, rl - 2);
      // 볼펜: 오른쪽 겉표지 띠에 세로로 끼움
      const pw = 12, cx = F + w + Math.round((W - F - w) / 2) + 1, x0 = cx - pw / 2;
      const py = top + 16, pl = Math.min(300, Math.max(160, h * 0.55));
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.35)'; ctx.shadowBlur = 6; ctx.shadowOffsetX = 1.5; ctx.shadowOffsetY = 2;
      const bg2 = ctx.createLinearGradient(x0, 0, x0 + pw, 0);
      bg2.addColorStop(0, '#16213D'); bg2.addColorStop(0.45, '#3A5294'); bg2.addColorStop(1, '#16213D');
      ctx.fillStyle = bg2; roundRect(ctx, x0, py + 10, pw, pl - 40, 3); ctx.fill();
      ctx.restore();
      const metal = (y, hh) => { const mg = ctx.createLinearGradient(x0, 0, x0 + pw, 0); mg.addColorStop(0, '#8C9198'); mg.addColorStop(0.45, '#F2F4F6'); mg.addColorStop(1, '#7E838A'); ctx.fillStyle = mg; ctx.fillRect(x0, y, pw, hh); };
      // 위 노크 버튼
      const kg = ctx.createLinearGradient(x0, 0, x0 + pw, 0); kg.addColorStop(0, '#8C9198'); kg.addColorStop(0.45, '#F2F4F6'); kg.addColorStop(1, '#7E838A');
      ctx.fillStyle = kg; roundRect(ctx, x0 + 2.5, py, pw - 5, 12, 2.5); ctx.fill();
      metal(py + 10, 5);
      // 그립(고무)과 금속 끝
      const gy = py + pl - 62;
      ctx.fillStyle = '#121212'; ctx.fillRect(x0 + 0.5, gy, pw - 1, 32);
      ctx.fillStyle = 'rgba(255,255,255,0.10)'; for (let y = gy + 3; y < gy + 30; y += 4) ctx.fillRect(x0 + 0.5, y, pw - 1, 1);
      metal(gy + 32, 4);
      const tg2 = ctx.createLinearGradient(x0, 0, x0 + pw, 0); tg2.addColorStop(0, '#8C9198'); tg2.addColorStop(0.45, '#F2F4F6'); tg2.addColorStop(1, '#7E838A');
      ctx.fillStyle = tg2; ctx.beginPath(); ctx.moveTo(x0 + 0.5, gy + 36); ctx.lineTo(x0 + pw - 0.5, gy + 36); ctx.lineTo(cx + 1.5, gy + 52); ctx.lineTo(cx - 1.5, gy + 52); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#222'; ctx.fillRect(cx - 0.8, gy + 52, 1.6, 3);
      // 클립
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 2; ctx.shadowOffsetX = 1;
      const clg = ctx.createLinearGradient(cx - 2, 0, cx + 2, 0); clg.addColorStop(0, '#A3A8AE'); clg.addColorStop(0.5, '#FFFFFF'); clg.addColorStop(1, '#A3A8AE');
      ctx.fillStyle = clg; roundRect(ctx, cx - 2, py + 14, 4, 58, 2); ctx.fill(); ctx.restore();
      // 펜 고리(가죽 띠)가 펜을 감싼다
      const ly = py + 92;
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 3; ctx.shadowOffsetY = 1;
      ctx.fillStyle = D ? '#3A3D46' : '#5C3C26'; ctx.fillRect(F + w + 2, ly, W - F - w - 8, 16); ctx.restore();
      ctx.save(); ctx.setLineDash([3, 2.5]); ctx.lineWidth = 0.8; ctx.strokeStyle = D ? 'rgba(220,220,230,0.35)' : 'rgba(255,236,210,0.55)';
      ctx.beginPath(); ctx.moveTo(F + w + 3, ly + 3); ctx.lineTo(W - 7, ly + 3); ctx.moveTo(F + w + 3, ly + 13); ctx.lineTo(W - 7, ly + 13); ctx.stroke(); ctx.restore();
    } else if (kind === 'browser') {
      // 브라우저 창 (윈도우 크롬 느낌): 탭 줄 + 오른쪽 창 버튼 + 주소창, 글자는 넣지 않는다
      const D = theme.dark;
      ctx.fillStyle = D ? '#1B1C1F' : '#D9DDE3'; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.22)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
      ctx.fillStyle = theme.bg; roundRect(ctx, F, F, w, T + h, 8); ctx.fill(); ctx.restore();
      ctx.save(); roundRect(ctx, F, F, w, T + h, 8); ctx.clip();
      const bar = D ? '#202124' : '#DEE1E6', act = D ? '#35363A' : '#FFFFFF', ink = D ? '#BDC1C6' : '#5F6368';
      ctx.fillStyle = bar; ctx.fillRect(F, F, w, 38);
      // 탭 두 개 (앞 탭은 밝게)
      const tab = (x, tw, on) => {
        ctx.fillStyle = on ? act : (D ? '#2A2B2E' : '#E8EAED');
        ctx.beginPath(); ctx.moveTo(x - 6, F + 38); ctx.quadraticCurveTo(x, F + 38, x, F + 32); ctx.lineTo(x, F + 14); ctx.quadraticCurveTo(x, F + 8, x + 6, F + 8);
        ctx.lineTo(x + tw - 6, F + 8); ctx.quadraticCurveTo(x + tw, F + 8, x + tw, F + 14); ctx.lineTo(x + tw, F + 32); ctx.quadraticCurveTo(x + tw, F + 38, x + tw + 6, F + 38); ctx.closePath(); ctx.fill();
        ctx.fillStyle = on ? (D ? '#8AB4F8' : '#1A73E8') : ink; ctx.globalAlpha = on ? 0.9 : 0.5;
        ctx.beginPath(); ctx.arc(x + 16, F + 23, 5, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.35; ctx.fillStyle = ink; roundRect(ctx, x + 28, F + 20, Math.max(20, tw - 64), 6, 3); ctx.fill();
        ctx.globalAlpha = 0.7; ctx.strokeStyle = ink; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + tw - 20, F + 19); ctx.lineTo(x + tw - 13, F + 26); ctx.moveTo(x + tw - 13, F + 19); ctx.lineTo(x + tw - 20, F + 26); ctx.stroke();
        ctx.globalAlpha = 1;
      };
      const tw = Math.min(170, (w - 160) / 2);
      tab(F + 10 + tw + 4, tw, false); tab(F + 10, tw, true);
      ctx.strokeStyle = ink; ctx.lineWidth = 1.4; ctx.globalAlpha = 0.75;
      const px = F + 10 + tw * 2 + 22; ctx.beginPath(); ctx.moveTo(px, F + 23); ctx.lineTo(px + 10, F + 23); ctx.moveTo(px + 5, F + 18); ctx.lineTo(px + 5, F + 28); ctx.stroke();
      // 오른쪽 창 버튼 — ▢ ✕
      const cx = F + w - 14;
      ctx.beginPath(); ctx.moveTo(cx - 5, F + 14); ctx.lineTo(cx + 5, F + 24); ctx.moveTo(cx + 5, F + 14); ctx.lineTo(cx - 5, F + 24); ctx.stroke();
      ctx.strokeRect(cx - 47, F + 14.5, 9, 9);
      ctx.beginPath(); ctx.moveTo(cx - 84, F + 19.5); ctx.lineTo(cx - 74, F + 19.5); ctx.stroke();
      ctx.globalAlpha = 1;
      // 주소줄
      ctx.fillStyle = act; ctx.fillRect(F, F + 38, w, T - 38);
      ctx.strokeStyle = ink; ctx.lineWidth = 1.5; ctx.globalAlpha = 0.8;
      const ay = F + 38 + (T - 38) / 2;
      ctx.beginPath(); ctx.moveTo(F + 22, ay); ctx.lineTo(F + 14, ay); ctx.moveTo(F + 18, ay - 4); ctx.lineTo(F + 14, ay); ctx.lineTo(F + 18, ay + 4); ctx.stroke();
      ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.moveTo(F + 34, ay); ctx.lineTo(F + 42, ay); ctx.moveTo(F + 38, ay - 4); ctx.lineTo(F + 42, ay); ctx.lineTo(F + 38, ay + 4); ctx.stroke();
      ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(F + 60, ay, 5, -Math.PI * 0.2, Math.PI * 1.5); ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.fillStyle = D ? '#202124' : '#F1F3F4'; roundRect(ctx, F + 78, ay - 13, w - 96, 26, 13); ctx.fill();
      ctx.fillStyle = ink; ctx.globalAlpha = 0.6; roundRect(ctx, F + 92, ay - 4, 9, 8, 2); ctx.fill(); ctx.globalAlpha = 1;
      ctx.fillStyle = D ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.12)'; ctx.fillRect(F, F + T - 0.6, w, 0.6);
      ctx.restore();
    }
  }

  function renderPage(ctx, page, opt, look, images, totalPages) {
    const theme = themeOf(look);
    const F = page.frame || 0;
    ctx.save();
    if (F && WINDOW_KINDS.includes(look.frame)) {
      const T = page.chrome || 0;
      drawWindow(ctx, page, theme, look.frame);
      ctx.save();
      if (look.frame === 'mac' || look.frame === 'browser') { roundRect(ctx, F, F, page.w, T + page.h, look.frame === 'mac' ? 11 : 8); ctx.clip(); } // 아래 모서리 둥글게
      if (look.frame === 'phone') { roundRect(ctx, 16, 16, page.w + F * 2 - 32, page.h + F * 2 + T + (page.chromeB || 0) - 32, 30); ctx.clip(); }
      ctx.beginPath(); ctx.rect(F, F + T, page.w, page.h); ctx.clip();
      ctx.translate(F, F + T);
      drawBackground(ctx, page, theme, look);
      renderContent(ctx, page, opt, look, images, totalPages, theme);
      ctx.restore();
      ctx.restore();
      return;
    }
    if (F) {
      ctx.fillStyle = theme.frame;
      ctx.fillRect(0, 0, page.w + F * 2, page.h + F * 2);
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.16)';
      ctx.shadowBlur = F * 0.9;
      ctx.shadowOffsetY = F * 0.25;
      ctx.fillStyle = theme.bg;
      roundRect(ctx, F, F, page.w, page.h, 14);
      ctx.fill();
      ctx.restore();
      roundRect(ctx, F, F, page.w, page.h, 14);
      ctx.clip();
      ctx.translate(F, F);
    }
    drawBackground(ctx, page, theme, look);
    renderContent(ctx, page, opt, look, images, totalPages, theme);
    ctx.restore();
  }

  function renderContent(ctx, page, opt, look, images, totalPages, theme) {
    const M = opt.margin, MY = opt.marginY;
    ctx.save();
    ctx.translate(M, MY);
    ctx.textBaseline = 'alphabetic';

    // 줄 노트
    if (look.pattern === 'lines' || (theme.lines && look.decor !== 'simple')) {
      if (theme.marginLine) { ctx.fillStyle = theme.marginLine; ctx.fillRect(-M * 0.55, -MY, 1, page.h); }
      ctx.fillStyle = theme.rule;
      for (const it of page.items) {
        if (it.kind !== 'line' || it.status || it.isTitle) continue;
        const g = lineGeom(ctx, it);
        ctx.fillRect(-M * 0.35, Math.round(g.baseline + g.mt.desc + (it.h - g.glyphH) * 0.3), page.w - M * 1.3, 0.8);
      }
    }

    // 1) 장식
    for (const d of page.decos || []) {
      if (d.type === 'card') { ctx.fillStyle = theme.card; roundRect(ctx, d.x, d.y, d.w, d.h, Math.round(opt.size * 1.05)); ctx.fill(); }
      else if (d.type === 'bubble') { const bc = d.color || look.dlgColor; ctx.fillStyle = bc || look.dlgAlpha != null ? rgba(bc || theme.accent, look.dlgAlpha != null ? look.dlgAlpha * 0.5 : (theme.dark ? 0.18 : 0.12)) : theme.bubble; roundRect(ctx, d.x, d.y, d.w, d.h, Math.round(opt.size * 0.95)); ctx.fill(); }
      else if (d.type === 'status') { ctx.fillStyle = theme.status; roundRect(ctx, d.x, d.y, d.w, d.h, Math.round(opt.size * 0.7)); ctx.fill(); }
      else if (d.type === 'quote') {
        ctx.save();
        ctx.fillStyle = d.color || look.dlgColor || theme.accent;
        ctx.globalAlpha = look.dlgAlpha != null ? look.dlgAlpha : 0.6;
        ctx.font = `700 ${Math.round(opt.size * 2.6)}px Georgia, "Times New R
