/* wfp-v21 (12-26 사용자 «앞으로 자동으로 불러오기»): 자동 모드 — 화면이 열려 있으면 3분마다 목록 확인, 켠 뒤 온 새 팩스를 누르지 않아도 받아 주문서 함에 올림. PC마다 켬·끔, 지운 팩스·다른 PC가 올린 팩스·이미 자동으로 받은 팩스는 다시 안 받음, 보던 주문서 화면은 안 바꿈 */
/* wfp-v20 (12-26): 최근 7일 자동 발견·전체 페이지 조회·수동 최근 목록 갱신 */
/* wfp-v19 (12-21 사용자 «오늘 일자 다운이 안 됨»: 의심 = 받기 오류 조용히 버림·받는 번호 다른 줄 못 읽음·서버 다시 받기가 목록 덮음 → 이 PC 목록 따로 보관·서버 받기 뒤 되돌림, 0건 이유(탬퍼몽키 없음·로그인 풀림·받은 팩스 0건·형식 못 읽음)·«↻ 다시 받기», 받는 번호(070-4850-9196) 아닌 줄도 날짜·시각으로 읽음) */
/* wfp-v18 (12-21 사용자 «U+웹팩스에서 모든 것을 우선으로 불러오고 다운»: 팩스 파일은 U+웹팩스에서 먼저 받음 · 웹팩스에서 못 받은 것(로그인 풀림 포함)만 아웃룩 HUB PDF, 아웃룩도 안 되면 웹팩스 로그인 창 · 버튼 «U+웹팩스에서 받기») */
/* wfp-v17 (12-17: 날짜별 불러오기 열면 오늘 웹팩스 목록 늘 받아옴 · 오늘 줄은 0건이어도 «팩스 목록» 보임) */
/* wfp-v16 (12-16 od-v91: HUB 판독 줄도 원본 번호 상자 — 같은 쪽 글자 읽기 줄과 글자·수량으로 짝지어 상자·비고 옮김) */
/* wfp-v15 (12-15 사용자 «인식률을 아주 좋게»: 아웃룩으로 받은 팩스는 HUB 메일 본문의 판독 결과(거래처·납기·품목 «품명 · 규격 × 수량 단위»)를 그 쪽 품목으로 넣고 매칭 · 이 PC 글자 읽기 결과 대신 씀 · HUB 가 품목 못 찾은 쪽은 이 PC 읽기 그대로) */
/* wfp-v14 (12-15 사용자 «앞으로 아웃룩을 통해 불러오기»: 탬퍼몽키 tm-3.0 이면 팩스 파일을 아웃룩 Fax 메일함(fax@dbang.co.kr) HUB 팩스 메일 PDF로 받음 · 보낸 번호+시각(20분 안)으로 맞춤 · 아웃룩 못 찾으면 U+웹팩스로 받음 · 아웃룩 로그인 필요하면 아웃룩 창 열어 줌) */
/* wfp-v13 (12-13 사용자 캡처: 불러오기 창에 <span class="go"> 글자가 그대로 보임 → 태그 빼고 «⚡ 바로 받기» 버튼, 막대 0.4초마다 새로 그리던 것 바뀐 때만) */
/* wfp-v12 (12-13 사용자 «불러오기가 완벽하게 안 됨»: 원인 = U+웹팩스 로그인 풀림. 탬퍼몽키 tm-2.0 과 같이 — 로그인 풀리면 로그인 창 열고 «로그인 기다리는 중», 로그인하면 받던 팩스 저절로 이어 받음 · 바로 받은 팩스는 서버 ~q_ 요청을 «done» 으로 바꿔 다른 PC 에 «요청 멈춤» 안 남김 · PDF 응답도 받음) */
/* wfp-v11 (od-v81: 다른 PC가 요청한 팩스도 칩에 같이 표시 — 전엔 요청한 PC에만 보였음) */
/* wfp-v10 (12-12 사용자 «불러오기 마무리 안 됨»: 멈춘 요청 다시 받기·칩 ⚡ 바로 받기·✕ 닫기 고침) · wfp-v9 (12-12 사용자: 탬퍼몽키 있으면 날짜별 «웹아웃룩에서 받기»가 «U+웹팩스에서 받기»로 바뀌고 바로 받음) · wfp-v8 («불러오기» 누르면 날짜 창 닫고 가운데 로딩 화면) · wfp-v7 (12-12 사용자: 날짜별 «웹아웃룩에서 받기» = 그날 안 올린 팩스를 ~q_ 요청(src:ol) → Aside olfax 루틴이 아웃룩 Fax 메일함 PDF로 받아 이 PC 주문서 함에 올림) · wfp-v6 (od-v66: «팩스 목록» 버튼을 날짜 오른쪽으로) · wfp-v5 (탬퍼몽키 «U+웹팩스 바로 불러오기» 스크립트가 있으면 «불러오기» 누르는 즉시 이 브라우저가 웹팩스에서 받아 올림 · 날짜 펼치면 그날 목록도 바로 새로 · 없으면 예전처럼 Aside 요청) · wfp-v4 (날짜 줄 눌러 펼침) · wfp-v3 (불러오기 진행 막대 #wfpProg: 동기화 칩 오른쪽, 요청한 팩스 들어옴·읽기 끝 %) · wfp-v2 (전체 선택·해제 한 버튼, 팩스 목록 hover 색) · wfp-v1 U+웹팩스 고르기: «날짜별 불러오기»에서 날짜의 팩스 목록을 펼쳐 여러 개 골라 요청
   → 서버에 ~q_<팩스번호> 요청 기록 → Aside 루틴(5분마다)이 그 PC로 받아 주문서 함에 올림.
   그림(파일)은 PC끼리 주고받지 않음. 읽고 고친 내용은 주문서 매칭이 서버로 동기화. */
(function () {
  'use strict';
  var PCID = (function () { try { return localStorage.getItem('orderPcIdV1') || ''; } catch (e) { return ''; } })();
  var S = null, SAT = 0, LOADING = null, OPEN = {}, PICK = {}, MSG = {};

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function k9(n) { var x = /(?:^|_)(\d{4})_(\d{6})(?=[_.\s]|$)/.exec(String(n || '')); return x ? (x[1] + '_' + x[2]).slice(0, 9) : ''; }
  function cfg() {
    var url = '', key = '';
    try { url = localStorage.getItem('dpt_auth_url') || ''; key = localStorage.getItem('dpt_auth_key') || localStorage.getItem('dpt_sync_key') || ''; } catch (e) {}
    var tok = window.AUTH && window.AUTH.token;
    return url && key && tok ? { url: url.trim(), key: key.trim(), token: tok } : null;
  }
  var LERR = '';
  async function srv(p, ms) {
    /* wfp-v10: 주문서 동기화(od-v72)가 찾은 서버 주소·키를 같이 씀 — 전엔 dpt_auth_url 만 봐서 옛 주소가 남은 PC는 목록이 «불러오는 중…»에서 안 넘어감 */
    var c = null; if (typeof window.omCfg === 'function') { try { var oc = await window.omCfg(); if (oc && window.AUTH && window.AUTH.token) c = { url: oc.url, key: oc.key, token: window.AUTH.token }; } catch (e) { LERR = e.message || String(e); } }
    if (!c) c = cfg(); if (!c) throw new Error('서버 설정 없음 (매출분석도구 로그인 필요)');
    p.key = c.key; p.token = c.token;
    var ctl = new AbortController(), tm = setTimeout(function () { try { ctl.abort(); } catch (e) {} }, ms || 90000), r;
    try { r = await fetch(c.url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(p), signal: ctl.signal }); }
    finally { clearTimeout(tm); }
    var d = JSON.parse(await r.text()); if (d && (d.error || d.ok === false)) throw new Error(d.error || '서버 오류'); return d;
  }
  async function load(force) {
    if (!force && S && Date.now() - SAT < 60000) return S;
    if (LOADING) return LOADING;
    LOADING = (async function () { try { var d = await srv({ action: 'omGet', since: 0 }, 60000); S = (d.st && d.st.pages) || {}; SAT = Date.now(); lwBack(); return S; } finally { LOADING = null; } })();
    return LOADING;
  }
  function here() { var o = {}; (window.PAGES || []).forEach(function (p) { var k = k9((p.file && p.file.name) || p.name); if (k) o[k] = (o[k] || 0) + 1; }); return o; }
  function info(day) {
    if (!S) return null;
    var w = S['~w_' + day.replace(/-/g, '')], L = (w && w.m && w.m.list) || [];
    if (!L.length) return { list: [] };
    var sv = {}, dl = {}, H = here();
    Object.keys(S).forEach(function (u) {
      var m = (S[u] && S[u].m) || {};
      if (u.indexOf('~d_') === 0) { var kd = String(m.key || '').slice(0, 9); if (kd) dl[kd] = 1; return; }
      if (u.charAt(0) === '~') return;
      var k = k9((m.file && m.file.name) || m.name); if (k) sv[k] = (sv[k] || 0) + 1;
    });
    return {
      list: L.map(function (f) {
        var k = String(f.key || '').slice(0, 9), q = f.id && S['~q_' + f.id], qm = q && q.m || null, st;
        if (H[k]) st = { c: 'ok', t: '✓ 이 PC ' + H[k] + '장', dis: 1 };
        else if (qm && qm.st === 'req' && (TM || Date.now() - (+qm.at || 0) > 12 * 60000)) st = { c: 'rq', t: '⏳ 요청 멈춤' + (qm.pc && qm.pc !== PCID ? ' (다른 PC)' : '') + (TM ? ' · ⚡ 바로 받기' : ' · 다시 요청'), miss: 1 }; /* wfp-v10: Aside 가 안 받아 준 요청은 다시 고를 수 있게 (전엔 계속 잠김) */
        else if (qm && qm.st === 'req') st = { c: 'rq', t: '⏳ 요청됨' + (qm.pc && qm.pc !== PCID ? ' (다른 PC)' : ''), dis: 1 };
        else if (qm && qm.st === 'fail') st = { c: 'bad', t: '⚠ 실패' + (qm.err ? ': ' + qm.err : '') };
        else if (sv[k]) st = { c: 'sv', t: '내용 있음 · 그림 없음' };
        else if (dl[k]) st = { c: 'z', t: '지움' };
        else st = { c: 'bad', t: '안 올림', miss: 1 };
        return { f: f, st: st };
      })
    };
  }
  function css() {
    if (document.getElementById('wfpCss')) return;
    var s = document.createElement('style'); s.id = 'wfpCss';
    s.textContent = '#omDd .wfpB{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;margin-left:4px;font-size:11.5px;color:#1d4ed8;font-weight:700;cursor:pointer;user-select:none}' +
      '#omDd .wfpB{border-radius:6px;transition:color .12s,background .12s}#omDd .wfpB:hover{text-decoration:none;color:#c2410c;background:#fff7ed}#omDd .wfpB:hover small{color:#c2410c}#omDd .wfpB small{color:#64748b;font-weight:600}' +
      '#omDd .wfpL{margin:0 10px 8px 28px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;padding:4px 0}' +
      '#omDd .wfpI{display:flex;align-items:center;gap:6px;padding:4px 8px;font-size:11.5px;cursor:pointer}#omDd .wfpI:hover{background:#eef2ff}' +
      '#omDd .wfpI input{margin:0;visibility:visible}#omDd .wfpI .t{color:#475569;font-variant-numeric:tabular-nums}#omDd .wfpI .n{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#0f172a}' +
      '#omDd .wfpI .p{color:#64748b}#omDd .wfpI.dis{opacity:.6;cursor:default}' +
      '#omDd .wfpS{font-size:10.5px;white-space:nowrap;border-radius:5px;padding:0 5px}#omDd .wfpS.ok{color:#15803d;background:#dcfce7}#omDd .wfpS.rq{color:#1d4ed8;background:#dbeafe}' +
      '#omDd .wfpS.bad{color:#b91c1c;background:#fee2e2}#omDd .wfpS.sv{color:#92400e;background:#fef3c7}#omDd .wfpS.z{color:#64748b;background:#e2e8f0}' +
      '#omDd .wfpA{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 8px 4px;border-top:1px solid #e2e8f0;margin-top:2px}' +
      '#omDd .wfpA button{font:inherit;font-size:11.5px;font-weight:700;border:1px solid #cbd5e1;background:#fff;border-radius:6px;padding:3px 8px;cursor:pointer}' +
      '#omDd .wfpA button.go{background:#1e3a5f;color:#fff;border-color:#1e3a5f}#omDd .wfpA button:disabled{opacity:.45;cursor:default}' +
      '#omDd .wfpM{font-size:10.5px;color:#475569;padding:2px 8px 4px;line-height:1.45}#omDd .wfpE{font-size:11px;color:#94a3b8;padding:6px 8px}';
    document.head.appendChild(s);
  }
  function listHtml(day) {
    var I = info(day);
    if (!I) return '<div class="wfpL"><div class="wfpE">' + (LERR && !LOADING ? '⚠ 목록 못 받음: ' + esc(LERR) + ' · 위 동기화 칩 눌러 다시' : '불러오는 중…') + '</div></div>';
    if (!I.list.length) { var why = !TM ? '탬퍼몽키 연결 안 됨 (설치·켜짐 확인 후 새로고침) → Aside가 확인하면 생김' : (LWE[day] || (LREF[day] ? '웹팩스 목록 받는 중…' : '웹팩스 목록 없음'));
      return '<div class="wfpL"><div class="wfpE">' + esc(why) + (TM ? ' · <a href="#" data-wfr="' + day + '">↻ 웹팩스 목록 다시 받기</a>' : '') + '</div></div>'; }
    var P = PICK[day] || (PICK[day] = {}), n = 0;
    var h = I.list.map(function (x) {
      var f = x.f, id = String(f.id || ''), on = !!P[id] && !x.st.dis; if (on) n++;
      var who = f.from && f.from !== '-' ? f.from : (f.num || '미상');
      return '<label class="wfpI' + (x.st.dis || !id ? ' dis' : '') + '"><input type="checkbox" data-wfp="' + esc(id) + '" data-wday="' + esc(day) + '"' + (on ? ' checked' : '') + (x.st.dis || !id ? ' disabled' : '') + '>' +
        '<span class="t">' + esc(String(f.t || '').slice(0, 5)) + '</span><span class="n" title="' + esc(who + ' · ' + (f.num || '')) + '">' + esc(who) + '</span>' +
        '<span class="p">' + (+f.pg || 0) + '장</span><span class="wfpS ' + x.st.c + '">' + esc(x.st.t) + '</span></label>';
    }).join('');
    var miss = I.list.filter(function (x) { return x.st.miss && x.f.id; }).length;
    if (MSG[day] && /요청됨/.test(MSG[day]) && !I.list.some(function (x) { return x.st.c === 'rq'; })) delete MSG[day];
    var able = I.list.filter(function (x) { return !x.st.dis && x.f.id; }).length, allOn = able && n >= able;
    h += '<div class="wfpA"><button data-wfa="' + (allOn ? 'none' : 'all') + '" data-wday="' + esc(day) + '"' + (able ? '' : ' disabled') + '>' + (allOn ? '전체 해제' : '전체 선택 ' + able) + '</button><button data-wfa="miss" data-wday="' + esc(day) + '"' + (miss ? '' : ' disabled') + '>안 올린 것 ' + miss + '</button>' +
      '<button class="go" data-wfa="go" data-wday="' + esc(day) + '"' + (n ? '' : ' disabled') + '>불러오기 ' + n + '건</button></div>';
    if (TM && (WFL === false || (PEND && PEND.day === day))) h += '<div class="wfpA" style="border-top:0"><button data-wfa="login" data-wday="' + esc(day) + '" style="border-color:#d97706;color:#b45309">🔑 웹팩스 로그인</button><span style="font-size:11px;color:#b45309">로그인 풀림 · 로그인하면 ' + (tm2() ? '저절로 이어짐' : '다시 «불러오기»') + '</span></div>';
    h += '<div class="wfpM">' + (MSG[day] ? esc(MSG[day]) : TM ? '⚡ «불러오기» 누르면 이 브라우저가 U+웹팩스에서 바로 받아 주문서 함에 올림 (탬퍼몽키) · 다른 PC와 그림은 안 주고받음' :
      '고르면 Aside가 1분 안에 받아 주문서 함에 올림 (Aside 브라우저만) · <a href="' + TM_URL + '" target="_blank" rel="noopener">탬퍼몽키 스크립트</a> 설치하면 어느 브라우저에서든 바로 (크롬·엣지는 확장 프로그램 › Tampermonkey › 세부정보에서 «사용자 스크립트 허용» 켜야 돌아감)') + '</div>';
    return '<div class="wfpL" data-wl="' + esc(day) + '">' + h + '</div>';
  }
  var MUTE = false;
  function inject() {
    var dd = document.getElementById('omDd'); if (!dd || !dd.classList.contains('on')) return;
    var TD = wfpToday(); if (!TM) { TM = (document.documentElement && document.documentElement.dataset.wfpTm) || ''; if (!TM && Date.now() - (window.__wfpPingAt || 0) > 5000) { window.__wfpPingAt = Date.now(); tm({ wfpTmReq: 'ping' }, 3000).then(function () { inject(); }).catch(function () {}); } } if (TM) tmRecent(); /* wfp-v19b: 열 때 탬퍼몽키 다시 찾음 */ /* wfp-v17: 날짜별 불러오기 열면 오늘 웹팩스 목록 늘 새로 (서버 기록 없어도) */
    MUTE = true;
    try {
      css();
      if (TM) dd.querySelectorAll('a[data-olget]').forEach(function (a) { if (a.dataset.tmL) return; a.dataset.tmL = 1; var O3 = false; /* wfp-v18: U+웹팩스 먼저 */ a.textContent = O3 ? '아웃룩에서 받기 ⚡' : 'U+웹팩스에서 받기 ⚡'; a.title = O3 ? '안 올린 팩스를 이 브라우저가 아웃룩 Fax 메일함(fax@dbang.co.kr) PDF로 바로 받아 주문서 함에 올림 (탬퍼몽키)' : '안 올린 팩스를 이 브라우저가 U+웹팩스에서 바로 받아 주문서 함에 올림 (탬퍼몽키)'; var s = a.nextElementSibling; if (s && s.tagName === 'SPAN') s.textContent = O3 ? '· 안 올린 팩스를 아웃룩 Fax 메일함에서 바로 받아 이 PC 주문서 함에 올림' : '· 안 올린 팩스를 U+웹팩스에서 바로 받아 이 PC 주문서 함에 올림'; }); /* wfp-v9 */
      var recentBar = dd.querySelector('.wfpRecent');
      if (!recentBar) { recentBar = document.createElement('div'); recentBar.className = 'wfpRecent'; recentBar.style.cssText = 'padding:7px 12px;background:#eff6ff;color:#1e3a5f;font-size:11.5px'; var header = dd.querySelector('.h'); if (header) header.after(recentBar); else dd.prepend(recentBar); }
      var recentText = '<a href="#" data-wfrecent="1" style="color:#1d4ed8;font-weight:700">↻ 최근 7일 웹팩스 목록 다시 받기</a>' + (REC_MSG ? '<div>' + esc(REC_MSG) + '</div>' : '') + '<div style="margin-top:4px"><a href="#" data-wfauto="1" style="color:' + (auGet().on ? '#15803d' : '#b45309') + ';font-weight:700">' + (auGet().on ? '⚡ 새 팩스 자동 불러오기 켜짐 · 누르면 끔' : '⚡ 새 팩스 자동 불러오기 꺼짐 · 누르면 켬') + '</a>' + (AU_MSG ? ' <span>' + esc(AU_MSG) + '</span>' : '') + '</div>';
      if (recentBar.innerHTML !== recentText) recentBar.innerHTML = recentText;
      dd.querySelectorAll('.wfpB,.wfpL').forEach(function (e) { e.remove(); });
      dd.querySelectorAll('label.r input[data-ds]').forEach(function (c) {
        var day = c.dataset.ds; if (!/^\d{4}-\d\d-\d\d$/.test(day)) return;
        var lab = c.closest('label'), I = info(day);
        var cnt = I ? I.list.length : null; if (I && !cnt && day !== TD) return;
        var miss = I ? I.list.filter(function (x) { return x.st.miss; }).length : 0;
        var b = document.createElement('span'); b.className = 'wfpB'; b.dataset.wb = day;
        b.innerHTML = (OPEN[day] ? '▾' : '▸') + ' 📠 팩스 목록' + (cnt != null ? ' <small>' + cnt + '건' + (miss ? ' · 안 올림 ' + miss : '') + '</small>' : '');
        var at = lab; while (at.nextElementSibling && /\brc[m]?\b/.test(at.nextElementSibling.className)) at = at.nextElementSibling;
        /* wfp-v5: «팩스 목록 N건»은 날짜 글자 오른쪽(줄 안), 펼친 목록은 날짜 묶음 아래 */
        var db = lab.querySelector('b'), ai = db; while (ai && ai.nextElementSibling && ai.nextElementSibling.tagName === 'I') ai = ai.nextElementSibling;
        if (ai) ai.after(b); else at.after(b);
        if (OPEN[day]) { var t = document.createElement('div'); t.innerHTML = listHtml(day); at.after(t.firstChild); }
      });
    } finally { setTimeout(function () { MUTE = false; }, 0); }
  }
  function wfpToday() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  async function refresh(force) { try { await load(force); LERR = ''; } catch (e) { LERR = e.message || String(e); console.warn('웹팩스 목록', e); } inject(); }

  /* ── wfp-v5 탬퍼몽키 다리: 이 브라우저의 웹팩스 로그인으로 바로 받기 ── */
  var TM = (document.documentElement && document.documentElement.dataset.wfpTm) || '', TMW = {}, TMN = 0;
  var TM_URL = 'https://useran-coder.github.io/sales/webfax-tm.user.js';
  var WFL = null, PEND = null; /* wfp-v12: WFL 웹팩스 로그인 상태(탬퍼몽키 tm-2.0 이 알려 줌) · PEND 로그인 기다리는 불러오기 {day, items} */
  function tm3() { var m = /tm-(\d+)/.exec(TM || ''); return m && +m[1] >= 3; }
  var OLOPEN = 0;
  function tm2() { var m = /tm-(\d+)/.exec(TM || ''); return m && +m[1] >= 2; }
  window.addEventListener('message', function (ev) {
    var d = ev.data; if (ev.origin !== location.origin || !d || !d.wfpTmRes) return;
    if (d.ver) TM = d.ver;
    if (d.event === 'state') { WFL = d.login; inject(); }
    if (d.event === 'login') { WFL = true; onLogin(); }
    if (d.rid && TMW[d.rid]) { var w = TMW[d.rid]; delete TMW[d.rid]; w(d); }
  });
  function openLogin(day) { /* 탬퍼몽키 tm-2.0: 로그인 창 열고 로그인 되면 'login' 알림 · 옛 버전: 그냥 새 탭 */
    if (tm2()) tm({ wfpTmReq: 'login' }, 8000).catch(function () { window.open('https://webfax.uplus.co.kr/main', '_blank'); });
    else window.open('https://webfax.uplus.co.kr/main', '_blank');
    if (day) { MSG[day] = '🔑 U+웹팩스 로그인 창을 열었음 → 로그인하면 ' + (tm2() ? '저절로 이어서 받음' : '여기서 «불러오기» 다시'); inject(); }
  }
  function onLogin() {
    REC_AT = 0; AU_AT = 0; setTimeout(autoTick, 1500); LREF = {}; Object.keys(OPEN).forEach(function (dy) { if (OPEN[dy]) tmList(dy); });
    if (PEND) { var p = PEND; PEND = null; MSG[p.day] = '✓ 웹팩스 로그인 됨 · 이어서 받는 중…'; inject(); try { if (!LD) ldOpen(p.day); } catch (e) {} direct(p.day, p.items); }
    else inject();
  }
  function tm(req, ms) {
    return new Promise(function (res, rej) {
      var rid = 'r' + (++TMN) + '_' + Date.now(), to = setTimeout(function () { delete TMW[rid]; rej(new Error('탬퍼몽키 응답 없음')); }, ms || 70000);
      TMW[rid] = function (d) { clearTimeout(to); if (d.ok) res(d); else { var e = new Error(d.error || '실패'); e.login = !!d.login; e.ol = !!d.ol; rej(e); } };
      window.postMessage(Object.assign({ rid: rid }, req), location.origin);
    });
  }
  setTimeout(function () { if (!TM) tm({ wfpTmReq: 'ping' }, 3000).catch(function () {}); }, 1500);
  var RX = [
    /(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d):(\d\d) 보기 입력 저장 (\d+) (.*?) 문자발송 (\S+) 070-4850-9196/,
    /(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d):(\d\d) 보기 입력 저장 (\d+) (.*?) (\S+) 주소록 추가 070-4850-9196/,
    /(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d):(\d\d) 보기 (\d+) (.+?) ([\d-]{4,}) 070-4850-9196/];
  function parseList(html) {
    return html.split(/<tr[\s>]/).filter(function (x) { return /downloadImageBtn-\d+/.test(x); }).map(function (x) {
      var id = x.match(/downloadImageBtn-(\d+)/)[1], t = x.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(), m = null;
      for (var i = 0; i < RX.length && !m; i++) m = t.match(RX[i]);
      if (!m) { var m2 = t.match(/(\d{4})-(\d\d)-(\d\d) (\d\d):(\d\d):(\d\d)/), pg2 = t.match(/보기(?: 입력 저장)? (\d{1,3}) /), nm2 = t.match(/(0\d{1,2}-?\d{3,4}-?\d{4})(?!.*0\d{1,2}-?\d{3,4}-?\d{4})/); /* wfp-v19: 형식이 달라도 날짜·시각만 있으면 */
        if (m2) m = [0, m2[1], m2[2], m2[3], m2[4], m2[5], m2[6], pg2 ? pg2[1] : '1', '-', ''], m.length = 10; }
      return m ? { id: id, key: m[2] + m[3] + '_' + m[4] + m[5] + m[6], t: m[4] + ':' + m[5] + ':' + m[6], from: m[8].trim(), num: m[9], pg: +m[7] } : null;
    }).filter(Boolean).sort(function (a, b) { return a.key < b.key ? -1 : 1; });
  }
  var LREF = {}, LW = {}, LWE = {}; /* wfp-v19: 이 PC 가 탬퍼몽키로 받은 그날 목록(서버 다시 받기에 지워지지 않게) · 목록 받기 오류 */
  function lwBack() { if (!S) return; Object.keys(LW).forEach(function (u) { var o = S[u], c = o && o.m && o.m.chk || 0; if (!o || !(o.m.list || []).length || c < LW[u].m.chk) S[u] = LW[u]; }); }

  /* wfp-v20: today-only refresh hid missing weekdays; discover the last 7 days together. */
  var REC_AT = 0, REC_BUSY = false, REC_MSG = '', REC_OK = 0;
  async function tmRecent(force) {
    if (!TM || REC_BUSY || (!force && Date.now() - REC_AT < 60000)) return;
    REC_BUSY = true; REC_AT = Date.now(); REC_MSG = '최근 7일 웹팩스 목록 확인 중…';
    inject();
    try {
      var days = {}, keyDays = {}, dt = new Date(), end = wfpToday(), start;
      for (var j = 0; j < 7; j++) {
        var dy = dt.getFullYear() + '-' + ('0' + (dt.getMonth() + 1)).slice(-2) + '-' + ('0' + dt.getDate()).slice(-2);
        days[dy] = []; keyDays[dy.slice(5).replace('-', '')] = dy; start = dy; dt.setDate(dt.getDate() - 1);
      }
      var seen = {}, total = 0, complete = false;
      for (var cp = 1; cp <= 100; cp++) {
        var r = await tm({ wfpTmReq: 'list', sd: start.replace(/-/g, ''), ed: end.replace(/-/g, ''), cp: cp, rpp: 100 });
        var html = String(r.html || ''), count = (html.match(/downloadImageBtn-\d+/g) || []).length, list = parseList(html), added = 0;
        if (count !== list.length) throw new Error('웹팩스 목록 형식 확인 필요 (' + count + '건 중 ' + list.length + '건 판독)');
        list.forEach(function (f) {
          var dy = keyDays[String(f.key || '').slice(0, 4)];
          if (!dy) throw new Error('조회 기간 밖의 팩스 응답');
          if (!seen[f.id]) { seen[f.id] = 1; days[dy].push(f); added++; total++; }
        });
        var maxPage = cp, pageRx = /Search\.goPage\(['"](\d+)['"]\)/g, pm;
        while ((pm = pageRx.exec(html))) maxPage = Math.max(maxPage, +pm[1]);
        if (count < 100 && maxPage <= cp) { complete = true; break; }
        if (!added) throw new Error('웹팩스 다음 페이지가 반복됨');
      }
      if (!complete) throw new Error('웹팩스 목록 페이지 한도 초과');
      if (typeof window.omPutWebfax !== 'function') throw new Error('목록 저장 기능 없음');
      var saved = await window.omPutWebfax(days);
      if (!saved || saved.ok !== true) throw new Error('웹팩스 목록 서버 저장 실패');
      Object.keys(days).forEach(function (dy) {
        var list = days[dy].sort(function (a, b) { return a.key < b.key ? -1 : a.key > b.key ? 1 : 0; });
        var u = '~w_' + dy.replace(/-/g, ''), now = Date.now();
        LW[u] = { m: { wf: 1, day: dy, list: list, pg: list.reduce(function (a, f) { return a + f.pg; }, 0), chk: now }, rows: [], at: now };
        if (!S) S = {}; S[u] = LW[u]; LREF[dy] = now;
        LWE[dy] = list.length ? '' : '웹팩스 받은 팩스 0건 (' + dy.slice(5).replace('-', '/') + ' 확인)';
      });
      REC_MSG = '최근 7일 웹팩스 ' + total + '건 확인 · ' + new Date().toTimeString().slice(0, 5);
      await load(true); REC_OK = Date.now();
    } catch (e) {
      REC_MSG = '최근 7일 목록 확인 실패: ' + (e.message || e);
      if (e.login) { WFL = false; REC_MSG = '웹팩스 로그인 필요 · 로그인 후 다시 받기'; }
      console.warn('웹팩스 최근 목록', e);
    } finally { REC_BUSY = false; inject(); }
  }

  async function tmList(day) { /* 날짜 펼칠 때 그날 웹팩스 목록 바로 새로 (1분에 한 번) */
    if (!TM || Date.now() - (LREF[day] || 0) < 60000) return; LREF[day] = Date.now();
    try {
      var ymd = day.replace(/-/g, ''), d = await tm({ wfpTmReq: 'list', sd: ymd, ed: ymd }), L = parseList(d.html || '');
      var u = '~w_' + ymd, o = S && S[u], old = o && o.m && o.m.list;
      LW[u] = { m: { wf: 1, day: day, list: L, pg: L.reduce(function (a, f) { return a + f.pg; }, 0), chk: Date.now() }, rows: [], at: Date.now() }; if (!S) S = {}; S[u] = LW[u];
      var nb = (String(d.html || '').match(/downloadImageBtn-\d+/g) || []).length; LWE[day] = nb > L.length ? '웹팩스 목록 ' + nb + '건 중 ' + (nb - L.length) + '건 형식 못 읽음' : ''; if (!nb) LWE[day] = '웹팩스 받은 팩스 0건 (' + day.slice(5).replace('-', '/') + ' · ' + new Date().toTimeString().slice(0, 5) + ' 확인)';
      inject();
      if (JSON.stringify(old || []) !== JSON.stringify(L) && typeof window.omPutWebfax === 'function') { var x = {}; x[day] = L; window.omPutWebfax(x).catch(function () {}); }
    } catch (e) { LREF[day] = 0; if (e.login) { WFL = false; MSG[day] = '웹팩스 로그인 풀림 → 아래 «🔑 웹팩스 로그인» 누르고 로그인하면 목록 새로'; LWE[day] = '웹팩스 로그인 풀림'; } else LWE[day] = '웹팩스 목록 못 받음: ' + (e.message || e); inject(); }
  }
  var DBUSY = 0;
  async function direct(day, items, auto) { DBUSY++; try { return await direct0(day, items, auto); } finally { DBUSY--; } }
  async function direct0(day, items, auto) {
    var files = [], bad = [], login = false, got = [], i, rest = [], hubs = [];
    if (!auto) PEND = null;
    for (i = 0; i < items.length; i++) {
      var f = items[i], who = (f.from && f.from !== '-' ? f.from : (f.num || '미상')).replace(/[\\/:*?"<>|]/g, '').trim();
      MSG[day] = '웹팩스에서 받는 중 ' + (i + 1) + '/' + items.length + '…'; inject();
      try { var d = null, ew0 = null; /* wfp-v18: U+웹팩스 먼저 → 못 받으면(로그인 풀림 아님) 아웃룩 */
        try { d = await tm({ wfpTmReq: 'file', id: f.id }); } catch (ew) { if (ew && ew.login && !tm3()) throw ew; ew0 = ew; d = null; }
        if (!d && tm3()) { MSG[day] = '웹팩스 못 받음 → 아웃룩에서 받는 중 ' + (i + 1) + '/' + items.length + '…'; inject(); try { d = await tm({ wfpTmReq: 'olfile', day: day, t: f.t || '', num: f.num || '' }, 90000); } catch (eo) { d = null; if (!auto && eo.ol && Date.now() - OLOPEN > 600000) { OLOPEN = Date.now(); window.open('https://outlook.cloud.microsoft/mail/', '_blank'); } } }
        if (!d) throw (ew0 || new Error('못 받음')); var pdf = /pdf/i.test(d.type || ''), fnm = f.key + '_' + who + (pdf ? '.pdf' : '.tif'); files.push(new File([d.buf], fnm, { type: d.type || 'image/tiff' })); if (d.hub) hubs.push({ name: fnm, body: d.hub }); got.push(f); }
      catch (e) { if (e.login) { login = true; rest = items.slice(i); break; } bad.push(String(f.t || '').slice(0, 5) + ' ' + who); }
    }
    if (login) { /* wfp-v12: 로그인 창 열고 기다렸다가(tm-2.0 'login' 알림) 남은 것 이어 받기 */
      WFL = false; if (!auto) { PEND = { day: day, items: rest }; openLogin(day); } /* 자동은 로그인 창을 멋대로 안 엶 → 위 칩에 «로그인 필요» */
      if (!files.length) return { got: [], login: true };
    }
    if (files.length) {
      var pg = {};
      got.forEach(function (f) { pg['~q_' + f.id] = { m: { id: String(f.id), key: f.key, pg: +f.pg || 1, from: f.from || '', num: f.num || '' } }; });
      track(pg);
      qDone(day, got);
      var n0 = (window.PAGES || []).length;
      try { await (auto ? openQuiet(files, n0) : window.openFiles(files)); } catch (e) { MSG[day] = '주문서 함에 올리기 실패: ' + (e.message || e); inject(); return { got: [], login: login }; }
      (window.PAGES || []).slice(n0).forEach(function (P) { P.fax = 1; });
      if (hubs.length) hubApplyLater(hubs);
    }
    if (!auto) PICK[day] = {};
    MSG[day] = '✓ ' + files.length + '건 ' + (auto ? '자동' : '바로') + ' 불러옴' + (bad.length ? ' · 실패 ' + bad.length + '건: ' + bad.join(', ') : '') + (login ? ' · 나머지 ' + rest.length + '건은 웹팩스 로그인하면 저절로' : '');
    if (typeof window.toast === 'function' && (files.length || !auto)) window.toast('📠 팩스 ' + files.length + '건 ' + (auto ? '자동으로' : '바로') + ' 불러옴');
    inject();
    return { got: got, login: login };
  }
  /* wfp-v15: HUB 판독 결과 넣기 */
  function hubParse(body) {
    var secs = [];
    String(body || '').split('HUB에서 보기')[0].split(/\n(?=\d+\. )/).forEach(function (s) {
      var m = /^(\d+)\. ([\d,]+)쪽/.exec(s); if (!m) return;
      var pgs = m[2].split(',').map(Number), cu = /거래처: (.+?)(?: \(HUB 거래처: (.+?)\))?\r?\n/.exec(s), due = /납기 (\d{4}-\d\d-\d\d)/.exec(s), items = [], re = /^\s*- (.+?) × ([\d,.]+) ?(.*)$/gm, x;
      while ((x = re.exec(s))) { var ps = x[1].split(' · '); items.push({ name: ps[0].trim(), spec: ps.slice(1).join(' ').trim(), qty: x[2], unit: x[3].trim() }); }
      secs.push({ pgs: pgs, cust: cu && cu[1], hcust: cu && cu[2], due: due && due[1], items: items });
    });
    return secs;
  }
  function hubApply(h) {
    var P0 = window.PAGES || [], idx = {}, n = 0;
    P0.forEach(function (P, i) { var nm = (P.file && P.file.name) || P.name || ''; if (nm === h.name || (P.name || '').indexOf(h.name) === 0) { var m = / (\d+)쪽$/.exec(P.name || ''); idx[m ? +m[1] : 1] = i; } });
    var UM = { '박스': 'BOX', 'BOX': 'BOX', 'EA': 'EA', 'SET': 'SET', '조': '조', '개': 'EA' };
    hubParse(h.body).forEach(function (s) {
      var i = idx[s.pgs[0]]; if (i == null) return; var P = P0[i];
      if (!P.cust && typeof findCust === 'function') { [s.hcust, s.cust].some(function (c) { if (!c || /미상|미확인/.test(c)) return false; INFO.cust = ''; findCust(c); if (INFO.cust) { P.cust = INFO.cust; P.custBy = 'hub'; return true; } return false; }); }
      if (s.due && !P.due) P.due = s.due;
      if (!s.items.length) return;
      var rows = s.items.map(function (x) { var uk = UM[x.unit.toUpperCase()] || UM[x.unit] || (/^(통|롤|M|KG|BOX|PCS|매|본|장)$/i.test(x.unit) ? x.unit.toUpperCase() : ''), u = uk || 'EA'; var r = { page: i, name: x.name, spec: x.spec, unit: u, qty: parseQty(x.qty), note: uk ? '' : x.unit, alt: '', raw: 'HUB 판독: ' + x.name + ' ' + x.spec + ' × ' + x.qty + ' ' + x.unit, touched: true, cands: [], sel: null, qe: 1 }; matchRow(r); return r; });
      var cover = s.pgs.map(function (p) { return idx[p]; }).filter(function (v) { return v != null; });
      var olds = ROWS.filter(function (r) { return cover.indexOf(r.page) >= 0 && !r.qe && r.box; }); /* wfp-v16: 글자 읽기 줄 상자를 HUB 줄에 옮김(원본 ① 표시) */
      ROWS = ROWS.filter(function (r) { return cover.indexOf(r.page) < 0; }); rows.forEach(function (r) { ROWS.push(r); });
      if (typeof window.odHubBox === 'function') cover.forEach(function (p) { try { window.odHubBox(p, olds.filter(function (o) { return o.page === p; })); } catch (e) {} });
      P.qeText = s.items.map(function (x) { return [x.name, x.spec].filter(Boolean).join(' ') + ' ' + x.qty + (x.unit || ''); }).join('\n'); P.qeMode = 'text'; P.hand = 1; P.at = Date.now(); n++;
    });
    return n;
  }
  function hubApplyLater(hubs) {
    var t0 = Date.now(), left = hubs.slice();
    (function tick() {
      var P0 = window.PAGES || [], n = 0;
      left = left.filter(function (h) {
        var ps = P0.filter(function (P) { var nm = (P.file && P.file.name) || P.name || ''; return nm === h.name || (P.name || '').indexOf(h.name) === 0; });
        if (!ps.length || ps.some(function (P) { return !P.fin; })) return Date.now() - t0 < 600000;
        try { n += hubApply(h); } catch (e) { console.warn('HUB 판독 넣기', e); } return false;
      });
      if (n) { try { render(); drawBoxes(); drawPgBtns(); } catch (e) {} try { window.odSaveNow && window.odSaveNow(); window.odSync && window.odSync(); } catch (e) {} if (typeof window.toast === 'function') window.toast('📠 HUB 판독 품목 ' + n + '장 넣음'); }
      if (left.length) setTimeout(tick, 3000);
    })();
  }
  window.wfpHubApply = hubApply;
  function qDone(day, list) { /* wfp-v12: 서버에 남은 ~q_ 요청(Aside·다른 PC)이 있으면 «done» 으로 → 다른 PC 에 «요청 멈춤» 안 남음 */
    if (!S) return; var pg = {}, n = 0, now = Date.now();
    list.forEach(function (f) { var u = '~q_' + f.id, o = S[u] && S[u].m; if (!o || o.st === 'done') return;
      pg[u] = { m: Object.assign({}, o, { st: 'done', by: 'tm', donePc: PCID, doneAt: now }), rows: [], at: now }; n++; });
    if (!n) return;
    srv({ action: 'omPush', pages: pg, imgs: {}, del: [] }, 60000).then(function () { Object.keys(pg).forEach(function (u) { S[u] = pg[u]; }); }).catch(function (e) { console.warn('요청 정리', e); });
  }
  async function olGet(day, el) { /* wfp-v7 */
    try { await load(true); } catch (e) { if (typeof window.toast === 'function') window.toast('서버 못 읽음: ' + (e.message || e)); return; }
    if (TM) { /* wfp-v9: 탬퍼몽키 있으면 아웃룩 대신 U+웹팩스에서 바로 */ var it0 = []; (info(day) && info(day).list || []).forEach(function (x) { if (x.f.id && x.st.miss) it0.push(x.f); }); if (it0.length) return direct(day, it0); return; }
    var I = info(day), now = Date.now(), pg = {}, n = 0;
    (I && I.list || []).forEach(function (x) {
      var f = x.f; if (!f.id || !x.st.miss) return;
      pg['~q_' + f.id] = { m: { wq: 1, src: 'ol', st: 'req', id: String(f.id), day: day, key: f.key, t: f.t, from: f.from || '', num: f.num || '', pg: +f.pg || 0, pc: PCID, at: now }, rows: [], at: now }; n++;
    });
    var say = function (t) { MSG[day] = t; if (el) { var s = el.nextElementSibling; if (s && s.tagName === 'SPAN') s.textContent = '· ' + t; } if (typeof window.toast === 'function') window.toast('📠 ' + t); inject(); };
    if (!n) return say('안 올린 팩스 없음 (이미 요청됐거나 올라옴)');
    say(n + '건 요청 보내는 중…');
    try {
      await srv({ action: 'omPush', pages: pg, imgs: {}, del: [] }, 120000);
      Object.keys(pg).forEach(function (u) { S[u] = pg[u]; });
      track(pg);
      say(n + '건 요청됨 · Aside가 5분 안에 아웃룩에서 받아 주문서 함에 올림');
    } catch (e) { say('요청 실패: ' + (e.message || e)); }
  }
  async function request(day) {
    if (TM) {
      var I0 = info(day), P0 = PICK[day] || {}, it = [];
      (I0 && I0.list || []).forEach(function (x) { if (x.f.id && P0[x.f.id] && !x.st.dis) it.push(x.f); });
      if (it.length) return direct(day, it);
      return;
    }
    var I = info(day), P = PICK[day] || {}, now = Date.now(), pg = {}, n = 0;
    (I && I.list || []).forEach(function (x) {
      var f = x.f; if (!f.id || !P[f.id] || x.st.dis) return;
      pg['~q_' + f.id] = { m: { wq: 1, st: 'req', id: String(f.id), day: day, key: f.key, t: f.t, from: f.from || '', num: f.num || '', pg: +f.pg || 0, pc: PCID, at: now }, rows: [], at: now }; n++;
    });
    if (!n) return;
    MSG[day] = n + '건 요청 보내는 중…'; inject();
    try {
      await srv({ action: 'omPush', pages: pg, imgs: {}, del: [] }, 120000);
      Object.keys(pg).forEach(function (u) { S[u] = pg[u]; });
      track(pg);
      PICK[day] = {}; MSG[day] = n + '건 요청됨 · Aside가 5분 안에 받아 주문서 함에 올림';
      if (typeof window.toast === 'function') window.toast('📠 팩스 ' + n + '건 불러오기 요청 · 5분 안에 들어옴');
    } catch (e) { MSG[day] = '요청 실패: ' + (e.message || e); }
    inject();
  }
  document.addEventListener('click', function (ev) {
    var lb = ev.target.closest && !ev.target.closest('input') && ev.target.closest('#omDd label.r');
    if (lb) { /* wfp-v4: 날짜 글자(체크칸 말고 줄) 눌러도 팩스 목록 펼침·접기 */
      var ci = lb.querySelector('input[data-ds]'), dy = ci && ci.dataset.ds, I0 = dy && info(dy);
      if (dy && /^\d{4}-\d\d-\d\d$/.test(dy) && (!I0 || I0.list.length || dy === wfpToday())) { ev.preventDefault(); ev.stopPropagation(); OPEN[dy] = !OPEN[dy]; inject(); if (OPEN[dy]) { refresh(false); tmList(dy); } return; }
    }
    var b = ev.target.closest && ev.target.closest('#omDd .wfpB');
    if (b) { ev.preventDefault(); ev.stopPropagation(); var d = b.dataset.wb; OPEN[d] = !OPEN[d]; inject(); if (OPEN[d]) { refresh(false); tmList(d); } return; }
    var wr = ev.target.closest && ev.target.closest('#omDd [data-wfr]');
    var recent = ev.target.closest('[data-wfrecent]'); if (recent) { ev.preventDefault(); ev.stopPropagation(); tmRecent(true); return; }
    var au = ev.target.closest('[data-wfauto]'); if (au) { ev.preventDefault(); ev.stopPropagation(); autoSet(!auGet().on); return; }
    if (wr) { ev.preventDefault(); ev.stopPropagation(); var dr = wr.dataset.wfr; LREF[dr] = 0; LWE[dr] = ''; tmList(dr); inject(); return; }
    var og = ev.target.closest && ev.target.closest('#omDd [data-olget]');
    if (og) { ev.preventDefault(); ev.stopPropagation(); if (/^\d{4}-\d\d-\d\d$/.test(og.dataset.olget)) olGet(og.dataset.olget, og); return; }
    var a = ev.target.closest && ev.target.closest('#omDd [data-wfa]');
    if (a) {
      ev.preventDefault(); ev.stopPropagation(); var day = a.dataset.wday, P = PICK[day] || (PICK[day] = {});
      if (a.dataset.wfa === 'miss') { (info(day) || { list: [] }).list.forEach(function (x) { if (x.st.miss && x.f.id) P[x.f.id] = 1; }); inject(); }
      else if (a.dataset.wfa === 'all') { (info(day) || { list: [] }).list.forEach(function (x) { if (!x.st.dis && x.f.id) P[x.f.id] = 1; }); inject(); }
      else if (a.dataset.wfa === 'none') { PICK[day] = {}; inject(); }
      else if (a.dataset.wfa === 'go') { ldOpen(day); request(day); }
      else if (a.dataset.wfa === 'login') { openLogin(day); }
    }
  }, true);
  document.addEventListener('change', function (ev) {
    var c = ev.target.closest && ev.target.closest('#omDd input[data-wfp]'); if (!c) return;
    ev.stopPropagation(); var day = c.dataset.wday, P = PICK[day] || (PICK[day] = {});
    if (c.checked) P[c.dataset.wfp] = 1; else delete P[c.dataset.wfp];
    inject();
  }, true);
  function hook() {
    var dd = document.getElementById('omDd'); if (!dd) { setTimeout(hook, 1000); return; }
    new MutationObserver(function () { if (!MUTE) { inject(); if (dd.classList.contains('on') && (!S || Date.now() - SAT > 60000)) refresh(false); } })
      .observe(dd, { childList: true, attributes: true, attributeFilter: ['class'] });
    if (dd.classList.contains('on')) refresh(false);
  }
  hook();
  setInterval(function () { /* 요청 대기 중이면 30초마다 상태 새로 */
    var dd = document.getElementById('omDd'); if (!dd || !dd.classList.contains('on') || !S) return;
    var pend = Object.keys(S).some(function (u) { return u.indexOf('~q_') === 0 && S[u].m && S[u].m.st === 'req' && S[u].m.pc === PCID; });
    if (pend) refresh(true);
  }, 30000);
  window.wfpRefresh = function () { return refresh(true); };

  /* ── 불러오기 진행 막대: 이 PC 에서 요청한 팩스가 들어오고(Aside) 다 읽힐 때까지 동기화 칩 오른쪽에 막대·% ── */
  var RK = 'wfpReqV1', DONE_AT = 0;
  function rqGet() { try { return JSON.parse(localStorage.getItem(RK) || '{}') || {}; } catch (e) { return {}; } }
  function rqSet(o) { try { localStorage.setItem(RK, JSON.stringify(o)); } catch (e) {} }
  function dmGet() { try { var o = JSON.parse(localStorage.getItem('wfpDismV1') || '{}') || {}, now = Date.now(); Object.keys(o).forEach(function (k) { if (now - o[k] > 86400000) delete o[k]; }); return o; } catch (e) { return {}; } }
  function dmSet(o) { try { localStorage.setItem('wfpDismV1', JSON.stringify(o)); } catch (e) {} }
  var RETRY = false;
  async function retryLate() { /* wfp-v10: 12분 넘게 안 온 요청 → 탬퍼몽키로 U+웹팩스에서 바로 받기 (날짜별로) */
    if (RETRY) return; if (!TM) { if (typeof window.toast === 'function') window.toast('탬퍼몽키 없음 → 날짜별 불러오기에서 «요청 멈춤» 건 골라 다시 요청'); var b = document.getElementById('omDb'); if (b) b.click(); return; }
    var o = rqGet(), L = local(), now = Date.now(), by = {};
    Object.keys(o).forEach(function (id) { var q = o[id]; if ((L[q.k] || {}).n) return; var sm = (S && S['~q_' + id] && S['~q_' + id].m) || {};
      var day = sm.day || (q.k && q.k.length >= 8 ? q.k.slice(0, 4) + '-' + q.k.slice(4, 6) + '-' + q.k.slice(6, 8) : ''); if (!day) return;
      (by[day] = by[day] || []).push({ id: id, key: sm.key || q.k, pg: +sm.pg || q.pg || 1, from: sm.from || q.who || '', num: sm.num || '', t: sm.t || '' }); });
    var days = Object.keys(by); if (!days.length) return;
    RETRY = true; try { for (var i = 0; i < days.length; i++) { try { ldOpen && ldOpen(days[i]); } catch (e) {} await direct(days[i], by[days[i]]); } } finally { RETRY = false; }
  }
  function track(pg) { var o = rqGet(), now = Date.now(); Object.keys(pg).forEach(function (u) { var m = pg[u].m; o[m.id] = { k: String(m.key || '').slice(0, 9), pg: +m.pg || 1, at: now, who: m.from || m.num || '' }; }); rqSet(o); DONE_AT = 0; prog(); }
  function local() { var o = {}; (window.PAGES || []).forEach(function (p) { var k = k9((p.file && p.file.name) || p.name); if (!k) return; var x = o[k] || (o[k] = { n: 0, f: 0 }); x.n++; if (p.fin) x.f++; }); return o; }
  function css2() {
    if (document.getElementById('wfpCss2')) return; var s = document.createElement('style'); s.id = 'wfpCss2';
    s.textContent = '#wfpProg{display:none;align-items:center;gap:6px;margin-left:6px;font-size:11.5px;font-weight:700;border-radius:999px;padding:3px 10px;background:#e0f2fe;color:#075985;white-space:nowrap;cursor:pointer;font-variant-numeric:tabular-nums}' +
      '#wfpProg.on{display:inline-flex}#wfpProg .bar{display:inline-block;width:90px;height:7px;border-radius:4px;background:#bae6fd;overflow:hidden}#wfpProg .bar b{display:block;height:100%;background:#0284c7;transition:width .4s}' +
      '#wfpProg.ok{background:#dcfce7;color:#166534}#wfpProg.ok .bar{background:#bbf7d0}#wfpProg.ok .bar b{background:#16a34a}' +
      '#wfpProg.late{background:#fef3c7;color:#92400e}#wfpProg.late .bar{background:#fde68a}#wfpProg.late .bar b{background:#d97706}' +
      '#wfpProg.bad{background:#fee2e2;color:#b91c1c}#wfpProg .go{background:#d97706;color:#fff;border-radius:999px;padding:1px 8px;margin-left:2px}#wfpProg .go:hover{background:#b45309}#wfpProg .x{color:inherit;opacity:.6;font-weight:800;padding-left:2px}#wfpProg .x:hover{opacity:1}';
    document.head.appendChild(s);
  }
  function chip() {
    var c = document.getElementById('wfpProg'); if (c) return c;
    var st = document.getElementById('omSt'); if (!st) return null; css2();
    c = document.createElement('span'); c.id = 'wfpProg'; st.after(c);
    c.addEventListener('click', function (ev) {
      if (ev.target.closest('.x')) { ev.stopPropagation(); var dm = dmGet(), o0 = rqGet(); Object.keys(o0).forEach(function (id) { dm[id] = Date.now(); }); dmSet(dm); rqSet({}); DONE_AT = 0; prog(); return; } /* wfp-v10: 닫은 요청은 다시 안 붙임(전엔 1.5초 뒤 서버 요청에서 다시 붙어 안 닫혔음) */
      if (ev.target.closest('.go')) { ev.stopPropagation(); retryLate(); return; }
      var b = document.getElementById('omDb'); if (b) b.click();
    });
    return c;
  }
  function prog() {
    var c = chip(); if (!c) return; var o = rqGet(), ids = Object.keys(o), now = Date.now();
    var L0 = local(), DM = dmGet();
    if (S) Object.keys(S).forEach(function (u) { /* 앞서 요청해 두고 아직 안 온 것도 막대에 넣음 */
      var m = u.indexOf('~q_') === 0 && S[u] && S[u].m; if (!m || m.st !== 'req' || o[m.id] || DM[m.id] || L0[String(m.key || '').slice(0, 9)] || now - (+m.at || 0) > 6 * 3600000) return;
      o[m.id] = { k: String(m.key || '').slice(0, 9), pg: +m.pg || 1, at: +m.at || now, who: m.from || m.num || '' }; rqSet(o); });
    ids.forEach(function (id) { if (now - o[id].at > 6 * 3600000) delete o[id]; }); ids = Object.keys(o);
    if (!ids.length) { c.className = ''; c.innerHTML = ''; LDS = null; return; }
    var L = local(), tot = 0, got = 0, red = 0, inN = 0, fail = 0, old = 0;
    ids.forEach(function (id) {
      var q = o[id], x = L[q.k] || { n: 0, f: 0 }, pg = q.pg || 1, sq = S && S['~q_' + id], sm = sq && sq.m || {};
      tot += pg; got += Math.min(pg, x.n); red += Math.min(pg, x.f); if (x.n) inN++;
      if (!x.n && sm.st === 'fail') fail++;
      if (!x.n && now - q.at > 12 * 60000) old++;
    });
    /* 들어옴 = 50%, 다 읽음 = 100% (장 수 기준) */
    var pc = tot ? Math.round((got * 0.5 + red * 0.5) / tot * 100) : 0, all = red >= tot && tot > 0;
    var lbl, cls = '';
    if (all) { cls = 'ok'; lbl = '✓ 불러오기 완료 ' + ids.length + '건 ' + tot + '장'; pc = 100; if (!DONE_AT) DONE_AT = now; }
    else if (fail) { cls = 'bad'; lbl = '⚠ 실패 ' + fail + '건 · 받는 중 ' + inN + '/' + ids.length + '건'; }
    else if (got >= tot) lbl = '📖 읽는 중 ' + red + '/' + tot + '장';
    else if (old) { cls = 'late'; lbl = '⏳ ' + old + '건 아직 안 옴 · ' + got + '/' + tot + '장' + (RETRY ? ' · 받는 중…' : ' <span class="go" title="' + (TM ? '이 브라우저 U+웹팩스에서 바로 받기' : '날짜별 불러오기에서 다시 요청') + '">⚡ ' + (TM ? '바로 받기' : '다시 요청') + '</span>'); }
    else lbl = '📠 불러오는 중 ' + inN + '/' + ids.length + '건 · ' + got + '/' + tot + '장';
    c.className = 'on ' + cls;
    c.title = '요청한 팩스: 들어옴 ' + got + '/' + tot + '장 · 읽기 끝 ' + red + '/' + tot + '장 (Aside 5분마다 받음) · 누르면 날짜별 불러오기 · ✕ 닫기';
    c.innerHTML = lbl + ' <i class="bar"><b style="width:' + pc + '%"></b></i> ' + pc + '% <span class="x" title="닫기">✕</span>';
    LDS = { lbl: lbl, pc: pc, cls: cls, got: got, red: red, tot: tot, all: all };
    if (all && now - DONE_AT > 60000) { rqSet({}); DONE_AT = 0; c.className = ''; c.innerHTML = ''; }
  }
  setInterval(prog, 1500);

  /* ── wfp-v8 [사용자 요청] «불러오기» 누르면 날짜 창 닫고 가운데 로딩 화면(막대·%) — 끝나면 저절로 닫힘, «숨기고 계속»이면 위 칩만 ── */
  var LD = null, LDS = null, LDT = 0;
  function ldCss() {
    if (document.getElementById('wfpLdCss')) return; var s = document.createElement('style'); s.id = 'wfpLdCss';
    s.textContent = '#wfpLd{position:fixed;inset:0;z-index:300;background:rgba(15,23,42,.38);display:flex;align-items:center;justify-content:center}' +
      '#wfpLd .bx{background:#fff;border-radius:14px;box-shadow:0 20px 50px rgba(15,23,42,.35);width:min(440px,92vw);padding:22px 24px 18px;font-variant-numeric:tabular-nums}' +
      '#wfpLd .t{font-size:16px;font-weight:800;color:#0f172a;display:flex;align-items:center;gap:10px}#wfpLd .sp{width:22px;height:22px;border:3px solid #cbd5e1;border-top-color:#1e3a5f;border-radius:50%;animation:wfpSp .8s linear infinite;flex:none}' +
      '#wfpLd.ok .sp{animation:none;border-color:#16a34a}#wfpLd.bad .sp{animation:none;border-color:#dc2626}@keyframes wfpSp{to{transform:rotate(360deg)}}' +
      '#wfpLd .l{margin-top:12px;font-size:13px;color:#334155;font-weight:600;min-height:18px}#wfpLd .bar{margin-top:10px;height:12px;border-radius:6px;background:#e2e8f0;overflow:hidden}' +
      '#wfpLd .bar b{display:block;height:100%;background:linear-gradient(90deg,#1e3a5f,#2563eb);transition:width .4s}#wfpLd.ok .bar b{background:#16a34a}#wfpLd.bad .bar b{background:#dc2626}' +
      '#wfpLd .pc{margin-top:6px;display:flex;justify-content:space-between;font-size:12px;color:#64748b}#wfpLd .pc b{font-size:15px;color:#0f172a}' +
      '#wfpLd .s{margin-top:10px;font-size:11.5px;color:#64748b;line-height:1.5}#wfpLd .f{margin-top:14px;display:flex;justify-content:flex-end}' +
      '#wfpLd .f button{font:inherit;font-size:12.5px;font-weight:700;border:1px solid #cbd5e1;background:#fff;border-radius:8px;padding:6px 14px;cursor:pointer}#wfpLd .f button:hover{background:#f1f5f9}';
    document.head.appendChild(s);
  }
  function ldOpen(day) {
    var dd = document.getElementById('omDd'); if (dd) dd.classList.remove('on');
    ldCss(); LD = { day: day, at: Date.now(), done: 0 }; LDS = null;
    var o = document.getElementById('wfpLd'); if (!o) { o = document.createElement('div'); o.id = 'wfpLd'; document.body.appendChild(o);
      o.addEventListener('click', function (ev) { if (ev.target.closest('[data-ldl]')) { openLogin(LD && LD.day); return; } if (ev.target.closest('[data-ldg]')) { retryLate(); return; } if (ev.target.closest('[data-ldx]')) ldClose(); }); }
    clearInterval(LDT); LDT = setInterval(ldDraw, 400); ldDraw();
  }
  function ldClose() { LD = null; clearInterval(LDT); var o = document.getElementById('wfpLd'); if (o) o.remove(); }
  function ldDraw() {
    var o = document.getElementById('wfpLd'); if (!o || !LD) return; try { prog(); } catch (e) {}
    var m = String(MSG[LD.day] || ''), wait = !!(PEND && PEND.day === LD.day), bad = !wait && /실패|로그인 필요/.test(m) && !(LDS && LDS.got), st = LDS, lbl, pc, cls = '';
    if (wait) { lbl = '🔑 U+웹팩스 로그인 기다리는 중 · 열린 웹팩스 창에서 로그인하세요 (남은 ' + PEND.items.length + '건)'; pc = st ? st.pc : 2; cls = ''; }
    else if (bad) { lbl = m; pc = 100; cls = 'bad'; }
    else if (st) { lbl = st.lbl; pc = st.pc; cls = st.all ? 'ok' : (st.cls === 'bad' ? 'bad' : ''); }
    else { lbl = m || '요청 보내는 중…'; pc = /요청됨/.test(m) ? 5 : 2; }
    if (st && st.all && !LD.done) { LD.done = Date.now(); }
    var tip = TM ? '이 브라우저가 웹팩스에서 바로 받아 읽는 중' : 'Aside 가 받아 올리면 이어서 글자를 읽음 (최대 5분 정도)';
    var late = !!(st && st.cls === 'late' && !RETRY); lbl = String(lbl || '').replace(/<[^>]*>/g, '').replace(/\s*⚡\s*(바로 받기|다시 요청)\s*$/, '').trim(); /* wfp-v13: 칩용 HTML(<span class="go">) 이 글자로 보이던 것 */
    o.className = cls;
    var html = '<div class="bx"><div class="t"><i class="sp"></i>' + (cls === 'ok' ? '불러오기 완료' : cls === 'bad' ? '불러오기 문제' : '팩스 불러오는 중') + '</div>' +
      '<div class="l">' + esc(lbl) + '</div><div class="bar"><b style="width:' + pc + '%"></b></div>' +
      '<div class="pc"><span>' + (st ? '들어옴 ' + st.got + '/' + st.tot + '장 · 읽기 끝 ' + st.red + '/' + st.tot + '장' : '') + '</span><b>' + pc + '%</b></div>' +
      '<div class="s">' + esc(cls === 'ok' ? '주문서 함에 들어옴 · 잠시 뒤 저절로 닫힘' : tip) + '</div>' +
      '<div class="f">' + (late ? '<button type="button" data-ldg="1" style="margin-right:8px;border-color:#d97706;color:#b45309">⚡ ' + (TM ? '바로 받기' : '다시 요청') + '</button>' : '') + (wait ? '<button type="button" data-ldl="1" style="margin-right:8px;border-color:#d97706;color:#b45309">🔑 로그인 창 다시 열기</button>' : '') + '<button type="button" data-ldx="1">' + (cls ? '닫기' : '숨기고 계속 작업') + '</button></div></div>';
    if (o.__h !== html) { o.innerHTML = html; o.__h = html; } /* 바뀐 때만 다시 그림(0.4초마다 새로 그려 막대가 안 보이던 것) */
    if (LD.done && Date.now() - LD.done > 1500) ldClose();
  }
  window.wfpLoading = ldOpen;
  setTimeout(function () { load(false).then(prog).catch(function () {}); }, 8000); /* 열 때 한 번: 앞서 요청한 팩스 상태 */
  setInterval(function () { /* 요청 대기 중이면 1분마다 서버 상태(실패 여부) 새로 */
    var o = rqGet(), L = local(); if (Object.keys(o).some(function (id) { return !L[o[id].k]; })) load(true).catch(function () {});
  }, 60000);

  /* ── wfp-v21 자동 불러오기 ── */
  var AUK = 'wfpAutoV1', AUD = 'wfpAutoDoneV1', AU_AT = 0, AU_BUSY = false, AU_MSG = '', AU_TRY = {}, AU_IN = 0, AU_EVERY = 3 * 60000, AU_MAX = 5;
  function auGet() { try { return JSON.parse(localStorage.getItem(AUK) || '{}') || {}; } catch (e) { return {}; } }
  function auDone() { try { return JSON.parse(localStorage.getItem(AUD) || '{}') || {}; } catch (e) { return {}; } }
  function auMark(list) { var o = auDone(), now = Date.now(); list.forEach(function (f) { o[f.id] = now; }); Object.keys(o).forEach(function (k) { if (now - o[k] > 14 * 86400000) delete o[k]; }); try { localStorage.setItem(AUD, JSON.stringify(o)); } catch (e) {} }
  function autoSet(on, from) { /* from = 이 시각 뒤에 온 팩스부터 (안 주면 지금부터) */
    try { localStorage.setItem(AUK, JSON.stringify(on ? { on: 1, from: from || Date.now() } : { on: 0 })); } catch (e) {}
    AU_MSG = ''; AU_AT = 0; AU_TRY = {}; auChip(); inject();
    if (typeof window.toast === 'function') window.toast(on ? '⚡ 새 팩스 자동 불러오기 켬 (이 화면이 열려 있는 동안)' : '자동 불러오기 끔');
    if (on) autoTick();
  }
  ['keydown', 'input', 'pointerdown'].forEach(function (t) { document.addEventListener(t, function () { AU_IN = Date.now(); }, true); });
  async function openQuiet(files, n0) { /* 보던 주문서가 있으면 새 팩스로 화면을 넘기지 않음 */
    var sp = window.showPage;
    if (!n0 || typeof sp !== 'function') return window.openFiles(files);
    var w = function (i) { if (i === n0) { if (window.showPage === w) window.showPage = sp; return; } return sp.apply(this, arguments); };
    window.showPage = w;
    try { return await window.openFiles(files); } finally { if (window.showPage === w) window.showPage = sp; }
  }
  function auWait() { /* 지금 받으면 안 되는 까닭 ('' = 받아도 됨) */
    var st = document.getElementById('omSt'), a = document.activeElement;
    if (!window.OM_ON || !st || /\brun\b/.test(st.className)) return '동기화 기다림';
    if (DBUSY || PEND || RETRY) return '불러오는 중';
    if ((window.PAGES || []).some(function (p) { return !p.fin && !p.remote && Date.now() - (+p.inAt || 0) < 15 * 60000; })) return '글자 읽는 중';
    if (document.querySelector('#qe.on') || (a && /^(INPUT|TEXTAREA)$/.test(a.tagName) && a.type !== 'checkbox' && Date.now() - AU_IN < 60000)) return '입력 중이라 잠시 미룸';
    return '';
  }
  function auList() {
    var from = +auGet().from || 0, dn = auDone(), out = [];
    Object.keys(LW).sort().forEach(function (u) {
      var day = LW[u].m.day, I = info(day);
      (I && I.list || []).forEach(function (x) {
        var f = x.f, at = new Date(day + 'T' + (f.t || '00:00:00')).getTime();
        if (f.id && x.st.miss && at >= from && !dn[f.id] && (AU_TRY[f.id] || 0) < 3) out.push({ day: day, f: f });
      });
    });
    return out;
  }
  async function autoTick() {
    if (!auGet().on || AU_BUSY) return;
    if (!TM) { AU_MSG = '탬퍼몽키 연결 안 됨'; auChip(); return; }
    if (Date.now() - AU_AT < AU_EVERY) return;
    var w = auWait(); if (w) { AU_MSG = w; auChip(); return; }
    AU_BUSY = true;
    var run = async function () {
      var t0 = Date.now(); AU_AT = t0; await tmRecent(true);
      if (REC_OK < t0) { AU_MSG = WFL === false ? '웹팩스 로그인 필요' : REC_MSG; return; }
      WFL = true;
      var L = auList(), n = 0;
      while (L.length && auGet().on && !auWait()) { /* 하루씩, 한 번에 5건까지 → 다 읽고 다음 */
        var day = L[0].day, it = L.filter(function (x) { return x.day === day; }).slice(0, AU_MAX).map(function (x) { return x.f; });
        it.forEach(function (f) { AU_TRY[f.id] = (AU_TRY[f.id] || 0) + 1; });
        AU_MSG = '새 팩스 ' + L.length + '건 받는 중…'; auChip();
        var r = await direct(day, it, true) || { got: [] }; auMark(r.got); n += r.got.length;
        if (r.login) { AU_MSG = '웹팩스 로그인 필요'; return; }
        L = auList();
      }
      var bad = Object.keys(AU_TRY).filter(function (id) { return AU_TRY[id] >= 3 && !auDone()[id]; }).length;
      AU_MSG = new Date().toTimeString().slice(0, 5) + ' 확인' + (n ? ' · ' + n + '건 받음' : ' · 새 팩스 없음') + (L.length ? ' · 남은 ' + L.length + '건 이어서' : '') + (bad ? ' · 못 받은 ' + bad + '건은 직접 불러오기' : '');
      if (L.length) AU_AT = Date.now() - AU_EVERY + 30000;
    };
    try { /* 같은 브라우저에 화면이 둘이면 하나만 */
      if (navigator.locks && navigator.locks.request) await navigator.locks.request('wfpAuto', { ifAvailable: true }, function (k) { if (k) return run(); AU_AT = Date.now(); AU_MSG = '다른 탭에서 받는 중'; });
      else await run();
    } catch (e) { AU_MSG = '자동 확인 실패: ' + (e.message || e); console.warn('자동 불러오기', e); }
    finally { AU_BUSY = false; auChip(); inject(); }
  }
  function auChip() {
    var st = document.getElementById('omSt'); if (!st) return; var c = document.getElementById('wfpAuto');
    if (!auGet().on) { if (c) c.remove(); return; }
    if (!c) { c = document.createElement('span'); c.id = 'wfpAuto'; st.after(c);
      c.addEventListener('click', function () { if (/로그인 필요/.test(AU_MSG)) { openLogin(); return; } var b = document.getElementById('omDb'); if (b) b.click(); }); }
    var bad = /필요|안 됨|실패|못 받은/.test(AU_MSG);
    c.style.cssText = 'display:inline-flex;margin-left:6px;font-size:11.5px;font-weight:700;border-radius:999px;padding:3px 10px;white-space:nowrap;cursor:pointer;background:' + (bad ? '#fee2e2;color:#b91c1c' : '#dcfce7;color:#166534');
    c.title = '새 팩스 자동 불러오기 켜짐 · 3분마다 확인 · ' + (/로그인 필요/.test(AU_MSG) ? '누르면 웹팩스 로그인 창' : '누르면 날짜별 불러오기에서 켬·끔');
    var t = (/로그인 필요/.test(AU_MSG) ? '🔑 ' : '⚡ ') + '팩스 자동' + (AU_MSG ? ' · ' + AU_MSG : ''); if (c.textContent !== t) c.textContent = t;
  }
  setInterval(autoTick, 15000); setTimeout(auChip, 3000);
  window.wfpAuto = { set: autoSet, get: auGet, tick: function () { AU_AT = 0; return autoTick(); }, msg: function () { return AU_MSG; }, list: auList };

  window.wfpProg = prog; window.wfpTrack = track;
  window.wfpTm = function () { return TM; };
  window.WFP_VER = 'wfp-v21';
  window.wfpLogin = function () { openLogin(); };
})();
