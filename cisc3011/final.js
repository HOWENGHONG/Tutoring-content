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
