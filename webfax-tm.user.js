// ==UserScript==
// @name         주문서 매칭 · U+웹팩스 바로 불러오기
// @namespace    https://useran-coder.github.io/sales/
// @version      1.1
// @description  주문서 매칭(order.html)에서 «불러오기»를 누르면 이 브라우저의 U+웹팩스 로그인으로 팩스를 바로 받아 주문서 함에 올림
// @match        https://useran-coder.github.io/sales/order.html*
// @grant        GM_xmlhttpRequest
// @connect      webfax.uplus.co.kr
// @run-at       document-start
// @updateURL    https://useran-coder.github.io/sales/webfax-tm.user.js
// @downloadURL  https://useran-coder.github.io/sales/webfax-tm.user.js
// ==/UserScript==
(function () {
  'use strict';
  var VER = 'tm-1.1', BASE = 'https://webfax.uplus.co.kr';
  function reply(o) { window.postMessage(Object.assign({ wfpTmRes: 1, ver: VER }, o), location.origin); }
  function gx(opt) {
    return new Promise(function (res, rej) {
      GM_xmlhttpRequest(Object.assign({ timeout: 60000, onload: res, onerror: function () { rej(new Error('웹팩스 연결 실패')); }, ontimeout: function () { rej(new Error('웹팩스 응답 없음')); } }, opt));
    });
  }
  function hdr(r, k) { var m = new RegExp('^' + k + ':\\s*(.*)$', 'im').exec(r.responseHeaders || ''); return m ? m[1].trim() : ''; }
  function loggedOut(r) { var u = r.finalUrl || ''; return /\/main(\?|$)/.test(u) || /type="password"/.test(typeof r.responseText === 'string' ? r.responseText.slice(0, 20000) : ''); }
  window.addEventListener('message', async function (ev) {
    if (ev.origin !== location.origin || !ev.data || !ev.data.wfpTmReq) return; // 탬퍼몽키 샌드박스에선 window가 프록시라 ev.source 비교 불가
    var q = ev.data, rid = q.rid;
    try {
      if (q.wfpTmReq === 'ping') return reply({ rid: rid, ok: true });
      if (q.wfpTmReq === 'list') {
        var r = await gx({ method: 'GET', url: BASE + '/fax/received?sd=' + q.sd + '&ed=' + q.ed + '&statId=0&recvNum=&sendNum=&memo=&cp=' + (q.cp || 1) + '&ot=&st=&rpp=100' });
        var html = r.responseText || '';
        if (!/downloadImageBtn-\d+/.test(html) && loggedOut(r)) return reply({ rid: rid, ok: false, login: true, error: '웹팩스 로그인 필요' });
        return reply({ rid: rid, ok: true, html: html });
      }
      if (q.wfpTmReq === 'file') {
        var f = await gx({ method: 'POST', url: BASE + '/fax/received/images', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, data: 'recvFaxIds=' + encodeURIComponent(q.id), responseType: 'arraybuffer' });
        var ct = hdr(f, 'content-type');
        if (!/tiff|image|octet/i.test(ct)) return reply({ rid: rid, ok: false, login: /html/i.test(ct), error: /html/i.test(ct) ? '웹팩스 로그인 필요' : '웹팩스 파일 응답 이상' });
        return reply({ rid: rid, ok: true, buf: f.response, type: ct.split(';')[0] });
      }
    } catch (e) { reply({ rid: rid, ok: false, error: String(e && e.message || e) }); }
  });
  try { document.documentElement.dataset.wfpTm = VER; } catch (e) {}
  reply({ ready: 1 });
})();
