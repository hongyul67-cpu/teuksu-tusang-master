/* ══════════════════════════════════════════════════════════════
   특수 투상도 비교기 — 수업 슬라이드 원고
   화면은 links 의 공용 board-pro.js 가 그린다. 이 파일은 원고만 담는다.

   ▸ 근거 자료 (실제로 열어서 확인한 것만 옮겼다)
     · 기초제도(씨마스 2015개정) 교과서 PDF
       「Ⅲ. 제도의 기본 도법 — 4. 특수 투상도 그리기」 117~125쪽
     · 같은 단원 강의용 PPT (Ⅲ_04, 17장)
     · 용어는 교과서 표기 그대로 — 축측 투상도 · 등각 투상도 · 부등각 투상도 ·
       2등각 투상도 · 사투상도 · 캐비닛도 · 투시 투상도 · 평행/유각/경사 투시도 ·
       기면(GP) · 화면(PP) · 기선(GL) · 수평선(HL) · 시점(EP) · 소점(VP)

   ▸ 그림은 도구가 이미 가진 것을 그대로 부른다 (수업슬라이드 규격 5)
     index.html 의 drawShape(캔버스, 물체, 투상법, 옵션) 을 window.TFIG 로 받아 쓴다.
     소실점 표시(showVP)까지 도구가 하던 그대로다. 여기서 다시 계산하지 않는다.
     슬라이드에만 필요한 그림 5개만 아래 「새로 그린 것」에 있다.
     → 2026-09-30 그 5개를 figs.js 로 옮겼다(비교하기 화면과 같은 그림). 여기 것은 fig.js 를 못 불렀을 때만 쓴다.

   ▸ 비교하기 화면(도구 본체)은 그대로 둔다. 슬라이드는 별도의 한 벌이다.
   ══════════════════════════════════════════════════════════════ */
(function () {
'use strict';

var st = document.createElement('style');
st.textContent =
  '#bp .bp-fig{background:#0f1a27;border-color:#2f3b4f}' +
  '#bp .bp-fig .lfig{flex:1 1 100%;width:100%;min-width:0;display:flex;gap:2vw;' +
  '  align-items:center;justify-content:center}' +
  '#bp .bp-fig .lfig>div{flex:1;min-width:0;text-align:center}' +
  /* 캔버스는 높이를 못 박아야 한다 — drawShape 가 getBoundingClientRect 로 크기를 잰다 */
  '#bp .bp-fig canvas{width:100%;height:29vh;display:block}' +
  '#bp-in.compact .bp-fig canvas{height:17vh}' +
  '#bp .bp-fig svg{width:100%;height:auto;max-height:29vh}' +
  '#bp-in.compact .bp-fig svg{max-height:17vh}' +
  '@media(max-width:640px){#bp .bp-fig canvas{height:19vh}' +
  '  #bp-in.compact .bp-fig canvas{height:12vh}' +
  '  #bp .bp-fig svg{max-height:19vh}' +
  '  #bp-in.compact .bp-fig svg{max-height:12vh}' +
  '  #bp .bp-fig .lfig{gap:8px}}' +
  '#bp .bp-fig .lcap{color:#93a2ba;font-weight:800;margin-top:3px;' +
  '  font-size:clamp(11px,1vw,17px)}' +
  /* 슬라이드용 SVG 는 이 도구의 색을 그대로 쓴다 */
  '#bp .sfig .ln{fill:none;stroke:#e7dec6;stroke-width:1.6}' +
  '#bp .sfig .lnw{fill:none;stroke:#e7dec6;stroke-width:2.6;stroke-linejoin:round}' +
  '#bp .sfig .dsh{fill:none;stroke:#8fa6bd;stroke-width:1.1;stroke-dasharray:4,3}' +
  '#bp .sfig .fc{fill:#e7dec6;stroke:#1c3247;stroke-width:1.2}' +
  '#bp .sfig .tx{fill:#93a2ba;font-size:7px;font-weight:700}' +
  '#bp .sfig .tx.on{fill:#5bc8de}' +
  '#bp .sfig .vp{fill:#e2564a}';
document.head.appendChild(st);

/* ── 도구의 그리기 함수를 캔버스에 부른다 ──
   figHtml() 은 innerHTML 로 바로 꽂히므로, 다음 프레임이면 캔버스가 이미 화면에 있다.
   그때 크기를 잴 수 있어야 drawShape 가 제 크기로 그린다. */
var cvSeq = 0;
function cv(shape, method, opt) {
  var id = 'lcv' + (++cvSeq);
  requestAnimationFrame(function () {
    var el = document.getElementById(id), F = window.TFIG;
    if (el && F && F.drawShape) { try { F.drawShape(el, shape, method, opt || {}); } catch (e) {} }
  });
  return '<canvas id="' + id + '"></canvas>';
}
function one(html) { return '<div class="lfig"><div>' + html + '</div></div>'; }
function two(a, ca, b, cb) {
  return '<div class="lfig">' +
    '<div>' + a + '<div class="lcap">' + ca + '</div></div>' +
    '<div>' + b + '<div class="lcap">' + cb + '</div></div></div>';
}
function S(w, h, body) {
  return '<svg class="sfig" viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">' + body + '</svg>';
}

/* ══════════ 새로 그린 것 — 슬라이드에만 필요한 그림 5개 ══════════ */
var NEW = {};

/* ① 특수 투상도의 갈래 (교과서 117쪽 그림 Ⅲ-35 계통도) */
NEW.tree = S(280, 108,
  '<text class="tx on" x="14" y="58" style="font-size:9px">특수 투상도</text>' +
  '<path class="dsh" d="M74 54 H96 M96 22 V88 M96 22 H120 M96 55 H120 M96 88 H120"/>' +
  '<text class="tx" x="124" y="25" style="font-size:8.5px">축측 투상도</text>' +
  '<text class="tx" x="124" y="58" style="font-size:8.5px">사투상도</text>' +
  '<text class="tx" x="124" y="91" style="font-size:8.5px">투시 투상도</text>' +
  '<path class="dsh" d="M186 25 H198 M198 12 V38 M198 12 H208 M198 38 H208"/>' +
  '<text class="tx" x="211" y="15">등각 투상도</text>' +
  '<text class="tx" x="211" y="41">부등각 투상도</text>' +
  '<path class="dsh" d="M192 91 H200 M200 74 V104 M200 74 H210 M200 89 H210 M200 104 H210"/>' +
  '<text class="tx" x="213" y="77">평행 투시도</text>' +
  '<text class="tx" x="213" y="92">유각 투시도</text>' +
  '<text class="tx" x="213" y="107">경사 투시도</text>');

/* ② 여러 가지 등각축 (교과서 118쪽 그림 Ⅲ-37) */
NEW.axes = S(240, 96,
  [['아래보기 등각 투상', 20, 1], ['위보기 등각 투상', 100, -1], ['길이가 긴 물체', 180, 1]]
  .map(function (t) {
    var x = t[1] + 26, y = 48, s = t[2];
    return '<g>' +
      '<line class="lnw" x1="' + x + '" y1="' + y + '" x2="' + (x) + '" y2="' + (y - 26 * s) + '"/>' +
      '<line class="lnw" x1="' + x + '" y1="' + y + '" x2="' + (x - 24) + '" y2="' + (y + 13 * s) + '"/>' +
      '<line class="lnw" x1="' + x + '" y1="' + y + '" x2="' + (x + 24) + '" y2="' + (y + 13 * s) + '"/>' +
      '<text class="tx on" x="' + x + '" y="' + (y - 30 * s) + '" text-anchor="middle" style="font-size:6.5px">120°</text>' +
      '<text class="tx" x="' + x + '" y="88" text-anchor="middle" style="font-size:6.5px">' + t[0] + '</text>' +
      '</g>';
  }).join('') +
  '<text class="tx" x="120" y="10" text-anchor="middle" style="font-size:6.5px">등각축을 달리해도 세 모서리는 언제나 120° 등각</text>');

/* ③ 사투상도의 각도와 경사면 길이 (교과서 119쪽 그림 Ⅲ-40) */
NEW.obl = S(250, 106,
  [[30, 22, '30°'], [45, 100, '45°'], [60, 178, '60°']].map(function (t) {
    var a = t[0] * Math.PI / 180, x = t[1], y = 74, d = 30;
    var dx = (d * Math.cos(a)).toFixed(1), dy = (d * Math.sin(a)).toFixed(1);
    return '<g>' +
      '<rect class="fc" x="' + x + '" y="' + (y - 30) + '" width="30" height="30"/>' +
      '<path class="lnw" d="M' + x + ' ' + (y - 30) + ' l' + dx + ' -' + dy + ' h30 l-' + dx + ' ' + dy + ' z"/>' +
      '<path class="lnw" d="M' + (x + 30) + ' ' + (y - 30) + ' l' + dx + ' -' + dy + ' v30 l-' + dx + ' ' + dy + ' z"/>' +
      '<text class="tx on" x="' + (x + 15) + '" y="' + (y + 12) + '" text-anchor="middle">' + t[2] + '</text>' +
      '</g>';
  }).join('') +
  '<text class="tx" x="125" y="100" text-anchor="middle">정면은 실제 모양 · 경사면 길이는 정면 길이의 1 · 3/4 · 1/2 로</text>');

/* ④ 투시 투상도의 용어 (교과서 120쪽 그림 Ⅲ-43) */
NEW.terms = S(250, 112,
  '<line class="ln" x1="18" y1="46" x2="232" y2="46"/>' +
  '<text class="tx on" x="234" y="44" text-anchor="end" style="font-size:6.5px">수평선 HL</text>' +
  '<circle class="vp" cx="96" cy="46" r="3.4"/><text class="tx on" x="90" y="40" style="font-size:6.5px">소점 VP</text>' +
  '<circle class="vp" cx="176" cy="46" r="3.4"/>' +
  '<line class="ln" x1="18" y1="84" x2="232" y2="84"/>' +
  '<text class="tx" x="234" y="94" text-anchor="end" style="font-size:6.5px">기선 GL (기면과 화면이 만나는 선)</text>' +
  '<rect class="fc" x="104" y="56" width="42" height="28"/>' +
  '<path class="dsh" d="M104 56 L96 46 M146 56 L176 46 M104 84 L96 46 M146 84 L176 46"/>' +
  '<circle cx="40" cy="20" r="3.4" fill="#5bc8de"/>' +
  '<text class="tx on" x="46" y="18" style="font-size:6.5px">시점 EP (눈)</text>' +
  '<text class="tx" x="18" y="108" style="font-size:6.5px">기면 GP = 서 있는 지평면 · 화면 PP = 기면에 수직으로 세운 화면</text>');

/* ⑤ 투시 투상도를 그리는 순서 (교과서 124쪽 확인 실습) */
NEW.steps = S(280, 84,
  ['① 정투상도를 그린다', '② 소점의 자리를 잡는다',
   '③ 소점에서 각 모서리로 연장선', '④ 필요 없는 선을 지운다']
  .map(function (t, i) {
    var x = 6 + i * 69;
    return '<rect class="ln" x="' + x + '" y="24" width="60" height="34" rx="6"/>' +
      '<text class="tx on" x="' + (x + 30) + '" y="20" text-anchor="middle" style="font-size:7px">' + (i + 1) + '단계</text>' +
      '<foreignObject x="' + (x + 3) + '" y="28" width="54" height="30">' +
      '<div xmlns="http://www.w3.org/1999/xhtml" style="color:#cfd8e6;font-size:6px;line-height:1.35;' +
      'text-align:center;font-family:sans-serif">' + t.replace(/^. /, '') + '</div></foreignObject>' +
      (i < 3 ? '<path class="dsh" d="M' + (x + 62) + ' 41 h5"/>' : '');
  }).join('') +
  '<text class="tx" x="140" y="76" text-anchor="middle">1점 · 2점 · 3점 투시도 모두 같은 순서로 그린다</text>');

/* ══════════ figs.js 의 그림 — 비교하기 화면과 같은 그림 ══════════
   (2026-09-30 그림04) 위 「새로 그린 것」 5장은 figs.js 로 옮겨 규격대로 다시 그렸다
   (흰 종이 바탕 · 글자 16). fig.js 를 못 불렀을 때만 옛 그림을 쓴다. */
function F(key, old, hide) {
  var G = window.FIG;
  /* hide — 그 장의 빈칸·퀴즈 정답이 되는 이름표(ans)를 ? 로 가린다 (정답 유출 방지) */
  if (G && G.has && G.has(key)) return one(G.svgOf(key, hide ? { labels: false } : {}));
  return old ? one(old) : '';
}

/* ══════════ 그림 등록 ══════════ */
var FIGS = {
  orthoVsIso: function () {
    return two(cv('L', 'ortho', { pad: 14 }), '정투상도 — 평면 도형',
               cv('L', 'iso', { pad: 14 }), '등각 투상도 — 입체도');
  },
  tree:  function () { return F('kinds', NEW.tree); },
  iso:   function () { return one(cv('step', 'iso', { pad: 16 })); },
  axes:  function () { return F('isoAxes', NEW.axes); },
  isoAngle: function () { return F('isoAngle', '', 1); },
  dimAxes:  function () { return F('dimAxes', '', 1); },
  cavCab:   function () { return F('cavCab', '', 1); },
  rays:     function () { return F('rays'); },
  dim:   function () {
    return two(cv('L', 'iso', { pad: 14 }), '등각 — 세 축이 모두 같은 비율',
               cv('L', 'dim', { pad: 14 }), '부등각 — 한 축을 줄여 그린다');
  },
  cav:   function () { return one(cv('house', 'cav', { pad: 16 })); },
  obl:   function () { return F('oblAngle', NEW.obl); },
  cavcab: function () {
    return two(cv('L', 'cav', { pad: 14 }), '카발리에 — 깊이 1배',
               cv('L', 'cab', { pad: 14 }), '캐비닛 — 깊이 1/2배');
  },
  p1:    function () { return one(cv('house', 'p1', { pad: 20, showVP: true })); },
  p2:    function () { return one(cv('house', 'p2', { pad: 20, showVP: true })); },
  p3:    function () { return one(cv('house', 'p3', { pad: 20, showVP: true })); },
  terms: function () { return F('perspTerms', NEW.terms); },
  steps: function () { return F('perspSteps', NEW.steps); },
  vpCmp: function () {
    return two(cv('T', 'iso', { pad: 14, showVP: true }), '평행투상 — 소점 0개',
               cv('T', 'p2', { pad: 20, showVP: true }), '투시투상 — 소점이 보인다');
  },
  sum:   function () {
    return two(cv('step', 'iso', { pad: 14 }), '축측 (등각)',
               cv('step', 'cab', { pad: 14 }), '사투상 (캐비닛)');
  }
};

/* ══════════ 슬라이드 원고 ══════════ */
var LESSON = [

/* ───────── 1. 특수 투상도란 ───────── */
{ u:'1. 특수 투상도란', t:'평면 도형이냐, 입체도냐', fig:'orthoVsIso', cap:'같은 물체를 두 방법으로',
  pts:['<b>정투상도</b>는 평면에 <b>평면 도형</b>으로 투상하는 방법이다.',
       '{{특수 투상도}}는 평면에 <b>입체도</b>로 투상하는 방법이다.',
       '그래서 특수 투상도는 물체의 모양을 <b>그림 한 장</b>으로 보여 준다.',
       '투상을 잘 이해하려면 <b>정투상도와 입체도의 관계</b>를 알아야 한다.'],
  ask:'설명서나 카탈로그 그림은 왜 3면도가 아니라 입체 그림일까?',
  ansq:'물체의 모양을 하나의 <b>입체도</b>로 나타내는 투상법을 무엇이라 하는가?',
  anso:['정투상도','특수 투상도','전개도','단면도'], ansa:1,
  anse:'<b>특수 투상도</b>다. 정투상도는 평면 도형으로, 특수 투상도는 입체도로 투상한다.' },

{ u:'1. 특수 투상도란', t:'특수 투상도의 갈래', fig:'tree', cap:'교과서 117쪽 그림 Ⅲ-35',
  pts:['특수 투상도에는 {{축측 투상도}} · <b>사투상도</b> · <b>투시 투상도</b>가 있다.',
       '축측 투상도는 다시 <b>등각 투상도</b>와 <b>부등각 투상도</b>로 나뉜다.',
       '투시 투상도는 <b>평행 · 유각 · 경사</b> 투시도로 나뉜다.',
       '앞의 둘은 평행투상이라 <b>소점이 없고</b>, 투시 투상도만 소점이 있다.'],
  ask:'이름이 다르면 그림의 무엇이 달라지는 걸까?',
  ansq:'축측 투상도에 속하는 것은?',
  anso:['카발리에도','등각 투상도','유각 투시도','전개도'], ansa:1,
  anse:'축측 투상도 = <b>등각 투상도 + 부등각 투상도</b>. 카발리에는 사투상도, 유각은 투시 투상도다.' },

{ u:'1. 특수 투상도란', t:'그릴 때의 약속', fig:'iso', cap:'숨은선 없이 깔끔하게',
  pts:['특수 투상도를 그릴 때 <b>숨은선은 그리지 않는다</b>.',
       '숨은선을 넣으면 복잡하고 지저분해져 <b>입체감이 오히려 죽는다</b>.',
       '치수를 정확히 읽는 일은 {{정투상도}}가 맡고, 입체도는 <b>모양을 보여 주는</b> 몫이다.'],
  ask:'부품을 실제로 만들 때는 어느 쪽 도면을 보고 만들까?',
  ansq:'특수 투상도를 그릴 때 숨은선은?',
  anso:['반드시 그린다','그리지 않는 것이 좋다','가는 실선으로 그린다','색을 바꿔 그린다'], ansa:1,
  anse:'복잡해지므로 <b>그리지 않는 것이 좋다</b>. 보이지 않는 속은 정투상도에서 다룬다.' },

/* ───────── 2. 축측 투상도 ───────── */
{ u:'2. 축측 투상도', t:'축측 투상도란', fig:'dim', cap:'세 축의 경사가 같으냐 다르냐',
  pts:['각 모서리가 <b>직각으로 만나는</b> 물체의 모서리를 <b>세 축</b>으로 삼는다.',
       '정면 · 평면 · 측면 <b>3면</b>을 하나의 투상면에 입체적으로 나타낸다.',
       '대상물의 좌표면이 투상면에 대해 <b>경사</b>를 가진다.',
       '경사각을 정하는 방법에 따라 {{등각}} 투상도와 <b>부등각</b> 투상도로 나뉜다.'],
  ask:'세 축의 경사가 모두 같을 때와 다를 때, 그림은 어떻게 달라 보일까?',
  ansq:'축측 투상도에서 세 축으로 삼는 것은?',
  anso:['물체의 중심선','직각으로 만나는 세 모서리','투상면의 테두리','시선의 방향'], ansa:1,
  anse:'직각으로 만나는 <b>세 모서리</b>를 축으로 삼아 3면을 한 그림에 나타낸다.' },

{ u:'2. 축측 투상도', t:'등각 투상도', fig:'isoAngle', cap:'세 면이 한꺼번에 보인다',
  pts:['물체 밑면의 경사가 지면과 {{30}}°가 되도록 잡는다.',
       '그러면 세 모서리가 <b>120°</b>의 등각을 이루며 3면이 동시에 보인다.',
       '세 축의 길이 비율은 <b>1 : 1 : 1</b>로 한다.',
       '길이를 줄이지 않으므로 <b>가장 그리기 쉬운</b> 입체도다.'],
  ask:'세 축을 모두 같은 비율로 그리면 재는 사람에게 무엇이 편할까?',
  ansq:'등각 투상도에서 밑면이 지면과 이루는 각은?',
  anso:['15°','30°','45°','60°'], ansa:1,
  anse:'밑면 경사는 <b>30°</b>, 그 결과 세 축이 120°가 된다. 길이비는 1 : 1 : 1.' },

{ u:'2. 축측 투상도', t:'여러 가지 등각축', fig:'axes', cap:'교과서 118쪽 그림 Ⅲ-37',
  pts:['등각축을 달리하면 <b>아래보기 · 위보기</b> 등 원하는 면을 보이게 그릴 수 있다.',
       '강조하고 싶은 면이 있으면 그쪽이 넓게 보이도록 축을 잡는다.',
       '길이가 긴 물체는 한 모서리 경사가 30°가 아니어도 좋지만,',
       '세 모서리는 <b>언제나 {{120}}° 등각</b>을 이루어야 한다.'],
  ask:'제품의 윗면 구멍을 보여 주고 싶다면 어느 등각축을 고르겠는가?',
  ansq:'등각축을 바꾸어 그릴 때 반드시 지켜야 하는 것은?',
  anso:['밑면 경사 30°','세 모서리 120° 등각','정면의 실제 모양','소점 1개'], ansa:1,
  anse:'축을 바꿔도 <b>세 모서리 120°</b>는 지켜야 등각 투상도다.' },

{ u:'2. 축측 투상도', t:'부등각 투상도', fig:'dimAxes', cap:'한 축만 줄여 그린다',
  pts:['좌우 수직면은 투상면에 대해 등각이지만 평면만 다른 경사각을 갖는 것이 {{2등각}} 투상도다.',
       '물체의 3면이 <b>각각 다른</b> 경사를 갖는 것이 부등각 투상도다.',
       '수직으로 만나는 세 축 가운데 <b>2개는 같은 척도</b>로 그린다.',
       '나머지 하나는 <b>3/4 또는 1/2</b> 등의 척도로 줄여 그린다.'],
  ask:'한 축만 줄여 그리면 그림이 어떻게 달라 보일까?',
  ansq:'부등각 투상도에서 축선의 척도를 바르게 말한 것은?',
  anso:['세 축 모두 1 : 1 : 1','두 축은 같게, 하나는 3/4 또는 1/2','세 축 모두 1/2','정면만 실제 크기'], ansa:1,
  anse:'두 축은 같은 척도, 나머지 하나만 <b>3/4 또는 1/2</b>로 줄인다. 1 : 1 : 1 은 등각 투상도다.' },

{ u:'2. 축측 투상도', t:'부등각 투상도를 잘 쓰지 않는 까닭', fig:'dim', cap:'구멍이 타원이 된다',
  pts:['부등각 투상도에서는 <b>구멍이 타원</b>으로 그려진다.',
       '축마다 척도가 달라 <b>작도가 까다롭다</b>.',
       '그래서 실제 수업·현장에서는 {{등각 투상도}}를 훨씬 많이 쓴다.',
       '교과서 예시는 축각 <b>5°와 45°</b>에 길이비 1 : 1 : 1/2 이다.'],
  ask:'그리기 쉬운 쪽과 실제 모습에 가까운 쪽 중 도면은 어느 쪽을 고를까?',
  ansq:'부등각 투상도를 잘 쓰지 않는 까닭으로 알맞은 것은?',
  anso:['입체감이 없어서','구멍이 타원이 되는 등 그리기 어려워서','치수를 못 적어서','KS 에 없어서'], ansa:1,
  anse:'구멍을 타원으로 그려야 하는 등 <b>작도가 어렵기</b> 때문이다.' },

/* ───────── 3. 사투상도 ───────── */
{ u:'3. 사투상도', t:'사투상도란', fig:'cav', cap:'정면은 정투상도의 정면도 그대로',
  pts:['<b>정면도는 실제 모습과 같게</b> 그리고, 평면도와 측면도만 수평선과 경사지게 그린다.',
       '정면은 정투상도의 정면도와 {{같은 크기}}로 그린다.',
       '윗면과 옆면은 수평선과 <b>30° · 45° · 60°</b> 로 기울여 그린다.',
       '정면 모양이 살아 있어 <b>앞면이 중요한 물체</b>를 그리기 좋다.'],
  ask:'앞면에 눈금판이 있는 계기를 그린다면 어느 투상법이 편할까?',
  ansq:'사투상도에서 실제 모양·크기가 그대로 남는 곳은?',
  anso:['윗면','옆면','정면','밑면'], ansa:2,
  anse:'<b>정면</b>이다. 윗면·옆면만 수평선과 경사지게 그린다.' },

{ u:'3. 사투상도', t:'경사각과 경사면의 길이', fig:'obl', cap:'교과서 119쪽 그림 Ⅲ-40',
  pts:['경사각은 <b>30° · 45° · 60°</b> 중에서 고른다.',
       '경사면의 길이는 정면 길이의 <b>1 · 3/4 · 1/2</b> 비율로 그린다.',
       '길이를 줄이는 것은 <b>입체감</b>을 주기 위해서다.',
       '경사축의 각도를 달리하면 {{보여 주고 싶은 부분}}을 강조할 수 있다.'],
  ask:'깊이를 실제 길이 그대로 그리면 그림이 어떻게 보일까?',
  ansq:'사투상도의 경사각으로 교과서가 드는 것이 <b>아닌</b> 것은?',
  anso:['30°','45°','60°','75°'], ansa:3,
  anse:'30° · 45° · 60° 세 가지다. 75°는 쓰지 않는다.' },

{ u:'3. 사투상도', t:'카발리에도와 캐비닛도', fig:'cavcab', cap:'깊이를 얼마나 줄이나',
  pts:['깊이를 <b>1배</b> 그대로 그린 것은 다소 <b>길어 보인다</b>.',
       '경사각 <b>45°</b>에 깊이를 <b>1/2</b>로 줄인 것을 {{캐비닛도}}라고 한다.',
       '정육면체를 사투상도로 그렸을 때 <b>시각적으로 가장 잘 나타나는</b> 조건이 그것이다.'],
  ask:'같은 상자인데 왜 한쪽이 더 길쭉해 보일까?',
  ansq:'캐비닛도의 조건은?',
  anso:['30° · 깊이 1배','45° · 깊이 1/2','60° · 깊이 3/4','45° · 깊이 1배'], ansa:1,
  anse:'경사각 <b>45°</b>, 깊이 <b>1/2</b>. 정육면체가 가장 자연스럽게 보이는 조건이다.' },

{ u:'3. 사투상도', t:'축성 제도와 가구 제도', fig:'cavCab', cap:'쓰임에 따라 비율을 고른다',
  pts:['<b>축성 제도</b>에 쓰는 사투상도는 세 축 길이를 {{1 : 1 : 1}} 로 하고 평면에 <b>45°</b> 경사를 준다.',
       '<b>가구 제도</b>인 경우에는 세 축 길이를 <b>1 : 1 : 1/2</b> 로 그린다.',
       '같은 물체라도 <b>경사각과 경사면 길이</b>에 따라 시각적 효과가 달라진다.'],
  ask:'가구를 1 : 1 : 1 로 그리면 어떤 느낌이 들까?',
  ansq:'가구 제도에서 쓰는 사투상도의 세 축 길이 비율은?',
  anso:['1 : 1 : 1','1 : 1 : 1/2','1 : 1/2 : 1/2','1 : 3/4 : 3/4'], ansa:1,
  anse:'가구 제도는 <b>1 : 1 : 1/2</b>, 축성 제도는 1 : 1 : 1 이다.' },

/* ───────── 4. 투시 투상도 ───────── */
{ u:'4. 투시 투상도', t:'투시 투상도란', fig:'rays', cap:'멀수록 작아진다',
  pts:['화면을 물체의 앞이나 뒤에 놓고, 시점에서 본 시선이 <b>화면과 만나는 점</b>을 잇는다.',
       '방사선으로 이어 {{원근감}}을 느낄 수 있게 그린 것이다.',
       '<b>건축 · 토목 · 교량</b>을 그릴 때 많이 쓴다.',
       '표현 방법에 따라 <b>평행 · 유각 · 경사</b> 투시도로 나뉜다.'],
  ask:'건축 조감도가 사진처럼 보이는 까닭은 무엇일까?',
  ansq:'투시 투상도를 많이 쓰는 분야는?',
  anso:['정밀 부품 가공','건축·토목·교량','전기 회로도','배관 계통도'], ansa:1,
  anse:'원근감이 필요한 <b>건축 · 토목 · 교량</b>에 많이 쓴다.' },

{ u:'4. 투시 투상도', t:'투시 투상도의 용어', fig:'terms', cap:'교과서 120쪽 그림 Ⅲ-43',
  pts:['<b>기면(GP)</b> = 바라보는 사람이 서 있는 지평면 · <b>화면(PP)</b> = 기면에 수직으로 세운 화면.',
       '<b>기선(GL)</b> = 기면과 화면이 만나는 선 · <b>수평선(HL)</b> = 눈높이와 같은 화면상의 수평선.',
       '<b>시점(EP)</b> = 물체를 바라보는 눈의 위치.',
       '{{소점}}(VP) = 물체의 각 점이 수평선 위에 모이는 점.'],
  ask:'수평선의 높이를 올리면 그림 속 물체는 어떻게 보일까?',
  ansq:'물체의 각 점이 수평선 위에 모이는 점을 무엇이라 하는가?',
  anso:['시점(EP)','소점(VP)','기선(GL)','시심(VC)'], ansa:1,
  anse:'<b>소점(VP)</b>이다. 눈의 위치는 시점(EP), 기면과 화면이 만나는 선이 기선(GL)이다.' },

{ u:'4. 투시 투상도', t:'1점 투시 투상도', fig:'p1', cap:'소점이 하나 — 빨간 점',
  pts:['<b>평행 투시도</b>라고도 한다.',
       '화면에 육면체의 <b>한 면이 평행</b>하게 놓인 경우다.',
       '인접한 두 면이 각각 <b>화면</b>과 <b>기면</b>에 평행하다.',
       '소점이 {{1}}개라 실내 · 복도 그림에 잘 어울린다.'],
  ask:'복도 사진을 떠올려 보자. 선들은 어디로 모여 보였는가?',
  ansq:'1점 투시 투상도의 다른 이름은?',
  anso:['평행 투시도','유각 투시도','경사 투시도','등각 투시도'], ansa:0,
  anse:'<b>평행 투시도</b>. 화면에 한 면이 평행하게 놓인다.' },

{ u:'4. 투시 투상도', t:'2점 투시 투상도', fig:'p2', cap:'소점이 둘',
  pts:['<b>유각 투시도</b>라고도 한다.',
       '화면에 대하여 육면체의 <b>수직면이 어떤 각도</b>를 가진 투시도다.',
       '인접한 두 면 중 <b>윗면은 기면에 평행</b>하고 측면은 화면에 경사진다.',
       '수직선은 그대로 평행해서 <b>건물 외관</b>을 그리기 좋다.'],
  ask:'건물 모서리를 비스듬히 서서 볼 때 선들은 몇 군데로 모이는가?',
  ansq:'2점 투시 투상도에서 <b>평행</b>하게 남는 선은?',
  anso:['가로 방향 모서리','세로(수직) 모서리','깊이 방향 모서리','모두 모인다'], ansa:1,
  anse:'수직선은 <b>평행</b>하게 남고 가로 두 방향만 소점으로 모인다.' },

{ u:'4. 투시 투상도', t:'3점 투시 투상도', fig:'p3', cap:'소점이 셋',
  pts:['<b>경사 투시도</b>라고도 한다.',
       '화면과 기면에 대하여 육면체의 <b>각 면이 경사</b>를 가진 투시도다.',
       '올려보거나 내려볼 때라 {{수직}} 방향까지 한 점으로 모인다.',
       '고층 건물을 올려다본 그림이 대표적이다.'],
  ask:'높은 건물을 바로 아래에서 올려다보면 벽의 세로선은 어떻게 보이는가?',
  ansq:'소점이 <b>3개</b>인 투시 투상도는?',
  anso:['평행 투시도','유각 투시도','경사 투시도','등각 투상도'], ansa:2,
  anse:'<b>경사 투시도</b>(3점 투시)다. 수직 방향까지 모여 소점이 셋이 된다.' },

{ u:'4. 투시 투상도', t:'소점으로 갈라 보기', fig:'vpCmp', cap:'평행투상에는 소점이 없다',
  pts:['등각 · 부등각 · 사투상은 모두 <b>평행투상</b>이라 소점이 {{0}}개다.',
       '투시 투상도만 소점이 <b>1 · 2 · 3</b> 개 생긴다.',
       '그림만 보고 판단할 때는 <b>모서리가 한 점으로 모이는지</b>를 먼저 본다.',
       '모이지 않고 <b>나란하면</b> 평행투상이다.'],
  ask:'그림 속 평행한 두 모서리가 점점 가까워진다면 무슨 투상법일까?',
  ansq:'등각 투상도의 소점 개수는?',
  anso:['0개','1개','2개','3개'], ansa:0,
  anse:'평행투상이라 소점이 <b>없다</b>. 소점이 있으면 투시 투상도다.' },

{ u:'4. 투시 투상도', t:'투시 투상도를 그리는 순서', fig:'steps', cap:'교과서 124쪽 확인 실습',
  pts:['① <b>정투상도</b>를 그린다.',
       '② 원근감을 느낄 수 있는 <b>소점의 위치</b>를 잡는다(1소점 · 2소점 · 3소점).',
       '③ 소점에서 정면도 · 평면도 · 우측면도의 각 모서리로 <b>연장선</b>을 긋는다.',
       '④ 필요 없는 선을 지워 투시도를 완성한다.'],
  ask:'①에서 정투상도부터 그리는 까닭은 무엇일까?',
  ansq:'투시 투상도를 그릴 때 <b>가장 먼저</b> 하는 일은?',
  anso:['소점을 잡는다','정투상도를 그린다','연장선을 긋는다','필요 없는 선을 지운다'], ansa:1,
  anse:'<b>정투상도</b>를 먼저 그린다. 소점은 그다음에 잡는다.' },

/* ───────── 5. 정리 ───────── */
{ u:'5. 정리', t:'오늘 정리', fig:'sum', cap:'축측 · 사투상 · 투시',
  pts:['특수 투상도 = 평면에 <b>입체도</b>로 투상 — 축측 · 사투상 · 투시.',
       '<b>등각</b>: 밑면 30° · 세 축 120° · 1 : 1 : 1 / <b>부등각</b>: 두 축은 같게, 하나는 3/4·1/2.',
       '<b>사투상</b>: 정면은 실제 모양 · 경사 30·45·60° · 길이 1·3/4·1/2 · <b>캐비닛도 = 45° + 1/2</b>.',
       '<b>투시</b>: 1점 평행 · 2점 유각 · 3점 경사 · 소점(VP)이 있다.',
       '평행투상은 소점 <b>0개</b> — 이것이 갈라 보는 첫 기준이다.'],
  ask:'이제 직접 골라 볼까? (나가기 → 도전 ① 또는 도전 ②)' }
];

window.LESSON  = LESSON;
window.LESSFIG = FIGS;
})();
