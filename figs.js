/* ══════════════════════════════════════════════════════════════
   특수 투상도 비교기 — 그림 모음 (그림04 · 2026-09-30)
   공용 그리기 도우미 links/fig.js 를 쓴다. index.html(비교하기) 과 lesson.js(수업 슬라이드) 가 함께 부른다.

   한 칸의 모양
     키: { cap:'캡션 한 줄', cards:['투상법 키'…], draw:function(){ … } }
       cards — index.html 의 METHODS 키(ortho · iso · dim · cav · cab · p1 · p2 · p3).
               비교하기에서 그 투상법을 고르면 설명 아래에 이 그림이 뜬다.
     순서 = 화면에 나오는 순서.

   ▸ 근거 — 기초제도(씨마스) 교과서 「Ⅲ-4. 특수 투상도 그리기」 117~124쪽
     · 갈래: 그림 Ⅲ-35 · 등각 30°/120°/1:1:1: 그림 Ⅲ-36 · 여러 가지 등각축: 그림 Ⅲ-37
     · 부등각 축각과 축선 길이: 그림 Ⅲ-39 (18°·30°에 3/4, 5°·45°에 1/2)
       → 2026-11-30 2022 개정판(부산 인정) 87쪽 그림 Ⅲ-52 의 15°·30°·3/4 로 왼쪽 예를 바꿨다
     · 사투상 경사각과 길이: 그림 Ⅲ-40 (30°→1, 45°→3/4, 60°→1/2) · 축성 1:1:1 / 가구 1:1:1/2 · 캐비닛도 45°+1/2
     · 투시 용어: 그림 Ⅲ-43 · 그리는 순서: 124쪽 확인 실습 ①~④
     교과서 그림은 각도·비율 확인용으로만 봤고, 모양은 새로 짰다.
   ══════════════════════════════════════════════════════════════ */
var FIGS = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C, t = F.t, line = F.line, box = F.box, arrow = F.arrow;
  var D = Math.PI / 180;

  /* 면 채움 — 제도 그림이라 회색 세 톤만 */
  var TOP = '#f3f4f6', SIDE1 = '#e5e7eb', SIDE2 = '#d1d5db';
  function P(p) { return p.map(function (q) { return [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]; }); }
  function face(pts, fill) { return F.poly(P(pts), { close: 1, fill: fill, w: 2 }); }
  function add(p, v, k) { return [p[0] + v[0] * k, p[1] + v[1] * k]; }
  function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
  /* 각도 호 — 중심(cx,cy) 반지름 r, 화면 각도 a0→a1 (도, 0 = 오른쪽, 시계 반대가 +) */
  function arc(cx, cy, r, a0, a1, o) {
    o = o || {};
    var x0 = cx + r * Math.cos(a0 * D), y0 = cy - r * Math.sin(a0 * D);
    var x1 = cx + r * Math.cos(a1 * D), y1 = cy - r * Math.sin(a1 * D);
    var large = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 > a0 ? 0 : 1;
    return F.path('M' + x0.toFixed(1) + ',' + y0.toFixed(1) + ' A' + r + ',' + r + ' 0 ' + large + ' ' + sweep + ' ' +
      x1.toFixed(1) + ',' + y1.toFixed(1), { c: o.c || C.blue, w: o.w || 1.6 });
  }
  function polar(cx, cy, r, a) { return [cx + r * Math.cos(a * D), cy - r * Math.sin(a * D)]; }

  /* 축측 상자 — 앞 아래 꼭짓점 p0, 왼쪽 축 각 aL · 오른쪽 축 각 aR (수평선에서 잰 각)
     길이 kL · kR · kU (단위 a). 보이는 세 면(왼·오른·윗면)과 꼭짓점을 돌려준다. */
  function axo(p0, aL, aR, a, kL, kR, kU) {
    var L = [-Math.cos(aL * D), -Math.sin(aL * D)], R = [Math.cos(aR * D), -Math.sin(aR * D)], U = [0, -1];
    var pl = add(p0, L, a * kL), pr = add(p0, R, a * kR), pu = add(p0, U, a * kU);
    var plu = add(pl, U, a * kU), pru = add(pr, U, a * kU), pb = add(plu, R, a * kR);
    var s = face([p0, pl, plu, pu], SIDE1) + face([p0, pr, pru, pu], SIDE2) + face([pu, pru, pb, plu], TOP);
    return { s: s, p0: p0, pl: pl, pr: pr, pu: pu, plu: plu, pru: pru, pb: pb };
  }
  /* 사투상 상자 — 정면 왼쪽 아래 (x,y), 정면 한 변 w·높이 h, 경사각 ang, 깊이 d(px) */
  function obl(x, y, w, h, ang, d) {
    var v = [Math.cos(ang * D) * d, -Math.sin(ang * D) * d];
    var fl = [x, y], fr = [x + w, y], ftr = [x + w, y - h], ftl = [x, y - h];
    var s = face([ftl, ftr, add(ftr, v, 1), add(ftl, v, 1)], TOP) +
      face([fr, add(fr, v, 1), add(ftr, v, 1), ftr], SIDE2) +
      face([fl, fr, ftr, ftl], C.paper);
    return { s: s, fr: fr, v: v, ftr: ftr };
  }

  return {

  /* ─────────── 특수 투상도 전체 ─────────── */
  kinds: { cards: ['ortho'],
    cap: '특수 투상도의 갈래 — 축측 · 사투상은 평행투상(소점 없음), 투시 투상만 소점이 있다',
    draw: function () {
      var s = box(12, 118, 112, 44, { fill: C.grayL, label: '특수 투상도' });
      var mids = [[160, 46, '축측 투상도', 1], [160, 140, '사투상도', 1], [160, 226, '투시 투상도', 0]];
      s += F.poly([[124, 140], [142, 140]], { w: 1.6 }) + line(142, 46, 142, 226, { w: 1.6 });
      mids.forEach(function (m) {
        s += line(142, m[1], m[0], m[1], { w: 1.6 });
        s += box(m[0], m[1] - 18, 124, 36, { fill: m[3] ? C.blueL : C.orangeL, c: m[3] ? C.blue : C.orange, label: m[2], size: 15 });
      });
      /* 축측 → 등각 · 부등각 */
      s += line(284, 46, 300, 46, { w: 1.4 }) + line(300, 28, 300, 64, { w: 1.4 });
      [[28, '등각 투상도'], [64, '부등각 투상도']].forEach(function (q) {
        s += line(300, q[0], 312, q[0], { w: 1.4 }) + t(318, q[0], q[1], { size: 15 });
      });
      /* 투시 → 평행 · 유각 · 경사 */
      s += line(284, 226, 300, 226, { w: 1.4 }) + line(300, 194, 300, 258, { w: 1.4 });
      [[194, '평행 투시도', '(1점)'], [226, '유각 투시도', '(2점)'], [258, '경사 투시도', '(3점)']].forEach(function (q) {
        s += line(300, q[0], 312, q[0], { w: 1.4 }) + t(318, q[0], q[1], { size: 15 }) + t(410, q[0], q[2], { size: 13, c: C.sub });
      });
      s += t(318, 140, '(카발리에도 · 캐비닛도)', { size: 13, c: C.sub });
      s += box(20, 286, 14, 14, { fill: C.blueL, c: C.blue, r: 3 }) + t(40, 293, '평행투상 — 소점 0개', { size: 13 }) +
        box(210, 286, 14, 14, { fill: C.orangeL, c: C.orange, r: 3 }) + t(230, 293, '투시투상 — 소점 1 · 2 · 3개', { size: 13 });
      return F.svg(480, 314, s);
    } },

  rays: { cards: ['ortho', 'p1'],
    cap: '평행투상은 투상선이 나란해 멀어도 크기가 같고, 투시투상은 시선이 눈으로 모여 멀수록 작아진다',
    draw: function () {
      var s = t(120, 26, '평행투상', { a: 'm', b: 1, size: 17, c: C.blue }) +
        t(360, 26, '투시투상', { a: 'm', b: 1, size: 17, c: C.orange }) + line(240, 16, 240, 250, { c: C.grayM, w: 1.4, dash: '6 5' });
      /* 왼쪽 — 화면 x=44, 기둥 두 개(가까운 것 · 먼 것) */
      s += line(44, 56, 44, 214, { c: C.ink, w: 3 }) + t(44, 230, '화면', { a: 'm', size: 13, c: C.sub });
      [112, 190].forEach(function (x) {
        s += box(x, 80, 22, 100, { fill: C.grayL, r: 2, w: 1.4 });
        s += line(44, 80, x, 80, { c: C.blue, w: 1.2, dash: '5 4' }) + line(44, 180, x, 180, { c: C.blue, w: 1.2, dash: '5 4' });
      });
      s += line(44, 80, 44, 180, { c: C.blue, w: 5 });
      s += t(124, 202, '가까움', { a: 'm', size: 13, c: C.sub }) + t(201, 202, '멂', { a: 'm', size: 13, c: C.sub });
      s += t(120, 262, '투상선이 나란하다 → 크기 그대로', { a: 'm', size: 14, b: 1 });
      /* 오른쪽 — 눈 (262,130), 화면 x=318, 기둥 x=366 · 440 */
      var ex = 262, ey = 130, px = 318;
      s += line(px, 56, px, 214, { c: C.ink, w: 3 }) + t(px, 230, '화면', { a: 'm', size: 13, c: C.sub });
      s += F.circle(ex, ey, 6, { fill: C.orange, c: C.orange }) + t(ex - 2, ey + 24, '눈', { a: 'm', size: 14, b: 1, c: C.orange });
      [[366, 18], [440, 18]].forEach(function (q, i) {
        var x = q[0];
        s += box(x, 80, q[1], 100, { fill: C.grayL, r: 2, w: 1.4 });
        s += line(ex, ey, x, 80, { c: C.orange, w: 1.1, dash: '5 4' }) + line(ex, ey, x, 180, { c: C.orange, w: 1.1, dash: '5 4' });
        var k = (px - ex) / (x - ex), y1 = ey + (80 - ey) * k, y2 = ey + (180 - ey) * k;
        s += line(px + (i ? 5 : -5), y1, px + (i ? 5 : -5), y2, { c: C.orange, w: 5 });
      });
      s += t(375, 202, '가까움', { a: 'm', size: 13, c: C.sub }) + t(449, 202, '멂', { a: 'm', size: 13, c: C.sub });
      s += t(360, 262, '시선이 모인다 → 멀수록 작게', { a: 'm', size: 14, b: 1 });
      return F.svg(480, 280, s);
    } },

  /* ─────────── 축측 투상도 ─────────── */
  isoAngle: { cards: ['iso'],
    cap: '등각 투상도 — 밑면 모서리를 수평선과 30°로 잡으면 세 모서리가 120°로 만나고, 세 축의 척도 비는 1 : 1 : 1',
    draw: function () {
      var b = axo([240, 236], 30, 30, 104, 1, 1, 1), s = '';
      s += line(96, 236, 384, 236, { c: C.sub, w: 1.2 }) + t(390, 236, '수평선', { size: 13, c: C.sub });
      s += b.s;
      /* 30° — 앞 아래 꼭짓점 좌우 */
      s += arc(240, 236, 62, 0, 30) + arc(240, 236, 62, 180, 150);
      s += t(316, 226, '30°', { b: 1, c: C.blue, ans: 1 }) + t(164, 226, '30°', { b: 1, c: C.blue, a: 'e', ans: 1 });
      /* 120° — 세 면이 만나는 꼭짓점(pu) 둘레 */
      var u = b.pu;
      s += arc(u[0], u[1], 22, -90, 30, { c: C.orange }) + arc(u[0], u[1], 22, 30, 150, { c: C.orange }) + arc(u[0], u[1], 22, 150, 270, { c: C.orange });
      s += t(u[0], u[1] - 36, '120°', { a: 'm', b: 1, c: C.orange, size: 15 }) +
        t(u[0] + 40, u[1] + 22, '120°', { a: 'm', b: 1, c: C.orange, size: 15 }) +
        t(u[0] - 40, u[1] + 22, '120°', { a: 'm', b: 1, c: C.orange, size: 15 });
      /* 1 : 1 : 1 */
      var m1 = mid(b.pl, b.plu), m2 = mid(b.pru, b.pb), m3 = mid(b.plu, b.pb);
      s += t(m1[0] - 12, m1[1], '1', { a: 'e', b: 1 }) + t(m2[0] + 10, m2[1] - 12, '1', { b: 1 }) + t(m3[0] - 10, m3[1] - 12, '1', { a: 'e', b: 1 });
      return F.svg(480, 262, s);
    } },

  isoAxes: { cards: ['iso'],
    cap: '여러 가지 등각축 — 축을 바꿔 아래보기 · 위보기로 그리거나, 긴 물체는 기울여도 세 모서리 120°는 지킨다',
    draw: function () {
      var s = '';
      /* ① 아래보기 — 윗면이 보인다 */
      var a = axo([80, 168], 30, 30, 56, 1, 1, 1);
      s += a.s;
      /* ② 위보기 — 밑면이 보인다 (위아래를 뒤집은 등각축) */
      var b = axo([240, 252], 30, 30, 56, 1, 1, 1);
      s += '<g transform="translate(0 156) scale(1 -1) translate(0 -156)">' + b.s + '</g>';
      /* ③ 긴 물체 — 등각축 전체를 돌려 긴 모서리를 수평으로 */
      var c = axo([0, 0], 30, 30, 34, 1, 3.2, 1);
      s += '<g transform="translate(346 176) rotate(30)">' + c.s + '</g>';
      s += t(80, 214, '① 아래보기', { a: 'm', b: 1 }) + t(80, 236, '윗면이 보인다', { a: 'm', size: 13, c: C.sub });
      s += t(240, 214, '② 위보기', { a: 'm', b: 1 }) + t(240, 236, '밑면이 보인다', { a: 'm', size: 13, c: C.sub });
      s += t(400, 214, '③ 긴 물체', { a: 'm', b: 1 }) + t(400, 236, '30°가 아니어도 120°', { a: 'm', size: 13, c: C.sub });
      s += line(160, 30, 160, 200, { c: C.grayM, w: 1.2, dash: '6 5' }) + line(320, 30, 320, 200, { c: C.grayM, w: 1.2, dash: '6 5' });
      return F.svg(480, 254, s);
    } },

  dimAxes: { cards: ['dim'],
    cap: '부등각 투상도 — 두 축은 같은 척도, 나머지 한 축은 3/4 · 1/2 로 줄인다 (2022 교과서 예: 15°·30° 에 3/4 · 2015 교과서 예: 5°·45° 에 1/2)',
    draw: function () {
      var s = '';
      [[120, 15, 30, 0.75, '3/4'], [360, 5, 45, 0.5, '1/2']].forEach(function (q) {
        var x = q[0], y = 216, b = axo([x, y], q[1], q[2], 92, 1, q[3], 1);
        s += line(x - 108, y, x + 108, y, { c: C.sub, w: 1.2 }) + b.s;
        s += arc(x, y, 58, 180, 180 - q[1]) + arc(x, y, 50, 0, q[2], { c: C.orange });
        var lp = polar(x, y, 72, 180 - q[1] / 2), rp = polar(x, y, 66, q[2] / 2);
        s += t(lp[0] - 2, lp[1] + 2, q[1] + '°', { a: 'e', b: 1, c: C.blue, size: 15 }) +
          t(rp[0] + 4, rp[1] + 2, q[2] + '°', { b: 1, c: C.orange, size: 15 });
        var m1 = mid(b.pl, b.plu), m2 = mid(b.plu, b.pb), m3 = mid(b.pru, b.pb);
        s += line(b.plu[0], b.plu[1], b.pb[0], b.pb[1], { c: C.orange, w: 3.2 }) + line(b.p0[0], b.p0[1], b.pr[0], b.pr[1], { c: C.orange, w: 3.2 });
        s += t(m1[0] - 10, m1[1], '1', { a: 'e', b: 1 }) + t(m3[0] + 8, m3[1] - 12, '1', { b: 1 }) +
          t(m2[0] - 4, m2[1] - 16, q[4], { a: 'e', b: 1, c: C.orange, ans: 1 });
      });
      s += line(240, 30, 240, 236, { c: C.grayM, w: 1.2, dash: '6 5' });
      s += t(240, 254, '줄인 축(주황)만 짧다 — 1 : 1 : 3/4 · 1 : 1 : 1/2', { a: 'm', size: 14, ans: 1 });
      return F.svg(480, 272, s);
    } },

  /* ─────────── 사투상도 ─────────── */
  oblAngle: { cards: ['cav', 'cab'],
    cap: '사투상도 — 정면은 실제 모양, 경사축은 30° · 45° · 60° 로 긋고 깊이는 기준 척도의 1 · 3/4 · 1/2 로 (교과서 그림 Ⅲ-40)',
    draw: function () {
      var s = '';
      [[26, 30, 1, '1'], [182, 45, 0.75, '3/4'], [338, 60, 0.5, '1/2']].forEach(function (q) {
        var x = q[0], w = 70, y = 196, b = obl(x, y, w, w, q[1], w * q[2]);
        s += b.s;
        /* 경사각 — 정면 오른쪽 아래 꼭짓점에서 수평선과 잰다 */
        s += line(x + w, y, x + w + 62, y, { c: C.sub, w: 1 }) + line(x + w, y, x + w + b.v[0] * 1.35, y + b.v[1] * 1.35, { c: C.sub, w: 1, dash: '4 3' });
        s += arc(x + w, y, 34, 0, q[1]);
        var lp = polar(x + w, y, 46, q[1] / 2);
        s += t(lp[0] + 2, lp[1], q[1] + '°', { b: 1, c: C.blue, size: 15 });
        s += F.dim(x, y, x + w, y, '1', { off: 20, side: -1 });
        var e0 = b.ftr, e1 = add(b.ftr, b.v, 1), m = mid(e0, e1);
        s += t(m[0] - 8, m[1] - 12, q[3], { a: 'e', b: 1, c: C.orange });
        s += line(e0[0], e0[1], e1[0], e1[1], { c: C.orange, w: 3.2 });
      });
      s += t(240, 252, '정육면체 예 · 깊이 모서리(주황)의 축 척도 비교', { a: 'm', size: 14 });
      return F.svg(480, 270, s);
    } },

  cavCab: { cards: ['cav', 'cab'],
    cap: '같은 정육면체를 45° 사투상으로 — 깊이 1배는 길어 보이고, 절반으로 줄이면(캐비닛도) 깊이가 덜 강조된다',
    draw: function () {
      var s = '';
      [[60, 1, '카발리에 — 깊이 1', '1 : 1 : 1 (축성 제도)'], [300, 0.5, '캐비닛 — 깊이 1/2', '1 : 1 : 1/2 (가구 제도)']].forEach(function (q, i) {
        var x = q[0], w = 96, y = 214, b = obl(x, y, w, w, 45, w * q[1]);
        s += b.s;
        var e0 = b.ftr, e1 = add(b.ftr, b.v, 1);
        s += line(e0[0], e0[1], e1[0], e1[1], { c: i ? C.green : C.red, w: 3.2 });
        s += t(x + w / 2, 240, q[2], { a: 'm', b: 1, c: i ? C.green : C.red }) + t(x + w / 2, 262, q[3], { a: 'm', size: 13, c: C.sub, ans: 1 });
      });
      s += line(240, 24, 240, 226, { c: C.grayM, w: 1.2, dash: '6 5' });
      s += t(118, 30, '길어 보인다', { a: 'm', size: 14, c: C.red }) + t(358, 70, '정육면체답다', { a: 'm', size: 14, c: C.green });
      return F.svg(480, 280, s);
    } },

  /* ─────────── 투시 투상도 ─────────── */
  perspTerms: { cards: ['p1', 'p2', 'p3'],
    cap: '투시 투상도의 용어 — 서 있는 땅이 기면(GP), 세운 화면이 화면(PP), 눈높이 선이 수평선(HL), 선이 모이는 점이 소점(VP)',
    draw: function () {
      /* 비스듬히 본 공간: (X 화면을 따라 오른쪽, Y 위, Z 눈에서 멀어지는 쪽) → 종이 */
      function q(X, Y, Z) { return [30 + X + Z * 1.1, 262 - Y - Z * 0.45]; }
      var s = '', Z = 90, E = [30, 95, 10];
      s += F.poly([q(0, 0, 0), q(280, 0, 0), q(280, 0, 150), q(0, 0, 150)], { close: 1, fill: C.greenL, c: C.green, w: 1.4 });
      /* 화면 뒤의 물체 (Z 115~145) */
      var bx0 = 170, bx1 = 220, by = 50, bz0 = 115, bz1 = 145;
      s += F.poly([q(bx0, 0, bz0), q(bx1, 0, bz0), q(bx1, by, bz0), q(bx0, by, bz0)], { close: 1, fill: C.grayM, w: 1.4 }) +
        F.poly([q(bx1, 0, bz0), q(bx1, 0, bz1), q(bx1, by, bz1), q(bx1, by, bz0)], { close: 1, fill: C.grayM, w: 1.4 }) +
        F.poly([q(bx0, by, bz0), q(bx1, by, bz0), q(bx1, by, bz1), q(bx0, by, bz1)], { close: 1, fill: C.grayL, w: 1.4 });
      /* 화면 PP — 기면에 수직으로 세운 판 (반투명) */
      s += F.poly([q(0, 0, Z), q(280, 0, Z), q(280, 150, Z), q(0, 150, Z)], { close: 1, fill: C.blueL, c: C.blue, w: 1.6 })
        .replace('fill="' + C.blueL + '"', 'fill="' + C.blueL + '" fill-opacity=".6"');
      /* 시선 — 눈에서 물체 앞면 꼭짓점으로, 화면과 만나는 점을 이으면 투시도 */
      var ep = q(E[0], E[1], E[2]);
      function hit(X, Y, Zc) { var k = (Z - E[2]) / (Zc - E[2]); return q(E[0] + (X - E[0]) * k, E[1] + (Y - E[1]) * k, Z); }
      var corners = [[bx0, 0], [bx1, 0], [bx1, by], [bx0, by]];
      var img = corners.map(function (c) { return hit(c[0], c[1], bz0); });
      corners.forEach(function (c) { var p = q(c[0], c[1], bz0); s += line(ep[0], ep[1], p[0], p[1], { c: C.sub, w: 1, dash: '4 3' }); });
      s += F.poly(img, { close: 1, fill: C.orangeL, c: C.orange, w: 2 });
      /* 수평선 HL(눈높이) · 소점 VP(깊이 방향 모서리가 모이는 점) · 기선 GL */
      var h0 = q(0, E[1], Z), h1 = q(280, E[1], Z), vp = q(E[0], E[1], Z);
      s += line(h0[0], h0[1], h1[0], h1[1], { c: C.blue, w: 1.8 });
      img.forEach(function (p) { s += line(p[0], p[1], vp[0], vp[1], { c: C.red, w: 1, dash: '3 3' }); });
      s += F.circle(vp[0], vp[1], 5, { fill: C.red, c: C.red });
      var g0 = q(0, 0, Z), g1 = q(280, 0, Z);
      s += line(g0[0], g0[1], g1[0], g1[1], { c: C.ink, w: 2.8 });
      var sp = q(E[0], 0, E[2]);
      s += line(sp[0], sp[1], ep[0], ep[1] + 7, { c: C.orange, w: 1.4, dash: '4 3' }) + F.circle(ep[0], ep[1], 7, { fill: C.orange, c: C.orange });
      /* 이름표 */
      var gp = q(150, 0, 12);
      s += t(gp[0], gp[1], '기면 GP', { a: 'm', b: 1, c: C.green, size: 15 });
      s += t(q(8, 138, Z)[0], q(8, 138, Z)[1], '화면 PP', { b: 1, c: C.blue, size: 15 });
      s += t(g1[0] + 6, g1[1] + 2, '기선 GL', { b: 1, size: 15 });
      s += t(h0[0] - 6, h0[1] - 12, '수평선 HL', { a: 'e', b: 1, c: C.blue, size: 15 });
      s += t(vp[0] + 4, vp[1] - 16, '소점 VP', { b: 1, c: C.red, size: 15 });
      s += t(ep[0], ep[1] - 20, '시점 EP', { a: 'm', b: 1, c: C.orange, size: 15 });
      var ob = q(bx1, by, bz1);
      s += F.callout(ob[0] - 2, ob[1] + 2, ob[0] + 18, ob[1] - 22, '물체');
      return F.svg(480, 290, s);
    } },

  perspSteps: { cards: ['p1', 'p2', 'p3'],
    cap: '투시 투상도 그리는 순서 — ① 정투상도 ② 소점 잡기 ③ 소점으로 연장선 ④ 필요 없는 선 지우기 (1점 투시 예)',
    draw: function () {
      var s = '', W = 118;
      var names = ['정투상도를\n그린다', '소점의 자리를\n잡는다', '소점에서\n모서리로 연장선', '필요 없는 선을\n지운다'];
      for (var i = 0; i < 4; i++) {
        var ox = 4 + i * W, fx = ox + 22, fy = 96, fw = 44, fh = 40, vx = ox + 92, vy = 64;
        s += F.num(ox + 18, 22, i + 1);
        if (i >= 1) s += line(ox + 8, vy, ox + W - 8, vy, { c: C.blue, w: 1.2 }) + F.circle(vx, vy, 4.5, { fill: C.red, c: C.red });
        if (i === 1) s += t(vx, vy - 14, 'VP', { a: 'm', size: 13, b: 1, c: C.red });
        if (i === 2) {
          [[fx, fy], [fx + fw, fy], [fx + fw, fy + fh], [fx, fy + fh]].forEach(function (p) {
            s += line(p[0], p[1], vx, vy, { c: C.red, w: 1, dash: '4 3' });
          });
        }
        if (i === 3) {
          var k = 0.42;
          function toward(p) { return [p[0] + (vx - p[0]) * k, p[1] + (vy - p[1]) * k]; }
          var a = [fx, fy], b = [fx + fw, fy], c = [fx + fw, fy + fh];
          s += F.poly([a, b, toward(b), toward(a)], { close: 1, fill: TOP, w: 1.8 }) +
            F.poly([b, c, toward(c), toward(b)], { close: 1, fill: SIDE2, w: 1.8 });
        }
        s += box(fx, fy, fw, fh, { fill: C.paper, r: 0, w: 2 });
        if (i === 0) s += t(fx + fw / 2, fy + fh + 14, '정면도', { a: 'm', size: 13, c: C.sub });
        s += t(ox + W / 2, 186, names[i], { a: 'm', size: 13, b: 1 });
        if (i < 3) s += arrow(ox + W - 6, 120, ox + W + 6, 120, { c: C.sub, w: 1.4, head: 8 });
      }
      return F.svg(480, 214, s);
    } }

  };
})();
