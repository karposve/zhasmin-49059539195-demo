/* мобильная панель появляется, когда кнопки первого экрана ушли из вида, и прячется у контактов */
(function () {
  var dock = document.querySelector('.dock'), hero = document.querySelector('.hero .actions'), end = document.querySelector('#kontakty');
  if (!dock || !hero || !('IntersectionObserver' in window)) { if (dock) dock.classList.add('on'); return; }
  var heroOut = false, endIn = false;
  function set() { dock.classList.toggle('on', heroOut && !endIn); }
  new IntersectionObserver(function (e) { heroOut = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; set(); }).observe(hero);
  new IntersectionObserver(function (e) { endIn = e[0].isIntersecting; set(); }).observe(end);
})();
