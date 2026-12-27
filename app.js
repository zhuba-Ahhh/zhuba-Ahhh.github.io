(function () {
  'use strict';

  var translations = {
    zh: {
      pageTitle: 'Rush (zhuba-Ahhh)',
      skip: '跳到主要内容',
      'nav.works': '作品',
      'nav.contact': '联系',
      'intro.location': '深圳',
      'intro.statement': '做 Web 3D、AI 工具与交互前端。',
      'intro.blog': '博客 ↗',
      'works.title': '作品',
      'works.filterAll': '全部',
      'works.filterTools': '工具',
      'works.preview': '预览 ↗',
      'works.site': '站点 ↗',
      'works.p1': 'Apple 全系 22 款设备外观 3D 模型，支持换色、同尺度对照与单文件离线预览。',
      'works.p2': '透明动画桌面宠物与 AI 视频素材生成链，支持多开与自定义宠物包。',
      'works.p3': '英日双语训练室，含 650 条对齐配音、同步字幕高亮与本地录音备份。',
      'works.p4': 'Windows 原生剪贴板历史管理器，零依赖、纯离线、单文件运行。',
      'works.p5': '三角洲行动材料图鉴前端与开放 API，社区累计 44 Stars。',
      'works.p6': '多角色互动伴侣与 PNG 动作图集按需加载方案。',
      'works.p7': '在线 JSON 格式化工具与可视化 CSS 渐变编辑器。',
      'contact.title': '联系',
      'contact.blog': '博客',
      'contact.yuque': '语雀',
      'contact.copy': '复制',
      'footer.top': '顶部 ↑',
      copied: '已复制：'
    },
    en: {
      pageTitle: 'Rush (zhuba-Ahhh)',
      skip: 'Skip to main content',
      'nav.works': 'Works',
      'nav.contact': 'Contact',
      'intro.location': 'Shenzhen',
      'intro.statement': 'Building Web 3D, AI tools, and interactive web software.',
      'intro.blog': 'Blog ↗',
      'works.title': 'Works',
      'works.filterAll': 'All',
      'works.filterTools': 'Tools',
      'works.preview': 'Preview ↗',
      'works.site': 'Site ↗',
      'works.p1': 'Unofficial 3D models of 22 Apple devices with finish switching, true-to-scale comparison, and single-file offline preview.',
      'works.p2': 'Transparent desktop pet and AI video-to-sprite pipeline supporting multi-instance and custom pet packs.',
      'works.p3': 'English and Japanese training app with 650 aligned audio clips, synced word highlighting, and local IndexedDB recordings.',
      'works.p4': 'Native Windows clipboard history manager built with C# and .NET 8—zero dependencies, fully offline, single file.',
      'works.p5': 'Delta Force item encyclopedia web app and OpenAPI backend with 44 combined GitHub stars.',
      'works.p6': 'Multi-character interactive companion with on-demand PNG sprite-atlas loading.',
      'works.p7': 'Static browser utilities for JSON formatting and visual CSS gradient editing.',
      'contact.title': 'Contact',
      'contact.blog': 'Blog',
      'contact.yuque': 'YuQue',
      'contact.copy': 'Copy',
      'footer.top': 'Top ↑',
      copied: 'Copied: '
    }
  };

  var root = document.documentElement;
  var currentLang = root.getAttribute('lang') === 'en' ? 'en' : 'zh';
  var themeBtn = document.getElementById('theme-toggle');
  var langBtn = document.getElementById('lang-toggle');
  var toastEl = document.getElementById('toast');
  var yearEl = document.getElementById('year');
  var toastTimer = null;

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function syncThemeMeta(theme) {
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff');
    }
  }

  function applyTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(next === 'dark'));
    }
    syncThemeMeta(next);
    try {
      localStorage.setItem('zhuba-theme', next);
    } catch (e) {}
  }

  function applyLanguage(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    var dict = translations[currentLang];
    root.setAttribute('lang', currentLang === 'en' ? 'en' : 'zh-CN');
    document.title = dict.pageTitle;

    if (langBtn) {
      var label = langBtn.querySelector('.lang-label');
      if (label) {
        label.textContent = currentLang === 'en' ? '中' : 'EN';
      }
      langBtn.setAttribute('aria-label', currentLang === 'en' ? '切换到中文' : 'Switch to English');
    }

    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (key && key in dict) {
        node.textContent = dict[key];
      }
    });

    try {
      localStorage.setItem('zhuba-lang', currentLang);
    } catch (e) {}
  }

  function showToast(text) {
    if (!toastEl) return;
    toastEl.textContent = text;
    toastEl.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2000);
  }

  if (themeBtn) {
    var initTheme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    themeBtn.setAttribute('aria-pressed', String(initTheme === 'dark'));
    syncThemeMeta(initTheme);
    themeBtn.addEventListener('click', function () {
      var isDark = root.getAttribute('data-theme') === 'dark';
      applyTheme(isDark ? 'light' : 'dark');
    });
  }

  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLanguage(currentLang === 'zh' ? 'en' : 'zh');
    });
  }

  // Category Filter
  var filterButtons = document.querySelectorAll('.seg-btn');
  var rows = document.querySelectorAll('#works-list .index-row');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach(function (item) {
        var active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      rows.forEach(function (row) {
        var categories = (row.getAttribute('data-category') || '').split(/\s+/);
        var match = filter === 'all' || categories.indexOf(filter) !== -1;
        row.classList.toggle('is-hidden', !match);
      });
    });
  });

  // Clipboard Copy
  function fallbackCopy(value, msg) {
    var input = document.createElement('textarea');
    input.value = value;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      showToast(msg);
    } catch (e) {}
    document.body.removeChild(input);
  }

  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      if (!value) return;
      var msg = translations[currentLang].copied + value;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(
          function () { showToast(msg); },
          function () { fallbackCopy(value, msg); }
        );
      } else {
        fallbackCopy(value, msg);
      }
    });
  });

  applyLanguage(currentLang);
})();
