/* ══════════════════════════════════════════════════════════════
   slide-materials.js — 특수 투상도 (등각 · 사투상 · 투시) 수업 슬라이드 20장에서 자료 열기 (작도와 투상)
   _작업/모듈편성/작도투상-장별자료.mjs 가 만든다. 손으로 고치면 다음 생성 때 덮인다.

   ▸ 선생님이 띄우는 장(lesson.js)마다 공용 뷰어(links/board-pro.js)의 「이 장의 활동지」가 생긴다.
     그 활동지는 같은 장의 그림 · 요점 · 「같이 복습하자」 발문을 그대로 쓰는 학생 PC 화면이고,
     같은 화면에서 A4 로 인쇄한다. 여기서는 장 주소(materialId)와 관련 자료(materials)만 붙인다.
   ▸ 주소
       index.html?bp-slide=sp-1   → 선생님 · 1장을 바로 연다
       index.html?bp-sheet=sp-1   → 학생 · 1장의 PC 활동지를 바로 연다
   ▸ 주차 유인물은 다른 수치·부품을 쓰므로 이름 앞에 「응용」을 붙였다.
   ══════════════════════════════════════════════════════════════ */
(function (W) {
  'use strict';
  var L = W.LESSON;
  if (!L || !L.length) return;
  var ROWS = [["평면 도형이냐, 입체도냐",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["같은 개념 · 투상 ① 투상도 — 개념 18장 「평면 도형이냐, 입체도냐」","https://hongyul67-cpu.github.io/tusang-master/index.html?bp-slide=ts-18"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["특수 투상도의 갈래",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["그릴 때의 약속",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["축측 투상도란",[["응용 · 13주 모듈 설명 「등각 투상도의 세 축과 치수 옮기기」","special-net.html?w=13#slides"],
    ["응용 · 13주 유인물 「삼면도를 등각 그림으로 옮기기」(다른 사례: 블록 E-13)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w13.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["등각 투상도",[["응용 · 13주 모듈 설명 「등각 투상도의 세 축과 치수 옮기기」","special-net.html?w=13#slides"],
    ["응용 · 13주 유인물 「삼면도를 등각 그림으로 옮기기」(다른 사례: 블록 E-13)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w13.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["같은 개념 · 투상 ① 투상도 — 개념 19장 「등각 투상도」","https://hongyul67-cpu.github.io/tusang-master/index.html?bp-slide=ts-19"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["여러 가지 등각축",[["응용 · 13주 모듈 설명 「등각 투상도의 세 축과 치수 옮기기」","special-net.html?w=13#slides"],
    ["응용 · 13주 유인물 「삼면도를 등각 그림으로 옮기기」(다른 사례: 블록 E-13)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w13.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["부등각 투상도",[["응용 · 13주 모듈 설명 「등각 투상도의 세 축과 치수 옮기기」","special-net.html?w=13#slides"],
    ["응용 · 13주 유인물 「삼면도를 등각 그림으로 옮기기」(다른 사례: 블록 E-13)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w13.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["부등각 투상도에서 척도 확인하기",[["응용 · 13주 모듈 설명 「등각 투상도의 세 축과 치수 옮기기」","special-net.html?w=13#slides"],
    ["응용 · 13주 유인물 「삼면도를 등각 그림으로 옮기기」(다른 사례: 블록 E-13)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w13.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["사투상도란",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["같은 개념 · 투상 ① 투상도 — 개념 20장 「사투상도」","https://hongyul67-cpu.github.io/tusang-master/index.html?bp-slide=ts-20"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["경사각과 경사면의 길이",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["카발리에도와 캐비닛도",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["축성 제도와 가구 제도",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["투시 투상도란",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["같은 개념 · 투상 ① 투상도 — 개념 21장 「투시 투상도」","https://hongyul67-cpu.github.io/tusang-master/index.html?bp-slide=ts-21"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["투시 투상도의 용어",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["1점 투시 투상도",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["2점 투시 투상도",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["3점 투시 투상도",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["소점으로 갈라 보기",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["투시 투상도를 그리는 순서",[["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["오늘 정리",[["응용 · 13주 모듈 설명 「등각 투상도의 세 축과 치수 옮기기」","special-net.html?w=13#slides"],
    ["응용 · 14주 모듈 설명 「경사면의 실제 모양을 보여 줄 시선」","special-net.html?w=14#slides"],
    ["응용 · 13주 유인물 「삼면도를 등각 그림으로 옮기기」(다른 사례: 블록 E-13)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w13.html"],
    ["응용 · 14주 유인물 「경사면의 실제 길이와 투상 방식 고르기」(다른 사례: 그림 방식 네 가지)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w14.html"],
    ["응용 보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]]];
  L.forEach(function (s, i) {
    var row = ROWS[i];
    var title = String(s.t || '').replace(/<[^>]+>/g, '').replace(/\{\{([^}]*)\}\}/g, '$1').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
    if (!row || row[0] !== title) {           /* 원고의 장이 바뀌면 엉뚱한 자료를 붙이지 않는다 */
      if (W.console) console.warn('slide-materials: ' + (i + 1) + '장 제목 확인 필요 — ' + title);
      return;
    }
    s.materialId = 'sp-' + (i + 1);
    s.materials = row[1].map(function (m) { return { label: m[0], url: m[1] }; });
  });

  /* 과목 홈의 선생님 입구 옆에 작도와 투상 전체 장 순서를 둔다 */
  function entry() {
    var b = document.getElementById('openBoard') || document.getElementById('openBoardBtn') ||
      document.querySelector('[onclick="openBoard()"]');
    if (!b || document.getElementById('proj-order')) return b;
    var a = document.createElement('a');
    a.id = 'proj-order'; a.href = 'https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html';
    a.textContent = '작도와 투상 전체 장 순서 · 장별 PC·A4 활동지';
    a.style.cssText = 'display:inline-block;margin:6px 10px;font-weight:700;color:inherit;text-decoration:underline;text-underline-offset:3px';
    b.insertAdjacentElement('afterend', a);
    return b;
  }
  /* 공용 활동지는 장 그림의 HTML을 복사한다. canvas 로 그린 그림은 빈 칸이 되므로
     화면에 그려진 같은 그림을 이미지로 옮긴다(PC 활동지와 A4 인쇄 모두 같은 그림). */
  function copyCanvas() {
    var dlg = document.getElementById('bp-sheet'), host = document.getElementById('bp-in');
    var fig = dlg && dlg.querySelector('.sheet-source-figure');
    if (!fig || !host) return;
    var src = host.querySelectorAll('.bp-fig canvas');
    fig.querySelectorAll('canvas').forEach(function (cv, k) {
      var img = document.createElement('img');
      img.setAttribute('data-cv', k); img.alt = (cv.parentNode && cv.parentNode.textContent.trim()) || '장 그림';
      cv.replaceWith(img);
    });
    fig.querySelectorAll('img[data-cv]').forEach(function (img) {
      var cv = src[Number(img.getAttribute('data-cv'))];
      if (!cv || !cv.width) return;
      try {
        var data = cv.toDataURL('image/png');
        if (img.src !== data) img.src = data;
        img.style.cssText = 'display:block;max-width:100%;height:auto;width:' + Math.round(cv.getBoundingClientRect().width || cv.width) + 'px';
      } catch (e) { /* 다른 출처 그림은 옮기지 않는다 */ }
    });
  }
  var sheetWatch = new MutationObserver(function () {
    if (!document.getElementById('bp-sheet')) return;
    copyCanvas(); setTimeout(copyCanvas, 120); setTimeout(copyCanvas, 600);
  });
  function watchSheet() { sheetWatch.observe(document.body, {childList: true, subtree: true}); }
  if (document.body) watchSheet(); else document.addEventListener('DOMContentLoaded', watchSheet);

  /* 장 주소로 들어오면 수업 슬라이드를 바로 연다 */
  var q = new URLSearchParams(location.search), tries = 0;
  function boot() {
    var b = entry();
    if (!(q.has('bp-slide') || q.has('bp-sheet'))) return;
    if (!W.BoardPro) { if (++tries < 40) setTimeout(boot, 150); return; }
    if (b && typeof b.click === 'function') b.click();
    else if (typeof W.openBoard === 'function') W.openBoard();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
