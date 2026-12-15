// ==UserScript==
// @name         주문서 매칭 · U+웹팩스 바로 불러오기
// @namespace    https://useran-coder.github.io/sales/
// @version      3.1
// @description  주문서 매칭(order.html)에서 «불러오기»를 누르면 이 브라우저의 U+웹팩스 로그인으로 팩스를 바로 받아 주문서 함에 올림 · 로그인 유지 · 로그인 풀리면 로그인 창 열고 로그인하면 저절로 이어 받음
// @author       동방파스텍
// @match        https://useran-coder.github.io/sales/order.html*
// @match        https://webfax.uplus.co.kr/*
// @match        https://outlook.cloud.microsoft/*
// @match        https://outlook.office.com/*
// @match        https://outlook.office365.com/*
// @grant        GM_xmlhttpRequest
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addValueChangeListener
// @grant        GM_openInTab
// @connect      webfax.uplus.co.kr
// @connect      outlook.office.com
// @run-at       document-start
// @noframes
// @updateURL    https://useran-coder.github.io/sales/webfax-tm.user.js
// @downloadURL  https://useran-coder.github.io/sales/webfax-tm.user.js
// ==/UserScript==
/* tm-3.1 (12-15 «인식률»): olfile 이 HUB 메일 본문(판독 결과 글)도 같이 돌려줌 */
/* tm-3.0 (12-15 사용자 «앞으로 아웃룩을 통해 불러오기»)
   - 아웃룩 웹(outlook.cloud.microsoft)이 열려 있으면 1분마다 그 로그인의 메일 읽기 토큰을 탬퍼몽키 저장소에 둠 (아웃룩 탭에서만 읽음, 메일은 안 바꿈)
   - 주문서 매칭의 'olfile' 요청: fax@dbang.co.kr 받은편지함에서 그날 HUB 팩스 메일을 찾아 첨부 PDF 이름(보낸번호_…_YYYYMMDD-HHMMSS)이 팩스 번호·시각(20분 안)과 맞는 것을 돌려줌
   - 토큰 없거나 만료면 ol:true → 주문서 매칭이 아웃룩 창 열고 이번엔 U+웹팩스로 받음 */
/* tm-2.0 (12-13 사용자 «불러오기가 완벽하게 안 됨» · 다른 PC 크롬)
   원인: U+웹팩스 로그인(세션)이 시간이 지나면 풀려서 list/file 이 «로그인 필요»로 멈췄음.
   - 주문서 매칭이 열려 있는 동안 4분마다 웹팩스에 살짝 접속해 로그인 유지 (keepalive)
   - 로그인이 풀렸으면 웹팩스 로그인 창을 열고, 로그인하면 (웹팩스 쪽 이 스크립트가 알려 줌) 창을 닫고 주문서 매칭에 'login' 알림 → 받던 팩스 저절로 이어 받음
   - 받은 파일은 TIFF 머리(II*·MM*)로 확인 (로그인 화면 HTML 이 그림으로 들어가는 일 막음) · 연결 오류는 2번 더 시도
   - 크롬(MV3)·엣지·Aside 공통: ev.source 대신 origin 비교 (샌드박스 window 프록시) · @noframes */
(function () {
  'use strict';
  var VER = 'tm-3.1', BASE = 'https://webfax.uplus.co.kr', OLB = 'https://outlook.office.com/api/v2.0/users/fax@dbang.co.kr', K_OL = 'wfpOlTok';
  var K_LOGIN = 'wfpLoginAt', K_WANT = 'wfpWantLogin';

  /* ───────── 아웃룩 쪽: 메일 읽기 토큰 넘겨 주기 (tm-3.0) ───────── */
  if (/^outlook\./.test(location.hostname)) {
    var olGrab = function () {
      try {
        var best = null;
        [localStorage, sessionStorage].forEach(function (st) {
          for (var i = 0; i < st.length; i++) {
            var k = st.key(i); if (!/accesstoken/i.test(k) || !/outlook\.office/i.test(k) || !/mail\.read/i.test(k)) continue;
            var v = null; try { v = JSON.parse(st.getItem(k)); } catch (e) {} if (!v || !v.secret) continue;
            var exp = (+(v.expiresOn || v.expires_on || 0)) * 1000; if (!best || exp > best.exp) best = { tok: v.secret, exp: exp };
          }
        });
        if (best && best.exp > Date.now() + 60000) GM_setValue(K_OL, best);
      } catch (e) {}
    };
    setTimeout(olGrab, 3000); setInterval(olGrab, 60000);
    return;
  }

  /* ───────── 웹팩스 쪽: 로그인 됐는지 알려 주기 ───────── */
  if (location.hostname === 'webfax.uplus.co.kr') {
    var wfCheck = function () {
      var pw = document.querySelector('input[type="password"]');
      var inside = /^\/fax\//.test(location.pathname) || /\/mypage|\/address/.test(location.pathname);
      if (inside && !(pw && pw.offsetParent)) { try { GM_setValue(K_LOGIN, Date.now()); } catch (e) {} return; }
      var want = 0; try { want = +GM_getValue(K_WANT, 0) || 0; } catch (e) {}
      if (pw && Date.now() - want < 15 * 60000 && !document.getElementById('wfpTmBan')) {
        var b = document.createElement('div'); b.id = 'wfpTmBan';
        b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:2147483647;background:#1e3a5f;color:#fff;font:700 14px/1.5 sans-serif;padding:10px 16px;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.3)';
        b.textContent = '📠 주문서 매칭에서 팩스를 받으려면 로그인이 필요합니다 → 로그인하면 이 창은 저절로 닫히고 팩스를 이어서 받습니다';
        document.body.appendChild(b);
        try { var id = document.querySelector('input[name*="id" i],input[placeholder*="아이디"]'); if (id && id.value) pw.focus(); else if (id) id.focus(); } catch (e) {}
      }
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wfCheck); else wfCheck();
    window.addEventListener('load', function () { setTimeout(wfCheck, 500); });
    return;
  }

  /* ───────── 주문서 매칭 쪽: 다리 ───────── */
  function reply(o) { try { window.postMessage(Object.assign({ wfpTmRes: 1, ver: VER }, o), location.origin); } catch (e) {} }
  function gx1(opt) {
    return new Promise(function (res, rej) {
      GM_xmlhttpRequest(Object.assign({
        timeout: 60000, anonymous: false,
        onload: res,
        onerror: function () { rej(Object.assign(new Error('웹팩스 연결 실패'), { net: 1 })); },
        ontimeout: function () { rej(Object.assign(new Error('웹팩스 응답 없음'), { net: 1 })); }
      }, opt));
    });
  }
  async function gx(opt, tries) {
    tries = tries || 3;
    for (var i = 0; ; i++) {
      try { var r = await gx1(opt); if (r.status >= 500 && i < tries - 1) throw Object.assign(new Error('웹팩스 서버 오류 ' + r.status), { net: 1 }); return r; }
      catch (e) { if (!e.net || i >= tries - 1) throw e; await new Promise(function (ok) { setTimeout(ok, 1200 * (i + 1)); }); }
    }
  }
  function hdr(r, k) { var m = new RegExp('^' + k + ':\\s*(.*)$', 'im').exec(r.responseHeaders || ''); return m ? m[1].trim() : ''; }
  function text(r) { try { return typeof r.responseText === 'string' ? r.responseText : ''; } catch (e) { return ''; } }
  function loggedOut(r) {
    var u = r.finalUrl || '', t = text(r).slice(0, 30000);
    return r.status === 401 || r.status === 403 || /\/(main|login)(\?|#|$)/.test(u) || /type=["']?password/i.test(t);
  }
  function today() { var d = new Date(); return d.getFullYear() + ('0' + (d.getMonth() + 1)).slice(-2) + ('0' + d.getDate()).slice(-2); }
  function listUrl(sd, ed, cp, rpp) { return BASE + '/fax/received?sd=' + sd + '&ed=' + ed + '&statId=0&recvNum=&sendNum=&memo=&cp=' + (cp || 1) + '&ot=&st=&rpp=' + (rpp || 100); }
  function isTiff(buf) { try { var b = new Uint8Array(buf, 0, 4); return (b[0] === 0x49 && b[1] === 0x49 && b[2] === 0x2A && b[3] === 0) || (b[0] === 0x4D && b[1] === 0x4D && b[2] === 0 && b[3] === 0x2A); } catch (e) { return false; } }
  function isPdf(buf) { try { var b = new Uint8Array(buf, 0, 4); return b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46; } catch (e) { return false; } }
  function dispName(r) {
    var cd = hdr(r, 'content-disposition'), m = /filename\*=UTF-8''([^;]+)/i.exec(cd) || /filename="?([^";]+)"?/i.exec(cd);
    if (!m) return ''; try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
  }

  var LOGIN = null; /* true 로그인됨 / false 풀림 / null 모름 */
  function setLogin(v) { if (LOGIN === v) return; LOGIN = v; reply({ event: 'state', login: v }); }
  async function status() {
    var r = await gx({ method: 'GET', url: listUrl(today(), today(), 1, 1) }, 2);
    var ok = r.status === 200 && !loggedOut(r);
    setLogin(ok); return ok;
  }

  /* 로그인 창 */
  var LTAB = null, LTAB_AT = 0;
  function openLogin() {
    try { GM_setValue(K_WANT, Date.now()); } catch (e) {}
    if (LTAB && !LTAB.closed && Date.now() - LTAB_AT < 15 * 60000) { try { LTAB.close(); } catch (e) {} }
    try { LTAB = GM_openInTab(BASE + '/main', { active: true, insert: true, setParent: true }); LTAB_AT = Date.now(); }
    catch (e) { window.open(BASE + '/main', '_blank'); }
  }
  try {
    GM_addValueChangeListener(K_LOGIN, function () {
      LOGIN = true;
      try { GM_setValue(K_WANT, 0); } catch (e) {}
      if (LTAB) { var t = LTAB; LTAB = null; setTimeout(function () { try { t.close(); } catch (e) {} }, 800); }
      reply({ event: 'login', login: true });
    });
  } catch (e) {}

  /* 로그인 유지: 4분마다 (탭이 열려 있는 동안) */
  setInterval(function () { status().catch(function () {}); }, 4 * 60000);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') status().catch(function () {}); });

  /* tm-3.0 아웃룩 Fax 메일함 */
  function olTok() { var o = null; try { o = GM_getValue(K_OL, null); } catch (e) {} return o && o.tok && o.exp > Date.now() + 30000 ? o.tok : null; }
  function olErr(m) { return Object.assign(new Error(m), { ol: 1 }); }
  async function olGetJ(url, tok) {
    var r = await gx({ method: 'GET', url: url, headers: { Authorization: 'Bearer ' + tok, Accept: 'application/json' } });
    if (r.status === 401 || r.status === 403) throw olErr('아웃룩 로그인 필요 (아웃룩 웹을 열어 두세요)');
    if (r.status !== 200) throw new Error('아웃룩 응답 ' + r.status);
    return JSON.parse(text(r));
  }
  var OLC = {}, OLA = {};
  async function olMsgs(day, tok) {
    var c = OLC[day]; if (c && Date.now() - c.at < 60000) return c.v;
    var d0 = new Date(day + 'T00:00:00'), d1 = new Date(d0.getTime() + 86400000);
    var u = OLB + '/mailfolders/inbox/messages?$top=200&$select=Subject,ReceivedDateTime,HasAttachments&$orderby=ReceivedDateTime desc&$filter=' + encodeURIComponent('ReceivedDateTime ge ' + d0.toISOString() + ' and ReceivedDateTime lt ' + d1.toISOString());
    var j = await olGetJ(u, tok), v = (j.value || []).filter(function (m) { return m.HasAttachments; });
    OLC[day] = { at: Date.now(), v: v }; return v;
  }
  async function olAtts(id, tok) {
    if (OLA[id]) return OLA[id];
    var j = await olGetJ(OLB + '/messages/' + id + '/attachments?$select=Name,IsInline,ContentType', tok);
    return (OLA[id] = j.value || []);
  }
  async function olFile(q) {
    var tok = olTok(); if (!tok) throw olErr('아웃룩 로그인 필요 (아웃룩 웹을 열어 두세요)');
    var day = q.day, hm = /^(\d\d):(\d\d)(?::(\d\d))?/.exec(q.t || ''); if (!hm) throw new Error('팩스 시각 모름');
    var want = new Date(day + 'T' + hm[1] + ':' + hm[2] + ':' + (hm[3] || '00')).getTime(), num = String(q.num || '').replace(/\D/g, '');
    var ms = (await olMsgs(day, tok)).filter(function (m) { var t = Date.parse(m.ReceivedDateTime); return t >= want - 120000 && t <= want + 7200000; });
    var best = null;
    for (var i = 0; i < ms.length; i++) {
      var as = await olAtts(ms[i].Id, tok);
      as.forEach(function (a) {
        var m = /__(\d*)_.*_(\d{4})(\d\d)(\d\d)-(\d\d)(\d\d)(\d\d)\.pdf$/i.exec(a.Name || ''); if (!m || a.IsInline) return;
        var t = new Date(m[2] + '-' + m[3] + '-' + m[4] + 'T' + m[5] + ':' + m[6] + ':' + m[7]).getTime(), df = Math.abs(t - want);
        var okNum = num ? m[1] === num : true; if (!okNum || df > (num ? 20 : 3) * 60000) return;
        if (!best || df < best.df) best = { df: df, mid: ms[i].Id, aid: a.Id, name: a.Name };
      });
    }
    if (!best) throw new Error('아웃룩 메일 못 찾음');
    var j = await olGetJ(OLB + '/messages/' + best.mid + '/attachments/' + best.aid, tok);
    var bin = atob(j.ContentBytes || ''), u8 = new Uint8Array(bin.length); for (var k = 0; k < bin.length; k++) u8[k] = bin.charCodeAt(k);
    if (!isPdf(u8.buffer)) throw new Error('아웃룩 첨부가 PDF 아님');
    var hub = ''; try { var rb = await gx({ method: 'GET', url: OLB + '/messages/' + best.mid + '?$select=Body', headers: { Authorization: 'Bearer ' + tok, Accept: 'application/json', Prefer: 'outlook.body-content-type="text"' } }); if (rb.status === 200) hub = (JSON.parse(text(rb)).Body || {}).Content || ''; } catch (e) {}
    return { buf: u8.buffer, type: 'application/pdf', name: best.name, hub: hub };
  }

  window.addEventListener('message', async function (ev) {
    if (ev.origin !== location.origin || !ev.data || !ev.data.wfpTmReq) return; /* 탬퍼몽키 샌드박스에선 window가 프록시라 ev.source 비교 불가 */
    var q = ev.data, rid = q.rid;
    try {
      if (q.wfpTmReq === 'ping') return reply({ rid: rid, ok: true, login: LOGIN });
      if (q.wfpTmReq === 'status') { var s = await status(); return reply({ rid: rid, ok: true, login: s }); }
      if (q.wfpTmReq === 'login') { openLogin(); return reply({ rid: rid, ok: true }); }
      if (q.wfpTmReq === 'list') {
        var r = await gx({ method: 'GET', url: listUrl(q.sd, q.ed, q.cp, q.rpp) });
        var html = text(r);
        if (!/downloadImageBtn-\d+/.test(html) && loggedOut(r)) { setLogin(false); return reply({ rid: rid, ok: false, login: true, error: '웹팩스 로그인 필요' }); }
        setLogin(true);
        return reply({ rid: rid, ok: true, html: html });
      }
      if (q.wfpTmReq === 'olfile') {
        try { var of = await olFile(q); return reply({ rid: rid, ok: true, buf: of.buf, type: of.type, name: of.name, src: 'ol', hub: of.hub }); }
        catch (e) { return reply({ rid: rid, ok: false, ol: !!e.ol, error: String(e && e.message || e) }); }
      }
      if (q.wfpTmReq === 'file') {
        var f = await gx({ method: 'POST', url: BASE + '/fax/received/images', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, data: 'recvFaxIds=' + encodeURIComponent(q.id), responseType: 'arraybuffer' });
        var ct = hdr(f, 'content-type'), buf = f.response;
        if (buf && buf.byteLength > 8 && (isTiff(buf) || isPdf(buf))) {
          setLogin(true);
          return reply({ rid: rid, ok: true, buf: buf, type: isPdf(buf) ? 'application/pdf' : 'image/tiff', name: dispName(f) });
        }
        var html2 = /html/i.test(ct) || loggedOut(f) || (f.finalUrl && /\/main/.test(f.finalUrl));
        if (html2) setLogin(false);
        return reply({ rid: rid, ok: false, login: !!html2, error: html2 ? '웹팩스 로그인 필요' : '웹팩스 파일 응답 이상 (' + (ct || f.status) + ')' });
      }
      reply({ rid: rid, ok: false, error: '모르는 요청: ' + q.wfpTmReq });
    } catch (e) { reply({ rid: rid, ok: false, error: String(e && e.message || e) }); }
  });
  function mark() { try { document.documentElement.dataset.wfpTm = VER; } catch (e) {} }
  mark(); document.addEventListener('DOMContentLoaded', mark);
  reply({ ready: 1 });
  setTimeout(function () { status().catch(function () {}); }, 2500);
})();
