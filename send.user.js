// ==UserScript==
// @name         크랙 보내기 전 확인
// @namespace    muz
// @version      1.1.4
// @description  보내기 전에 "보내겠습니까?" 창으로 한 번 더 보고 고칠 수 있어요. 서술은 *별표*, 대사는 "따옴표"로 자동 정리해줘요.
// @author       muz
// @match        https://crack.wrtn.ai/*
// @grant        GM_addStyle
// @inject-into  content
// @noframes
// @run-at       document-start
// ==/UserScript==
// v1.1.4 파이어폭스에서 크랙 보안 설정 때문에 스크립트가 아예 실행 안 되던 문제 수정
// v1.1.3 페이지가 다 열리기 전에 꾸밈(CSS)을 넣다가 멈추던 오류 수정
// v1.1.2 입력칸을 못 찾는 경우 대비(글상자 형태 입력칸도 인식) + 진단 안내 강화
// v1.1.1 보내기 버튼(재생 버튼)을 못 알아보던 문제 수정, 다른 확프보다 먼저 가로채기
// v1.1.0 확인창에 맞춤법·띄어쓰기 빠른 검사 버튼 추가 (기기 안에서만 검사, 외부 전송 없음)
// v1.0.0 첫 버전: 보내기 전 확인창(바로 고치기) + 서술 자동 분리(별표+줄바꿈)

(function () {
  'use strict';

  /* ───────── 크랙 화면 구조 (바뀌면 여기만 고치기) ───────── */
  const DEBUG = true;  // true로 바꾸면 누른 버튼 정보를 화면에 보여줘요 (오류 찾을 때만)
  const SEL = {
    input: 'textarea, [contenteditable="true"], [contenteditable=""], [role="textbox"]', // 채팅 입력칸
    button: 'button, [role="button"]', // 보내기 버튼 후보
    searchDepth: 6,             // 입력칸에서 몇 단계 위까지 버튼을 찾을지
  };
  const KEY_SPLIT = 'cpc_auto_split';

  /* ───────── 서술 자동 분리 ───────── */
  // 규칙: "~다." 로 끝나는 문장 = 서술, 나머지 = 대사
  //       이미 *별표* 나 "따옴표" 로 감싼 부분은 그대로 존중
  function autoSplit(text) {
    const src = text.replace(/\r/g, '');
    const blocks = [];
    let forceNew = false;

    const push = (type, t) => {
      t = t.trim();
      if (!t) return;
      const last = blocks[blocks.length - 1];
      if (last && last.type === type && !forceNew) last.text += ' ' + t;
      else blocks.push({ type, text: t });
      forceNew = false;
    };
    const isNarration = (s) => /다[.…]*$/.test(s.trim());
    // "열었다, 웃는다, 갔다, 이다" 같은 서술 어미인지 (바다·하다니 같은 건 제외)
    const isVerbEnd = (w) => {
      if (!/[가-힣]다$/.test(w)) return false;
      const ch = w[w.length - 2];
      if ('었았였했있없겠이같렸혔켰웠쳤졌봤줬왔갔섰냈났샀셨'.includes(ch)) return true;
      const code = ch.charCodeAt(0) - 0xac00;
      return code >= 0 && code % 28 === 4; // 받침 ㄴ (한다, 웃는다, 간다)
    };
    const pushPlain = (chunk) => {
      const lines = chunk.split('\n');
      lines.forEach((line, i) => {
        const parts = line.match(/[^.!?…~\n]+[.!?…~]*|[.!?…~]+/g) || [];
        parts.forEach((p) => {
          if (!p.trim()) return;
          // 마침표 없이 "문을 열었다 안녕?" 처럼 이어 쓴 것도 서술 끝(~었다/~한다 등)에서 끊기
          const words = p.trim().split(/\s+/);
          let buf = [];
          words.forEach((w, wi) => {
            buf.push(w);
            if (wi < words.length - 1 && isVerbEnd(w)) {
              push('n', buf.join(' '));
              buf = [];
            }
          });
          if (buf.length) {
            const rest = buf.join(' ');
            push(isNarration(rest) ? 'n' : 'd', rest);
          }
        });
        if (i < lines.length - 1 && line.trim()) forceNew = true;
      });
    };

    const re = /(\*[^*\n]+\*)|("[^"\n]*"|“[^”\n]*”)/g;
    let last = 0, m;
    while ((m = re.exec(src))) {
      if (m.index > last) pushPlain(src.slice(last, m.index));
      if (m[1]) push('n', m[1].slice(1, -1));
      else push('d', m[2].slice(1, -1));
      last = re.lastIndex;
    }
    if (last < src.length) pushPlain(src.slice(last));

    return blocks.map((b) => (b.type === 'n' ? `*${b.text}*` : `"${b.text}"`)).join('\n');
  }

  /* ───────── 맞춤법·띄어쓰기 빠른 검사 (기기 안에서만, 자주 틀리는 것 위주) ───────── */
  const HANGUL = '[가-힣]';
  const jong = (ch) => (ch.charCodeAt(0) - 0xac00) % 28;          // 받침 번호 (4=ㄴ, 8=ㄹ)
  const dropJong = (ch) => String.fromCharCode(ch.charCodeAt(0) - jong(ch));
  const isL = (ch) => /[가-힣]/.test(ch) && jong(ch) === 8;          // ㄹ 받침
  const isN = (ch) => /[가-힣]/.test(ch) && jong(ch) === 4;          // ㄴ 받침

  // [찾을 것, 바꿀 것] — 단어 그대로 바꾸는 것들
  const WORDS = [
    ['됬', '됐'], ['되요', '돼요'], ['되서', '돼서'], ['되버', '돼버'], ['뵈요', '봬요'],
    ['할께', '할게'], ['줄께', '줄게'], ['갈께', '갈게'], ['볼께', '볼게'], ['올께', '올게'], ['일께', '일게'],
    ['어떻해', '어떡해'], ['어떻하지', '어떡하지'], ['몇일', '며칠'], ['몇 일', '며칠'],
    ['왠만', '웬만'], ['왠일', '웬일'], ['금새', '금세'], ['오랫만', '오랜만'], ['희안', '희한'],
    ['어의없', '어이없'], ['어의가 없', '어이가 없'], ['일일히', '일일이'], ['깨끗히', '깨끗이'],
    ['설겆이', '설거지'], ['역활', '역할'], ['건들이', '건드리'], ['애기하', '얘기하'], ['애기해', '얘기해'],
    ['문안하', '무난하'], ['구지', '굳이'], ['들어나', '드러나'], ['않하', '안 하'], ['않해', '안 해'],
    ['않돼', '안 돼'], ['않되', '안 되'], ['내꺼', '내 거'], ['바래요', '바라요'], ['바램', '바람'],
    ['베게', '베개'], ['궁시렁', '구시렁'], ['곰곰히', '곰곰이'], ['틈틈히', '틈틈이'], ['꼼꼼이', '꼼꼼히'],
    ['짜집기', '짜깁기'], ['눈쌀', '눈살'], ['닥달', '닦달'], ['댓가', '대가'], ['우겨넣', '욱여넣'],
    ['안돼', '안 돼'], ['안되', '안 되'], ['안해', '안 해'], ['안했', '안 했'], ['안할', '안 할'], ['안하고', '안 하고'],
    ['것같', '것 같'], ['거같', '거 같'], ['기때문', '기 때문'], ['지않', '지 않'], ['지마', '지 마'],
  ];

  // 규칙으로 찾는 것들 (ㄹ/ㄴ 받침 + 수·것·때·줄 띄어쓰기, ~ㄹ려고, 문장부호 띄어쓰기)
  const RULES = [
    { re: new RegExp(`(${HANGUL})수\\s?(있|없)`, 'g'), ok: (m) => isL(m[1]), to: (m) => `${m[1]} 수 ${m[2]}` },
    { re: new RegExp(`(${HANGUL})(것|거(?!리)|때|줄 알|줄 몰|줄알|줄몰)`, 'g'),
      ok: (m) => (isL(m[1]) || (isN(m[1]) && /것|거/.test(m[2]))) && !/^(그|이|저)$/.test(m[1]),
      to: (m) => `${m[1]} ${m[2].replace(/^줄(알|몰)/, '줄 $1')}` },
    // 할려고→하려고, 먹을려고→먹으려고 (놀려고·열려고처럼 원래 맞는 건 건드리지 않음)
    { re: /(할|갈|올|볼|줄|될|쓸|탈|을)려고/g, ok: () => true, to: (m) => `${dropJong(m[1])}려고` },
    { re: /([?!])([가-힣])/g, ok: () => true, to: (m) => `${m[1]} ${m[2]}` },
    { re: / +([.,?!])/g, ok: () => true, to: (m) => m[1] },
    { re: / {2,}/g, ok: () => true, to: () => ' ', label: '띄어쓰기 두 번' },
  ];

  function findFixes(text) {
    const out = [];
    const seen = new Set();
    const add = (from, to, label) => {
      const k = from + '→' + to;
      if (from === to || seen.has(k)) return;
      seen.add(k);
      out.push({ from, to, label: label || `${from} → ${to}` });
    };
    WORDS.forEach(([a, b]) => { if (text.includes(a)) add(a, b); });
    RULES.forEach((r) => {
      r.re.lastIndex = 0;
      let m;
      while ((m = r.re.exec(text))) {
        if (r.ok(m)) add(m[0], r.to(m), r.label);
      }
    });
    return out;
  }
  const applyFix = (text, f, all) => (all ? text.split(f.from).join(f.to) : text.replace(f.from, f.to));

  /* ───────── 입력칸 / 보내기 버튼 찾기 ───────── */
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const isChatInput = (el) =>
    el && el.matches && el.matches(SEL.input) && !el.closest('#cpc-root') && visible(el);

  function findInput() {
    const list = [...document.querySelectorAll(SEL.input)].filter(isChatInput)
      .filter((el) => !el.parentElement || !el.parentElement.closest('[contenteditable="true"]')); // 안쪽 중복 제외
    if (!list.length) return null;
    if (list.includes(document.activeElement)) return document.activeElement;
    return list.sort((a, b) => b.getBoundingClientRect().bottom - a.getBoundingClientRect().bottom)[0];
  }

  function findSendButton(ta) {
    const tr = ta.getBoundingClientRect();
    const found = new Set();
    let node = ta.parentElement;
    for (let i = 0; i < SEL.searchDepth && node; i++, node = node.parentElement) {
      node.querySelectorAll(SEL.button).forEach((b) => {
        if (b.closest('#cpc-root') || !visible(b)) return;
        const r = b.getBoundingClientRect();
        if (r.top >= tr.top - 10 && r.top <= tr.bottom + 120) found.add(b); // 입력칸 안쪽~아래 줄만
      });
    }
    const list = [...found];
    if (!list.length) return null;
    // 보내기 버튼 = 맨 아랫줄에서 맨 오른쪽 (위쪽 ↗·∧ 버튼은 제외)
    const maxBottom = Math.max(...list.map((b) => b.getBoundingClientRect().bottom));
    return list
      .filter((b) => b.getBoundingClientRect().bottom >= maxBottom - 30)
      .sort((a, b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right)[0];
  }

  // 누른 곳이 보내기 버튼인지 (버튼 안의 아이콘을 눌러도 OK)
  function hitSend(target, show = true) {
    if (!target || !target.closest || target.closest('#cpc-root')) return null;
    const ta = findInput();
    const text = ta ? getText(ta).trim() : '';
    const send = ta ? findSendButton(ta) : null;
    if (DEBUG && show) {
      const b = target.closest(SEL.button) || target;
      const desc = (el) => el ? `<${el.tagName.toLowerCase()} class="${String(el.className || '').slice(0, 50)}">` : '없음';
      toast(`[진단]\n입력칸: ${ta ? desc(ta) : '못 찾음'}\n글자 수: ${text.length}\n누른 것: ${desc(b)}\n보내기로 본 것: ${desc(send)}`);
    }
    if (!ta || !text || !send) return null;
    return send === target || send.contains(target) ? ta : null;
  }

  const getText = (el) => (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT' ? el.value : el.innerText || '');

  function setValue(ta, v) {
    if (ta.tagName !== 'TEXTAREA') {           // 글상자(contenteditable) 형태
      ta.focus();
      document.execCommand('selectAll', false, null);
      document.execCommand('insertText', false, v);
      return;
    }
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set;
    setter.call(ta, v);
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }

  /* ───────── 보내기 가로채기 ───────── */
  let bypass = false;
  let open = false;
  const isPC = matchMedia('(pointer:fine)').matches;

  // PC: Enter 로 보내기 (모바일은 Enter가 줄바꿈이라 건드리지 않음)
  window.addEventListener('keydown', (e) => {
    if (bypass || open || !isPC) return;
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing || e.keyCode === 229) return;
    const ta = e.target;
    if (!isChatInput(ta) || !getText(ta).trim()) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    openSheet(ta);
  }, true);

  // 보내기 버튼 누르기: 크랙이 누르는 순간(터치·포인터)에 보내버리지 않게 먼저 막고, click 때 확인창 열기
  ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend'].forEach((type) => {
    window.addEventListener(type, (e) => {
      if (bypass || open) return;
      if (hitSend(e.target, false)) e.stopImmediatePropagation();
    }, true);
  });
  window.addEventListener('click', (e) => {
    if (bypass || open) return;
    const ta = hitSend(e.target);
    if (!ta) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    openSheet(ta);
  }, true);

  function reallySend(ta, text) {
    setValue(ta, text);
    setTimeout(() => {
      const btn = findSendButton(ta);
      bypass = true;
      try {
        if (btn) btn.click();
        else {
          ta.focus();
          ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true }));
        }
      } finally {
        bypass = false;
      }
      setTimeout(() => {
        if (ta.isConnected && getText(ta).trim() && getText(ta).trim() === text.trim()) {
          toast('전송이 안 된 것 같아요 😢 보내기 버튼을 못 찾았을 수 있어요. 댓글로 알려주세요!');
        }
      }, 1500);
    }, 80);
  }

  /* ───────── 확인창 UI ───────── */
  const dark = matchMedia('(prefers-color-scheme: dark)').matches;
  const C = dark
    ? { bg: '#1c1c1e', text: '#f2f2f7', sub: '#8e8e93', box: '#2c2c2e', line: '#3a3a3c', gray: '#3a3a3c' }
    : { bg: '#ffffff', text: '#1c1c1e', sub: '#8e8e93', box: '#f2f2f7', line: '#e5e5ea', gray: '#e5e5ea' };

  const style = document.createElement('style');
  style.textContent = `
  #cpc-root{position:fixed;inset:0;z-index:2147483646;background:rgba(0,0,0,.45);display:flex;align-items:flex-start;justify-content:center;padding:8vh 14px 0;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Pretendard",sans-serif;animation:cpcFade .15s ease}
  #cpc-card{width:100%;max-width:480px;background:${C.bg};color:${C.text};border-radius:20px;padding:18px 16px 14px;box-shadow:0 10px 40px rgba(0,0,0,.3);animation:cpcUp .2s ease}
  #cpc-card h3{margin:0 0 4px;font-size:18px;font-weight:700;text-align:center}
  #cpc-card .cpc-sub{margin:0 0 12px;font-size:13px;color:${C.sub};text-align:center}
  #cpc-text{width:100%;box-sizing:border-box;min-height:160px;max-height:45vh;resize:vertical;border:1px solid ${C.line};background:${C.box};color:${C.text};border-radius:14px;padding:12px;font-size:16px;line-height:1.55;outline:none;white-space:pre-wrap}
  #cpc-checkbtn{width:100%;margin-top:10px;height:44px;border:1px solid ${C.line};background:transparent;color:#007aff;border-radius:12px;font-size:15px;font-weight:600;cursor:pointer}
  #cpc-check{margin-top:8px;max-height:22vh;overflow-y:auto}
  #cpc-check .cpc-ok{margin:4px 0 0;font-size:14px;color:${C.sub};text-align:center}
  #cpc-check .cpc-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;color:${C.sub};margin-bottom:6px}
  #cpc-check .cpc-all{flex:none;height:32px;padding:0 12px;border:0;border-radius:16px;background:#007aff;color:#fff;font-size:13px;font-weight:600;cursor:pointer}
  #cpc-check .cpc-chips{display:flex;flex-wrap:wrap;gap:6px}
  #cpc-check .cpc-chip{min-height:34px;padding:0 12px;border:0;border-radius:17px;background:${dark ? '#3a2a1a' : '#fff4e5'};color:${dark ? '#ffb35c' : '#c15c00'};font-size:14px;cursor:pointer}
  #cpc-row{display:flex;align-items:center;justify-content:space-between;margin:12px 2px 14px;font-size:15px}
  .cpc-sw{position:relative;width:51px;height:31px;flex:none}
  .cpc-sw input{opacity:0;width:0;height:0}
  .cpc-sw span{position:absolute;inset:0;background:${C.gray};border-radius:31px;transition:.2s}
  .cpc-sw span:before{content:"";position:absolute;width:27px;height:27px;left:2px;top:2px;background:#fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.25);transition:.2s}
  .cpc-sw input:checked+span{background:#34c759}
  .cpc-sw input:checked+span:before{transform:translateX(20px)}
  #cpc-btns{display:flex;gap:10px}
  #cpc-btns button{flex:1;height:50px;border:0;border-radius:14px;font-size:16px;font-weight:600;cursor:pointer}
  #cpc-cancel{background:${C.gray};color:${C.text}}
  #cpc-send{background:#007aff;color:#fff}
  #cpc-toast{position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:2147483647;background:rgba(30,30,30,.92);color:#fff;padding:12px 16px;border-radius:14px;font-size:14px;max-width:86vw;text-align:center;font-family:-apple-system,sans-serif}
  @keyframes cpcFade{from{opacity:0}to{opacity:1}}
  @keyframes cpcUp{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}`;
  // 페이지가 준비된 뒤에 넣기 (너무 일찍 넣으면 오류로 스크립트가 멈춤)
  const ensureStyle = () => {
    if (style.isConnected) return;
    const parent = document.head || document.body || document.documentElement;
    if (parent) parent.appendChild(style);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureStyle);
  else ensureStyle();

  function getSplit() {
    try { return localStorage.getItem(KEY_SPLIT) !== 'off'; } catch (e) { return true; }
  }
  function saveSplit(on) {
    try { localStorage.setItem(KEY_SPLIT, on ? 'on' : 'off'); } catch (e) {}
  }

  function openSheet(ta) {
    ensureStyle();
    open = true;
    const original = getText(ta);
    const splitOn = getSplit();

    const root = document.createElement('div');
    root.id = 'cpc-root';
    root.innerHTML = `
      <div id="cpc-card" role="dialog" aria-modal="true">
        <h3>보내겠습니까?</h3>
        <p class="cpc-sub">여기서 바로 고칠 수 있어요</p>
        <textarea id="cpc-text"></textarea>
        <button id="cpc-checkbtn" type="button">✓ 맞춤법·띄어쓰기 검사</button>
        <div id="cpc-check"></div>
        <div id="cpc-row">
          <span>서술 자동 분리</span>
          <label class="cpc-sw"><input type="checkbox" id="cpc-split"><span></span></label>
        </div>
        <div id="cpc-btns">
          <button id="cpc-cancel" type="button">취소</button>
          <button id="cpc-send" type="button">보내기</button>
        </div>
      </div>`;
    document.body.appendChild(root);

    const box = root.querySelector('#cpc-text');
    const sw = root.querySelector('#cpc-split');
    sw.checked = splitOn;
    box.value = splitOn ? autoSplit(original) : original;

    sw.addEventListener('change', () => {
      saveSplit(sw.checked);
      box.value = sw.checked ? autoSplit(box.value) : original;
      checkArea.innerHTML = '';
    });

    // 맞춤법·띄어쓰기 검사
    const checkArea = root.querySelector('#cpc-check');
    const runCheck = () => {
      const fixes = findFixes(box.value);
      checkArea.innerHTML = '';
      if (!fixes.length) {
        checkArea.innerHTML = '<p class="cpc-ok">고칠 곳을 못 찾았어요 👍</p>';
        return;
      }
      const head = document.createElement('div');
      head.className = 'cpc-head';
      head.innerHTML = `<span>고칠 곳 ${fixes.length}개 · 눌러서 하나씩 고치기</span>`;
      const allBtn = document.createElement('button');
      allBtn.type = 'button';
      allBtn.className = 'cpc-all';
      allBtn.textContent = '모두 고치기';
      allBtn.onclick = () => {
        let v = box.value;
        for (let i = 0; i < 5; i++) {             // 고친 뒤 새로 생긴 것까지 몇 번 더 확인
          const fs = findFixes(v);
          if (!fs.length) break;
          fs.forEach((f) => { v = applyFix(v, f, true); });
        }
        box.value = v;
        runCheck();
      };
      head.appendChild(allBtn);
      checkArea.appendChild(head);

      const chips = document.createElement('div');
      chips.className = 'cpc-chips';
      fixes.forEach((f) => {
        const c = document.createElement('button');
        c.type = 'button';
        c.className = 'cpc-chip';
        c.textContent = f.label;
        c.onclick = () => { box.value = applyFix(box.value, f, false); runCheck(); };
        chips.appendChild(c);
      });
      checkArea.appendChild(chips);
    };
    root.querySelector('#cpc-checkbtn').addEventListener('click', runCheck);
    box.addEventListener('input', () => { checkArea.innerHTML = ''; });

    const close = () => {
      root.remove();
      document.removeEventListener('keydown', onKey, true);
      open = false;
    };
    const send = () => {
      const v = box.value;
      close();
      if (v.trim()) reallySend(ta, v);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); close(); }
    };
    document.addEventListener('keydown', onKey, true);

    root.addEventListener('click', (e) => { if (e.target === root) close(); });
    root.querySelector('#cpc-cancel').addEventListener('click', close);
    root.querySelector('#cpc-send').addEventListener('click', send);
  }

  function toast(msg) {
    ensureStyle();
    const old = document.getElementById('cpc-toast');
    if (old) old.remove();
    const t = document.createElement('div');
    t.id = 'cpc-toast';
    t.textContent = msg;
    t.style.whiteSpace = 'pre-wrap';
    document.body.appendChild(t);
    setTimeout(() => t.remove(), DEBUG ? 8000 : 4000);
  }
  if (DEBUG) {
    const hello = () => setTimeout(() => toast('[진단] 보내기 전 확인 실행 중 ✅\n글 쓰고 ▶ 눌러보세요'), 1500);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hello);
    else hello();
  }
})();
