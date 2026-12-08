
(function(){
  var body=document.body;
  var fs=parseInt(localStorage.getItem('hongdi-fs')||'19',10);
  document.documentElement.style.setProperty('--reader-fs',fs+'px');
  var night=localStorage.getItem('hongdi-night')==='1';
  if(night){ body.classList.add('night'); document.documentElement.classList.add('night'); }
  var nb=document.getElementById('btn-night');
  if(nb) nb.textContent=night?'☀':'☾';
  document.getElementById('btn-smaller').addEventListener('click',function(){
    fs=Math.max(15,fs-2);document.documentElement.style.setProperty('--reader-fs',fs+'px');localStorage.setItem('hongdi-fs',fs);
  });
  document.getElementById('btn-bigger').addEventListener('click',function(){
    fs=Math.min(28,fs+2);document.documentElement.style.setProperty('--reader-fs',fs+'px');localStorage.setItem('hongdi-fs',fs);
  });
  if(nb) nb.addEventListener('click',function(){
    body.classList.toggle('night');var on=body.classList.contains('night');
    document.documentElement.classList.toggle('night',on);
    localStorage.setItem('hongdi-night',on?'1':'0');nb.textContent=on?'☀':'☾';
  });
  var bar=document.querySelector('.progress');
  function update(){
    var h=document.documentElement.scrollHeight-window.innerHeight;
    var p=h>0?Math.min(100,Math.max(0,window.scrollY/h*100)):100;
    bar.style.width=p+'%';
  }
  window.addEventListener('scroll',update,{passive:true});
  window.addEventListener('resize',update);
  update();

  // 阅读底图：8 张钢琴纸任选，设置自动保存
  var bgBtn=document.getElementById('btn-bg');
  var bgPanel=document.getElementById('bg-panel');
  var bgButtons=bgPanel?Array.prototype.slice.call(bgPanel.querySelectorAll('button[data-bg]')):[];
  function setBg(n){
    n=String(n||'0');
    if(n!=='0'){
      body.classList.add('has-bg');
      var src='../assets/img/backgrounds/bg_'+String(n).padStart(2,'0')+'.jpg';
      body.style.setProperty('--reader-bg','url("'+src+'")');
      // 读取底图真实比例：让图片高度=文章高度、宽度按比例，绝不拉伸
      var probe=new Image();
      probe.onload=function(){
        if(probe.naturalWidth&&probe.naturalHeight)
          body.style.setProperty('--bg-ratio',(probe.naturalHeight/probe.naturalWidth).toFixed(4));
      };
      probe.src=src;
    }else{
      body.classList.remove('has-bg');
      body.style.setProperty('--reader-bg','none');
    }
    bgButtons.forEach(function(b){ b.classList.toggle('is-active',b.getAttribute('data-bg')===n); });
    if(bgBtn) bgBtn.classList.toggle('is-active',n!=='0');
    localStorage.setItem('hongdi-bg',n);
  }
  if(bgBtn&&bgPanel){
    setBg(localStorage.getItem('hongdi-bg')||'0');
    bgBtn.addEventListener('click',function(){ bgPanel.hidden=!bgPanel.hidden; });
    bgButtons.forEach(function(b){
      b.addEventListener('click',function(){ setBg(b.getAttribute('data-bg')); bgPanel.hidden=true; });
    });
    document.addEventListener('click',function(e){
      if(!bgPanel.hidden&&!bgPanel.contains(e.target)&&e.target!==bgBtn) bgPanel.hidden=true;
    });
  }
})();
