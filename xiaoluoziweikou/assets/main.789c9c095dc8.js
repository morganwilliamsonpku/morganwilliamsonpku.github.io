
(function(){
  'use strict';

  /* 移动端导航折叠 */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  burger.addEventListener('click', function(){
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function(e){
    if(e.target.tagName === 'A' && window.innerWidth < 900){
      nav.classList.remove('open');
      burger.setAttribute('aria-expanded','false');
    }
  });

  /* Toast */
  var toast = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove('show'); }, 2200);
  }

  /* 搜索 + 标签筛选 */
  var searchInput = document.getElementById('search');
  var chips = Array.prototype.slice.call(document.querySelectorAll('#chips .chip'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('#cardGrid .card'));
  var resultNote = document.getElementById('resultNote');
  var emptyBox = document.getElementById('empty');
  var activeTag = '全部';

  function applyFilter(){
    var kw = (searchInput.value || '').trim().toLowerCase();
    var shown = 0;
    cards.forEach(function(card){
      var tags = (card.getAttribute('data-tags') || '').split(/\s+/);
      var key = (card.getAttribute('data-key') || '').toLowerCase();
      var titleEl = card.querySelector('h3');
      var descEl = card.querySelector('p');
      var haystack = key + ' ' + (titleEl ? titleEl.textContent.toLowerCase() : '') + ' ' + (descEl ? descEl.textContent.toLowerCase() : '');
      var tagOk = (activeTag === '全部') || tags.indexOf(activeTag) > -1;
      var kwOk = kw === '' || haystack.indexOf(kw) > -1;
      if(tagOk && kwOk){
        card.style.display = '';
        shown++;
      }else{
        card.style.display = 'none';
      }
    });
    if(shown === 0){
      emptyBox.style.display = 'block';
      resultNote.textContent = '没有匹配的小萝自卫扣出白桨mv条目。';
    }else{
      emptyBox.style.display = 'none';
      resultNote.textContent = '共 ' + cards.length + ' 个条目，当前显示 ' + shown + ' 个' + (activeTag === '全部' ? '' : '（标签：' + activeTag + '）') + '。';
    }
  }

  chips.forEach(function(chip){
    chip.addEventListener('click', function(){
      chips.forEach(function(c){ c.classList.remove('active'); });
      chip.classList.add('active');
      activeTag = chip.getAttribute('data-tag');
      applyFilter();
    });
  });
  searchInput.addEventListener('input', applyFilter);
  document.getElementById('resetBtn').addEventListener('click', function(){
    searchInput.value = '';
    activeTag = '全部';
    chips.forEach(function(c){ c.classList.toggle('active', c.getAttribute('data-tag') === '全部'); });
    applyFilter();
    showToast('已重置筛选条件');
  });

  /* 点赞 */
  document.querySelectorAll('.like-btn').forEach(function(btn){
    var numEl = btn.querySelector('.num');
    var base = parseInt(numEl.textContent, 10) || 0;
    btn.addEventListener('click', function(){
      var on = btn.classList.toggle('active');
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      numEl.textContent = on ? (base + 1) : base;
      showToast(on ? '已标记喜欢这一条目' : '已取消标记');
    });
  });

  /* FAQ 折叠 */
  document.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click', function(){
      var expanded = q.getAttribute('aria-expanded') === 'true';
      var panel = q.nextElementSibling;
      if(expanded){
        q.setAttribute('aria-expanded','false');
        panel.style.maxHeight = '0px';
      }else{
        q.setAttribute('aria-expanded','true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });
  window.addEventListener('resize', function(){
    document.querySelectorAll('.faq-q[aria-expanded="true"]').forEach(function(q){
      var panel = q.nextElementSibling;
      panel.style.maxHeight = panel.scrollHeight + 'px';
    });
  });

  /* 复制链接 */
  document.getElementById('copyLink').addEventListener('click', function(){
    var url = window.location.href;
    var done = function(){
      this.classList.add('done');
      showToast('链接已复制到剪贴板');
      var btn = this;
      setTimeout(function(){ btn.classList.remove('done'); }, 1800);
    }.bind(this);
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(url).then(done, function(){
        showToast('复制失败，请手动复制地址栏链接');
      });
    }else{
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly','');
      ta.style.position = 'absolute';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try{
        document.execCommand('copy');
        done();
      }catch(e){
        showToast('复制失败，请手动复制地址栏链接');
      }
      document.body.removeChild(ta);
    }
  });

  /* 分享提示 */
  document.getElementById('shareBtn').addEventListener('click', function(){
    var url = window.location.href;
    if(navigator.share){
      navigator.share({ title: '小萝自卫扣出白桨mv专题页', text: '视频合集与播放解析', url: url })
        .then(function(){ showToast('感谢分享'); })
        .catch(function(){ showToast('可复制链接后自行分享'); });
    }else{
      showToast('可点击“复制本页链接”后再分享给好友');
    }
  });

  /* 弹窗 */
  var modal = document.getElementById('modal');
  document.getElementById('feedbackBtn').addEventListener('click', function(){ modal.classList.add('open'); });
  document.getElementById('modalClose').addEventListener('click', function(){ modal.classList.remove('open'); });
  modal.addEventListener('click', function(e){ if(e.target === modal){ modal.classList.remove('open'); } });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && modal.classList.contains('open')){
      modal.classList.remove('open');
      document.getElementById('feedbackBtn').focus();
    }
  });

  /* 回到顶部 */
  var toTop = document.getElementById('toTop');
  window.addEventListener('scroll', function(){
    if(window.pageYOffset > 420){ toTop.classList.add('show'); }
    else{ toTop.classList.remove('show'); }
  }, { passive: true });
  toTop.addEventListener('click', function(){
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  applyFilter();
})();
