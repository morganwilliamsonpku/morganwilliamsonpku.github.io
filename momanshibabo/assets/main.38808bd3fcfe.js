
(function(){
  "use strict";

  /* ---------- 移动端导航折叠 ---------- */
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', function(){
    var open = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? '收起导航菜单' : '展开导航菜单');
  });
  mainNav.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 900){
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded','false');
    }
  });

  /* ---------- 搜索与分类筛选 ---------- */
  var searchInput = document.getElementById('topicSearch');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#topicGrid .card'));
  var resultNote = document.getElementById('resultNote');
  var emptyNote = document.getElementById('emptyNote');
  var activeFilter = 'all';

  function applyFilter(){
    var kw = searchInput.value.trim().toLowerCase();
    var shown = 0;
    cards.forEach(function(card){
      var cat = card.getAttribute('data-cat');
      var title = (card.getAttribute('data-title') + ' ' + card.textContent).toLowerCase();
      var matchCat = (activeFilter === 'all' || cat === activeFilter);
      var matchKw = (!kw || title.indexOf(kw) !== -1);
      var visible = matchCat && matchKw;
      card.style.display = visible ? '' : 'none';
      if(visible){ shown++; }
    });
    resultNote.textContent = '共显示 ' + shown + ' 条要点。';
    if(shown === 0){ emptyNote.classList.add('show'); } else { emptyNote.classList.remove('show'); }
  }

  searchInput.addEventListener('input', applyFilter);
  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){ c.setAttribute('aria-pressed','false'); });
      chip.setAttribute('aria-pressed','true');
      activeFilter = chip.getAttribute('data-filter');
      applyFilter();
    });
  });
  applyFilter();

  /* ---------- 点赞 ---------- */
  document.querySelectorAll('.like-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var pressed = btn.getAttribute('aria-pressed') === 'true';
      var countEl = btn.querySelector('.like-count');
      var iconEl = btn.querySelector('.like-icon');
      var num = parseInt(countEl.textContent, 10);
      if(pressed){
        btn.setAttribute('aria-pressed','false');
        countEl.textContent = num - 1;
        iconEl.textContent = '♡';
      }else{
        btn.setAttribute('aria-pressed','true');
        countEl.textContent = num + 1;
        iconEl.textContent = '♥';
      }
    });
  });

  /* ---------- 收藏状态切换 ---------- */
  document.querySelectorAll('.fav-btn').forEach(function(btn){
    btn.addEventListener('click', function(){
      var pressed = btn.getAttribute('aria-pressed') === 'true';
      if(pressed){
        btn.setAttribute('aria-pressed','false');
        btn.textContent = '☆ 收藏';
        showToast('已取消收藏');
      }else{
        btn.setAttribute('aria-pressed','true');
        btn.textContent = '★ 已收藏';
        showToast('已加入收藏');
      }
    });
  });

  /* ---------- 常见问答展开折叠 ---------- */
  document.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click', function(){
      var expanded = q.getAttribute('aria-expanded') === 'true';
      var answer = q.nextElementSibling;
      if(expanded){
        q.setAttribute('aria-expanded','false');
        answer.classList.remove('open');
      }else{
        q.setAttribute('aria-expanded','true');
        answer.classList.add('open');
      }
    });
  });

  /* ---------- Toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    if(toastTimer){ clearTimeout(toastTimer); }
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2200);
  }

  /* ---------- 复制链接 ---------- */
  var copyBtn = document.getElementById('copyLinkBtn');
  copyBtn.addEventListener('click', function(){
    var url = window.location.href;
    function done(){ showToast('链接已复制'); }
    function fail(){
      if(navigator.clipboard && window.isSecureContext){
        navigator.clipboard.writeText(url).then(done, fallback);
      }else{
        fallback();
      }
    }
    function fallback(){
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly','');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      try{
        document.execCommand('copy');
        done();
      }catch(err){
        showToast('请手动复制地址栏链接');
      }
      document.body.removeChild(ta);
    }
    fail();
  });

  /* ---------- 分享提示弹窗 ---------- */
  var shareBtn = document.getElementById('shareBtn');
  var modalMask = document.getElementById('modalMask');
  var modalClose = document.getElementById('modalClose');
  function openModal(){
    modalMask.classList.add('show');
    modalClose.focus();
  }
  function closeModal(){
    modalMask.classList.remove('show');
    shareBtn.focus();
  }
  shareBtn.addEventListener('click', openModal);
  modalClose.addEventListener('click', closeModal);
  modalMask.addEventListener('click', function(e){
    if(e.target === modalMask){ closeModal(); }
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && modalMask.classList.contains('show')){ closeModal(); }
  });

  /* ---------- 回到顶部 ---------- */
  var toTop = document.getElementById('toTop');
  function onScroll(){
    if(window.pageYOffset > 320){
      toTop.classList.add('show');
    }else{
      toTop.classList.remove('show');
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();
  toTop.addEventListener('click', function(){
    window.scrollTo({top:0, behavior:'smooth'});
  });
})();
