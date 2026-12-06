function setMode(m){
  document.body.classList.remove('mode-en','mode-zh','mode-both');
  document.body.classList.add('mode-'+m);
  document.querySelectorAll('.toggle-bar button').forEach(function(b){b.classList.remove('active');});
  var btn=document.getElementById('btn-'+m);
  if(btn) btn.classList.add('active');
}
(function(){
  var qs=document.querySelectorAll('.q[data-ans]');
  if(!qs.length) return;
  var score=document.getElementById('score');
  function refresh(){
    var n=0, ok=0;
    qs.forEach(function(q){
      if(q.dataset.done){ n++; if(q.dataset.ok==='1') ok++; }
    });
    if(score){
      score.textContent='已作答 '+n+' / '+qs.length+' · 答對 '+ok;
    }
  }
  qs.forEach(function(q){
    var ans=parseInt(q.dataset.ans,10);
    var opts=q.querySelectorAll('.opt');
    opts.forEach(function(o,i){
      o.addEventListener('click',function(){
        if(q.dataset.done) return;
        q.dataset.done='1';
        q.dataset.ok=(i===ans)?'1':'0';
        opts.forEach(function(op,j){
          if(j===ans) op.classList.add('right');
          else if(j===i) op.classList.add('wrong');
        });
        var exp=q.querySelector('.exp');
        if(exp) exp.classList.add('show');
        refresh();
      });
    });
  });
  refresh();
})();
(function(){
  var qs=document.querySelectorAll('.q[data-multi]');
  if(!qs.length) return;
  var score=document.getElementById('score');
  function parseAns(q){
    var raw=(q.getAttribute('data-multi')||'').trim();
    if(!raw) return [];
    return raw.split(',').map(function(s){return parseInt(s,10);}).filter(function(n){return !isNaN(n);}).sort(function(a,b){return a-b;});
  }
  function selected(q){
    var out=[];
    q.querySelectorAll('.opt').forEach(function(o,i){
      var box=o.querySelector('input');
      if(box && box.checked) out.push(i);
    });
    return out;
  }
  function same(a,b){
    if(a.length!==b.length) return false;
    for(var i=0;i<a.length;i++) if(a[i]!==b[i]) return false;
    return true;
  }
  function refresh(){
    var n=0, ok=0;
    qs.forEach(function(q){
      if(q.dataset.done){ n++; if(q.dataset.ok==='1') ok++; }
    });
    if(score) score.textContent='Part A 已作答 '+n+' / '+qs.length+' · 全對 '+ok+' · 假設全對才給分';
  }
  function grade(q){
    if(q.dataset.done) return;
    var ans=parseAns(q);
    var got=selected(q);
    q.dataset.done='1';
    q.dataset.ok=same(got, ans)?'1':'0';
    q.querySelectorAll('.opt').forEach(function(o,i){
      var box=o.querySelector('input');
      if(box) box.disabled=true;
      var correct=ans.indexOf(i)>=0;
      var picked=got.indexOf(i)>=0;
      if(correct) o.classList.add('right');
      else if(picked) o.classList.add('wrong');
    });
    var exp=q.querySelector('.exp');
    if(exp) exp.classList.add('show');
    var btn=q.querySelector('.check');
    if(btn) btn.disabled=true;
    refresh();
  }
  qs.forEach(function(q){
    q.querySelectorAll('.opt input').forEach(function(box){
      box.addEventListener('change', function(){
        if(q.dataset.done){ box.checked=!box.checked; return; }
        var lab=box.closest('.opt');
        if(lab) lab.classList.toggle('picked', box.checked);
      });
    });
    var btn=q.querySelector('.check');
    if(btn) btn.addEventListener('click', function(){ grade(q); });
  });
  var all=document.getElementById('check-all');
  if(all) all.addEventListener('click', function(){ qs.forEach(grade); });
  refresh();
})();
