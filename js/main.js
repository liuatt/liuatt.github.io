(function () {
  // 手机端导航菜单的展开与收起
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  function setNav(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(!nav.classList.contains('is-open'));
    });

    // 点击菜单项后自动收起
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { setNav(false); }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { setNav(false); }
    });
  }

  // 页脚年份自动更新
  var year = document.getElementById('year');
  if (year) { year.textContent = new Date().getFullYear(); }

  // 业绩与动态：每个栏目只显示排在最前面的若干条，其余自动收入“往期”，点击后展开。
  // 脚本未运行时，全部内容照常显示。
  var groups = document.querySelectorAll('.news-group[data-latest]');
  Array.prototype.forEach.call(groups, function (group) {
    var limit = parseInt(group.getAttribute('data-latest'), 10) || 3;
    var name = group.getAttribute('data-archive-name') || '往期内容';
    var entries = Array.prototype.slice.call(group.querySelectorAll('.news-item'));
    if (entries.length <= limit) { return; }
    var archived = entries.slice(limit);

    var label = document.createElement('p');
    label.className = 'label archive-label';
    label.textContent = name;
    group.insertBefore(label, archived[0]);

    var button = document.createElement('button');
    button.type = 'button';
    button.className = 'archive-toggle';
    group.appendChild(button);

    function render(open) {
      label.hidden = !open;
      archived.forEach(function (el) {
        el.hidden = !open;
        if (open) { el.classList.add('is-visible'); }
      });
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
      button.textContent = open ? '收起' + name : '查看' + name + '（共 ' + archived.length + ' 条）';
    }

    button.addEventListener('click', function () {
      render(button.getAttribute('aria-expanded') !== 'true');
    });
    render(false);
  });

  // 滚动到可视区域时渐显。
  // 只有在浏览器确认某个区块当前位于屏幕之外时才先将其隐藏，
  // 因此浏览器不支持或脚本异常时，内容始终直接可见。
  var items = document.querySelectorAll('.reveal');
  if (items.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        } else {
          entry.target.classList.add('will-reveal');
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { observer.observe(el); });
  }
})();
