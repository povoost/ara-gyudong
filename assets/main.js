/* 아라규동앤우동 공식 웹사이트 — 인터랙션 */
(function () {
  'use strict';

  /* 1. 흐르는 띠 문구 멈춤 토글 ------------------------------------------ */
  var marquee = document.querySelector('[data-marquee]');
  var toggle = document.querySelector('[data-marquee-toggle]');
  if (marquee && toggle) {
    toggle.addEventListener('click', function () {
      var paused = marquee.classList.toggle('is-paused');
      toggle.setAttribute('aria-pressed', paused ? 'true' : 'false');
      toggle.setAttribute('aria-label', paused ? '띠 문구 다시 움직이기' : '띠 문구 움직임 멈추기');
    });
  }

  /* 2. 손님 리뷰 가로 캐러셀 ---------------------------------------------- */
  var carousel = document.querySelector('[data-carousel]');
  if (carousel) {
    var track = carousel.querySelector('[data-carousel-track]');
    var prev = carousel.querySelector('[data-carousel-prev]');
    var next = carousel.querySelector('[data-carousel-next]');

    var stepWidth = function () {
      var card = track.querySelector('.review-card');
      if (!card) return 320;
      var styles = window.getComputedStyle(track);
      var gap = parseFloat(styles.columnGap || styles.gap || '18') || 18;
      return card.getBoundingClientRect().width + gap;
    };

    var updateButtons = function () {
      if (!prev || !next) return;
      var maxScroll = track.scrollWidth - track.clientWidth - 2;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= maxScroll;
    };

    if (prev) prev.addEventListener('click', function () { track.scrollBy({ left: -stepWidth(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { track.scrollBy({ left: stepWidth(), behavior: 'smooth' }); });

    var raf = null;
    track.addEventListener('scroll', function () {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateButtons);
    }, { passive: true });
    window.addEventListener('resize', updateButtons);
    updateButtons();
  }

  /* 3. 스크롤 등장 애니메이션 --------------------------------------------- */
  var revealItems = [].slice.call(document.querySelectorAll('.reveal'));
  if (revealItems.length) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      revealItems.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealItems.forEach(function (el) { observer.observe(el); });
    }
  }

  /* 4. 아코디언: 하나를 열면 나머지는 닫아 정리 (선택 사항) --------------- */
  var accItems = [].slice.call(document.querySelectorAll('.howto .acc-item'));
  accItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      accItems.forEach(function (other) {
        if (other !== item && other.open) other.open = false;
      });
    });
  });
})();
