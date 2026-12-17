
(function(){
  var data=JSON.parse(document.getElementById('lib-data').textContent);
  var KEY='hongdi-lib-filter';
  var state={q:'',status:'all',len:'all',cp:'all',tag:'all',sort:'no'};
  try{var saved=JSON.parse(localStorage.getItem(KEY)||'{}');
    for(var k in state){if(saved[k]!==undefined) state[k]=saved[k];}}catch(e){}
  var $=function(s){return document.querySelector(s)};
  var list=$('#lib-list'), count=$('#lib-count'), search=$('#lib-search');
  var pills=Array.prototype.slice.call(document.querySelectorAll('.lib-pill'));
  var selCp=$('#lib-cp'), selTag=$('#lib-tag'), selSort=$('#lib-sort');
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
  function fmt(n){return n<1000?(n+' 字'):(n<10000?((n/1000).toFixed(1)+' 千字'):((n/10000).toFixed(1)+' 万字'))}
  function norm(s){return (s||'').toLowerCase().replace(/\s+/g,'')}
  function matches(s){
    if(state.status==='done'&&!s.done) return false;
    if(state.status==='wip'&&s.done) return false;
    if(state.len==='short'&&s.chars>=5000) return false;
    if(state.len==='mid'&&(s.chars<5000||s.chars>=30000)) return false;
    if(state.len==='long'&&s.chars<30000) return false;
    if(state.cp!=='all'&&s.cp!==state.cp) return false;
    if(state.tag!=='all'&&s.tags.indexOf(state.tag)<0) return false;
    var q=norm(state.q);
    if(q){var hay=norm([s.title,s.author,s.cp,s.tags.join(' '),s.no].join(' '));
      if(hay.indexOf(q)<0) return false;}
    return true;
  }
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
  function row(s){
    var r=el('div','lib-row');
    r.appendChild(el('span','lib-no',s.no));
    var name=el('div','lib-name');
    var a=el('a',null,s.title);a.href=s.url;name.appendChild(a);
    var by=el('div','lib-byline');
    by.appendChild(el('span',null,'by '+(s.author||'未标注')));
    if(s.tags.length) by.appendChild(el('span','lib-tag',s.tags.slice(0,3).join(' · ')));
    if(s.warn) by.appendChild(el('span','lib-warn','内容提示'));
    name.appendChild(by);r.appendChild(name);
    var st=el('span','lib-status');
    var d=el('span','lib-dot '+(s.done?'done':'wip'));st.appendChild(d);
    st.appendChild(document.createTextNode(s.done?'已完结':'未标完结'));r.appendChild(st);
    r.appendChild(el('span','lib-cp',s.cp));
    r.appendChild(el('span','lib-size',fmt(s.chars)));
    r.addEventListener('click',function(e){if(e.target.tagName!=='A') window.location.href=s.url});
    return r;
  }
  function render(){
    var arr=data.filter(matches);
    if(state.sort==='title') arr.sort(function(a,b){return a.title.localeCompare(b.title,'zh-Hans-CN')});
    else if(state.sort==='big') arr.sort(function(a,b){return b.chars-a.chars});
    else if(state.sort==='small') arr.sort(function(a,b){return a.chars-b.chars});
    else arr.sort(function(a,b){return a.num-b.num});
    list.innerHTML='';
    if(!arr.length){list.appendChild(el('div','lib-empty','没有匹配的篇目，换个关键词或点「重置」试试'));}
    else{
      var group=state.sort==='no'&&state.cp==='all'&&!state.q;
      var last=null;
      arr.forEach(function(s){
        if(group&&s.cp!==last){
          last=s.cp;
          var g=el('div','lib-group'),h=el('h2',null,s.cp);g.appendChild(h);
          g.appendChild(el('span','bar'));
          g.appendChild(el('span','num',arr.filter(function(x){return x.cp===last}).length+' 篇'));
          list.appendChild(g);
        }
        list.appendChild(row(s));
      });
    }
    count.textContent=arr.length+' / '+data.length+' 篇';
    pills.forEach(function(p){
      var on=p.dataset.k==='status'?(p.dataset.v===state.status):(p.dataset.v===state.len);
      p.classList.toggle('is-active',on);
    });
    selCp.value=state.cp;selTag.value=state.tag;selSort.value=state.sort;
    search.value=state.q;save();
  }
  search.addEventListener('input',function(){state.q=search.value;render()});
  document.addEventListener('keydown',function(e){
    if(e.key==='/'&&document.activeElement!==search){e.preventDefault();search.focus();search.select()}
    if(e.key==='Escape'&&document.activeElement===search){state.q='';render();search.blur()}
  });
  pills.forEach(function(p){p.addEventListener('click',function(){
    if(p.dataset.k==='status') state.status=p.dataset.v;
    else state.len=p.dataset.v;
    render();
  })});
  selCp.addEventListener('change',function(){state.cp=selCp.value;render()});
  selTag.addEventListener('change',function(){state.tag=selTag.value;render()});
  selSort.addEventListener('change',function(){state.sort=selSort.value;render()});
  $('#lib-reset').addEventListener('click',function(){
    state={q:'',status:'all',len:'all',cp:'all',tag:'all',sort:'no'};render();
  });
  var ft=$('#lib-filter-toggle'), bar=$('.lib-bar');
  ft.addEventListener('click',function(){
    var on=bar.classList.toggle('show-filters');
    ft.textContent=on?'收起':'筛选';ft.setAttribute('aria-expanded',on?'true':'false');
  });
  var nb=$('#lib-night');
  var night=localStorage.getItem('hongdi-night')==='1';
  document.documentElement.classList.toggle('night',night);
  nb.textContent=night?'☀':'☾';
  nb.addEventListener('click',function(){
    var on=!document.documentElement.classList.contains('night');
    document.documentElement.classList.toggle('night',on);
    localStorage.setItem('hongdi-night',on?'1':'0');nb.textContent=on?'☀':'☾';
  });
  render();
})();
