
(function(){
  var slides = Array.prototype.slice.call(document.querySelectorAll('.deck .slide'));
  if(!slides.length) return;
  var count = document.getElementById('hp-count');
  var menu = document.getElementById('hp-menu');
  var menuBtn = document.getElementById('hp-menu-btn');
  var prev = document.getElementById('hp-prev');
  var next = document.getElementById('hp-next');

  function current(){
    for(var i=0;i<slides.length;i++){ if(slides[i].classList.contains('is-active')) return i; }
    return 0;
  }
  function go(n){
    n = Math.max(0, Math.min(slides.length-1, n));
    if(n !== current()) window.location.hash = '#/' + (n+1);
  }
  function sync(){
    var i = current();
    if(count) count.textContent = String(i+1).padStart(2,'0') + ' / ' + String(slides.length).padStart(2,'0');
    if(prev) prev.disabled = (i === 0);
    if(next) next.disabled = (i === slides.length-1);
    if(menu){
      var items = menu.querySelectorAll('button[data-go]');
      for(var j=0;j<items.length;j++){
        items[j].classList.toggle('is-active', j === i);
      }
    }
  }
  if(menu){
    var titles = slides.map(function(s,i){
      var h = s.querySelector('h1,h2');
      return String(i+1).padStart(2,'0') + ' · ' + ((h && h.textContent.trim()) || s.getAttribute('data-title') || ('第 '+(i+1)+' 页'));
    });
    var head = document.createElement('h4'); head.textContent = '跳到某一页'; menu.appendChild(head);
    titles.forEach(function(t,i){
      var b = document.createElement('button');
      b.type = 'button'; b.setAttribute('data-go', i); b.textContent = t;
      b.addEventListener('click', function(){ go(i); menu.hidden = true; });
      menu.appendChild(b);
    });
  }
  if(prev) prev.addEventListener('click', function(){ go(current()-1); });
  if(next) next.addEventListener('click', function(){ go(current()+1); });
  if(menuBtn) menuBtn.addEventListener('click', function(){ if(menu) menu.hidden = !menu.hidden; });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && menu) menu.hidden = true; });
  window.addEventListener('hashchange', function(){ setTimeout(sync, 0); });
  if(window.MutationObserver){
    var mo = new MutationObserver(sync);
    slides.forEach(function(s){ mo.observe(s, {attributes:true, attributeFilter:['class']}); });
  }
  sync();
})();
