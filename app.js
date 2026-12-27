(function () {
  'use strict';

  var translations = {
    zh: {
      pageTitle: 'Rush (ZhuBa) · AI 时代的交互与 Web 工程师',
      skip: '跳到主要内容',
      'nav.focus': '方向',
      'nav.works': '作品',
      'nav.workflow': '方法',
      'nav.contact': '联系',
      'hero.status': 'Shenzhen · AI-Era Web & Interactive Builder',
      'hero.titleLine1': '用工程精度，',
      'hero.titleLine2': '把 AI 想法做成可验证的作品。',
      'hero.lead': '你好，我是 <strong>Rush（ZhuBa）</strong>，前端与交互工程师。过去从 Vue / React 博客与 Web 应用出发，现在专注在浏览器 3D 图形、AI 辅助的多模态素材管线、互动应用性能打磨，以及离线即用的效率工具。',
      'hero.ctaWorks': '浏览精选作品',
      'hero.ctaBlog': '技术博客',
      'profile.role': '前端与交互工程师 · XTU 2024',
      'profile.location': '深圳 · 湖南衡阳',
      'profile.focusLabel': '当前重心',
      'profile.focusValue': 'Three.js / WebGL · AI 创作管线 · 互动前端',
      'profile.principleLabel': '工程习惯',
      'profile.principleValue': '离线可用、实机与浏览器核验、克制且干净',
      'profile.writingLabel': '文字记录',
      'profile.yuque': '语雀',
      'profile.metricRepos': '公开仓库',
      'profile.metricModels': '3D 建模机型',
      'profile.metricAudio': '同步配音片段',
      'focus.title': 'AI 时代，我在做什么',
      'focus.desc': 'AI 改变了代码、图像与声音的生产速度，但真正让产品立得住的，仍然是准确的交互手感、稳定的运行性能与可复现的验证闭环。',
      'focus.c1.title': 'Web 3D 与交互式图形',
      'focus.c1.body': '用 Three.js、Canvas 2D 与按需渲染策略构建高帧率可视化与三维模型展示，追求毫米级比例对齐、单文件离线可运行以及移动端的细腻手势体验。',
      'focus.c2.title': 'AI 辅助的多模态素材管线',
      'focus.c2.body': '把生成式能力做成可复用的工程链路：从提示词配方、透明动画序列、PNG 动作图集到带词级字幕时间轴的离线音频资源，让创意稳定落地到端内。',
      'focus.c3.title': '互动前端与性能工程',
      'focus.c3.body': '关注首屏加载、按需资源分包、离屏渲染与内存占用，让互动内容、桌宠与双语学习应用在桌面端和手机端都保持轻快顺滑。',
      'focus.c4.title': 'Agent 协同与本地优先工具',
      'focus.c4.body': '深度使用 AI 编程代理推进跨栈原型与原生桌面工具，坚持“先清晰规格、最小改动，再用脚本与真实浏览器逐项核验”的交付标准。',
      'works.title': '公开项目与实验',
      'works.desc': '以下均为公开可访问的 GitHub 仓库或在线预览，涵盖 3D 模型、AI 交互应用与实用工程工具。',
      'works.filterAll': '全部',
      'works.filterGraphics': '3D 与图形',
      'works.filterAi': 'AI 与互动',
      'works.filterTools': '工具与全栈',
      'works.featured': '精选',
      'works.liveDemo': '在线预览',
      'works.sourceCode': '源码仓库',
      'works.catAi': 'AI 与互动',
      'works.catTools': '工具与全栈',
      'works.catUtilities': 'Web 小工具',
      'works.p1.subtitle': 'Apple 全系产品外观 3D 模型与同尺度对照',
      'works.p1.desc': '基于 Three.js 构建的非官方三维硬件模型库，覆盖 iPhone、iPad、Mac、Apple Watch 与 AirPods 共 22 项设备。支持自由旋转缩放、实时换色、正交视角与细节特写、单文件离线打开，并内置 0.001 mm 几何包围盒自动化校验。',
      'works.p2.subtitle': '英日双语交互式训练室',
      'works.p2.desc': '聚焦今日、口语、阅读、复习与记录五个入口。制作阶段预生成 650 条音频与 61 段词级字幕时间轴，支持点词听读、同步高亮与 IndexedDB 个人录音备份，运行时零外部配音依赖。',
      'works.p3.subtitle': '透明动画桌面宠物与 AI DIY 素材链',
      'works.p3.desc': '串联“提示词配方 → AI 视频转透明动画管线 → 桌面/浏览器宠物插件”的三件套实践。支持一百余个无缝衔接动作、多开同屏、事件状态联动与自定义宠物包扩展。',
      'works.p4.subtitle': 'Windows 原生轻量剪贴板历史管理器',
      'works.p4.desc': '基于 C# / WPF / .NET 8 实现的 Maccy 风格效率工具。零第三方依赖、纯本地离线不联网、单文件自包含即开即用，支持全局快捷键检索、置顶与纯文本快速粘贴。',
      'works.p5.subtitle': '三角洲行动材料图鉴全栈应用与开放 API',
      'works.p5.desc': '前后端分离的社区游戏图鉴项目：后端采用 NestJS 提供结构化 OpenAPI 接口，前端基于 React + Vite 构建清晰的材料检索体验，累计获得社区 40+ Stars。',
      'works.p6.subtitle': '多角色互动伴侣与 PNG 动作图集管线',
      'works.p6.desc': '探索从角色设定参考图直接产出关键姿势、打包 PNG 动作图集并在端内按需加载的轻量互动方案，支持沉浸模式、多角色切换与随机挂机反馈。',
      'works.p7.subtitle': '零安装在线开发与配色效率工具',
      'works.p7.desc': '面向日常前端开发的轻量静态工具：JsonTool 提供即时的 JSON 格式化与校验，gradient-editor 支持可视化拖拽色标并实时解析导出 CSS 渐变代码。',
      'workflow.title': '工程方法与技术栈',
      'workflow.desc': '在模型能力快速演进的阶段，我更看重确定性：明确边界、精简架构、用真实运行证据说话。',
      'workflow.s1.title': '先定边界与规格',
      'workflow.s1.body': '动手前厘清交互路径、尺寸比例与成功标准，避免为了不存在的需求过度抽象。',
      'workflow.s2.title': 'AI 协同最小化构建',
      'workflow.s2.body': '把 AI 当作高吞吐的工程与素材协作者，聚焦可维护的 TypeScript、图形与管线脚本。',
      'workflow.s3.title': '实测回读再交付',
      'workflow.s3.body': '不把编译通过等同于完成——坚持自动化自检、桌面与移动端实屏核验以及零报错交付。',
      'stack.g1': 'Web 与图形渲染',
      'stack.g2': '服务端与原生端',
      'stack.g3': 'AI 工作流与质量验证',
      'contact.title': '一起交流想法或作品',
      'contact.desc': '欢迎通过 GitHub、博客或邮件联系。如果你对 Web 3D、AI 辅助交互应用或轻量桌面工具感兴趣，很乐意一起聊聊。',
      'contact.blog': '博客',
      'contact.yuque': '语雀',
      'contact.copy': '复制',
      'footer.note': '极简静态构建，零外部运行时依赖',
      'footer.top': '回到顶部 ↑',
      copied: '已复制到剪贴板：'
    },
    en: {
      pageTitle: 'Rush (ZhuBa) · AI-Era Web & Interactive Engineer',
      skip: 'Skip to main content',
      'nav.focus': 'Focus',
      'nav.works': 'Works',
      'nav.workflow': 'Method',
      'nav.contact': 'Contact',
      'hero.status': 'Shenzhen · AI-Era Web & Interactive Builder',
      'hero.titleLine1': 'Engineering precision,',
      'hero.titleLine2': 'turning AI-era ideas into verifiable software.',
      'hero.lead': 'Hi, I am <strong>Rush (ZhuBa)</strong>, a front-end and interactive engineer. Starting from Vue / React apps and technical blogging, I now build browser 3D graphics, AI-assisted multimodal asset pipelines, interactive front-ends, and offline-first utilities.',
      'hero.ctaWorks': 'Explore Works',
      'hero.ctaBlog': 'Blog',
      'profile.role': 'Front-end & Interactive Engineer · XTU 2024',
      'profile.location': 'Shenzhen · Hengyang, Hunan',
      'profile.focusLabel': 'Focus',
      'profile.focusValue': 'Three.js / WebGL · AI Asset Pipelines · Interactive UI',
      'profile.principleLabel': 'Approach',
      'profile.principleValue': 'Offline-ready, real-browser verified, minimal & clean',
      'profile.writingLabel': 'Writing',
      'profile.yuque': 'YuQue',
      'profile.metricRepos': 'Public Repos',
      'profile.metricModels': '3D Device Models',
      'profile.metricAudio': 'Synced Audio Clips',
      'focus.title': 'What I build in the AI era',
      'focus.desc': 'AI accelerates code, visuals, and audio generation—but lasting products still depend on crisp interaction feel, steady performance, and reproducible verification.',
      'focus.c1.title': 'Web 3D & Interactive Graphics',
      'focus.c1.body': 'Building high-framerate 3D showcases and visualizers with Three.js, WebGL 2, and demand-driven rendering—focused on millimeter proportions, single-file offline bundles, and smooth mobile touch.',
      'focus.c2.title': 'AI-Assisted Multimodal Pipelines',
      'focus.c2.body': 'Turning generative workflows into repeatable engineering chains: from prompt recipes, transparent animation loops, and PNG sprite sheets to pre-aligned audio with word-level subtitle timelines.',
      'focus.c3.title': 'Interactive Front-End & Performance',
      'focus.c3.body': 'Caring deeply about first-screen latency, on-demand asset loading, offscreen canvas budgets, and memory discipline across desktop and mobile viewports.',
      'focus.c4.title': 'Agentic Workflows & Local-First Tools',
      'focus.c4.body': 'Partnering with coding agents to ship cross-stack prototypes and native desktop utilities—guided by clear specs, minimal diffs, and automated plus real-browser checks.',
      'works.title': 'Selected public works',
      'works.desc': 'All links below point to live public GitHub repositories and demos across 3D graphics, AI-assisted interactive apps, and engineering utilities.',
      'works.filterAll': 'All',
      'works.filterGraphics': '3D & Graphics',
      'works.filterAi': 'AI & Interactive',
      'works.filterTools': 'Tools & Full-Stack',
      'works.featured': 'Featured',
      'works.liveDemo': 'Live Demo',
      'works.sourceCode': 'Repository',
      'works.catAi': 'AI & Interactive',
      'works.catTools': 'Tools & Full-Stack',
      'works.catUtilities': 'Web Utilities',
      'works.p1.subtitle': 'Unofficial Apple hardware 3D lineup with true-to-scale comparison',
      'works.p1.desc': 'Interactive WebGL 2 hardware showcase built with Three.js covering 22 Apple models across iPhone, iPad, Mac, Apple Watch, and AirPods. Ships as a single offline-ready HTML file with finish switching, detail views, and automated 0.001 mm bounding-box verification.',
      'works.p2.subtitle': 'Interactive English & Japanese language studio',
      'works.p2.desc': 'Structured around Today, Speaking, Reading, Review, and History. Pre-generates 650 CDN audio clips and 61 word-level subtitle timelines for tap-to-listen highlighting and IndexedDB personal recordings with zero runtime TTS dependency.',
      'works.p3.subtitle': 'Transparent desktop pet & AI video-to-sprite DIY pipeline',
      'works.p3.desc': 'A three-part project connecting prompt recipes, an AI video-to-transparent-animation pipeline, and an interactive desktop/browser companion with 100+ seamless actions, multi-instance support, and custom pet packs.',
      'works.p4.subtitle': 'Lightweight native clipboard manager for Windows',
      'works.p4.desc': 'Maccy-inspired clipboard history utility written in C# / WPF / .NET 8. Zero third-party dependencies, 100% offline, single self-contained executable with instant keyboard filtering, pinning, and plain-text paste.',
      'works.p5.subtitle': 'Full-stack Delta Force item database & OpenAPI service',
      'works.p5.desc': 'Community game encyclopedia built with a NestJS OpenAPI backend and a React + Vite frontend on Vercel, earning 40+ combined GitHub stars.',
      'works.p6.subtitle': 'Multi-character interactive companion & PNG sprite workflow',
      'works.p6.desc': 'Lightweight interactive companion exploring character-sheet to PNG sprite-sheet packaging, on-demand action loading, immersive UI controls, and ambient idle behaviors.',
      'works.p7.subtitle': 'Zero-install browser utilities for daily front-end work',
      'works.p7.desc': 'Compact static developer tools: JsonTool for instant JSON formatting and validation, and gradient-editor for visual multi-stop CSS gradient editing and export.',
      'workflow.title': 'Method & stack',
      'workflow.desc': 'As models move fast, I optimize for certainty: crisp boundaries, lean architecture, and evidence from real execution.',
      'workflow.s1.title': 'Define boundaries first',
      'workflow.s1.body': 'Clarify user flows, dimensions, and acceptance criteria before coding to avoid speculative complexity.',
      'workflow.s2.title': 'Build lean with AI agents',
      'workflow.s2.body': 'Use coding agents as high-throughput collaborators while keeping TypeScript, graphics, and pipeline scripts clean and readable.',
      'workflow.s3.title': 'Verify in real environments',
      'workflow.s3.body': 'A green build is only the start—validate with automated checks, desktop/mobile browser passes, and zero console errors.',
      'stack.g1': 'Web & Graphics',
      'stack.g2': 'Backend & Native',
      'stack.g3': 'AI Workflows & QA',
      'contact.title': 'Let us connect',
      'contact.desc': 'Reach out via GitHub, my blog, or email. Always happy to talk about Web 3D, AI-assisted interactive apps, or pragmatic developer tools.',
      'contact.blog': 'Blog',
      'contact.yuque': 'YuQue',
      'contact.copy': 'Copy',
      'footer.note': 'Minimal static build · zero external runtime dependencies',
      'footer.top': 'Back to top ↑',
      copied: 'Copied to clipboard: '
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

  function applyTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(next === 'dark'));
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', next === 'dark' ? '#0d0e11' : '#faf9f6');
    }
    try {
      localStorage.setItem('zhuba-theme', next);
    } catch (e) {}
    drawGrid(true);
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

    var nodes = document.querySelectorAll('[data-i18n]');
    nodes.forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      if (!key || !(key in dict)) return;
      if (key === 'hero.lead') {
        node.innerHTML = dict[key];
      } else {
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
    }, 2200);
  }

  if (themeBtn) {
    var initTheme = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    themeBtn.setAttribute('aria-pressed', String(initTheme === 'dark'));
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

  // Filterable Works
  var filterButtons = document.querySelectorAll('.filter-btn');
  var workCards = document.querySelectorAll('#works-grid .work-card');
  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach(function (item) {
        var active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      workCards.forEach(function (card) {
        var categories = (card.getAttribute('data-category') || '').split(/\s+/);
        var match = filter === 'all' || categories.indexOf(filter) !== -1;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  // Copy Buttons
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

  // Respect reduced motion preference for canvas interaction
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // On-demand Interactive Precision Dot Grid Canvas
  var canvas = document.getElementById('grid-canvas');
  var ctx = canvas ? canvas.getContext('2d') : null;
  var pointer = { x: -9999, y: -9999, active: false };
  var rafId = 0;

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var width = window.innerWidth;
    var height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGrid(true);
  }

  function drawGrid(immediate) {
    if (!canvas || !ctx) return;
    if (!immediate) {
      if (rafId) return;
      rafId = window.requestAnimationFrame(function () {
        rafId = 0;
        renderDots();
      });
      return;
    }
    renderDots();
  }

  function renderDots() {
    if (!canvas || !ctx) return;
    var width = window.innerWidth;
    var height = window.innerHeight;
    var isDark = root.getAttribute('data-theme') === 'dark';
    var spacing = width < 720 ? 34 : 38;
    var baseColor = isDark ? 'rgba(255, 255, 255, 0.075)' : 'rgba(22, 22, 24, 0.075)';
    var accentRgb = isDark ? '96, 165, 250' : '29, 78, 216';
    var radius = 150;

    ctx.clearRect(0, 0, width, height);

    for (var y = spacing / 2; y < height; y += spacing) {
      for (var x = spacing / 2; x < width; x += spacing) {
        var dotR = 1;
        if (pointer.active && !reduceMotion) {
          var dx = x - pointer.x;
          var dy = y - pointer.y;
          var distSq = dx * dx + dy * dy;
          if (distSq < radius * radius) {
            var strength = 1 - Math.sqrt(distSq) / radius;
            ctx.fillStyle = 'rgba(' + accentRgb + ', ' + (0.12 + strength * 0.42).toFixed(3) + ')';
            dotR = 1 + strength * 1.35;
            ctx.beginPath();
            ctx.arc(x, y, dotR, 0, Math.PI * 2);
            ctx.fill();
            continue;
          }
        }
        ctx.fillStyle = baseColor;
        ctx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
      }
    }
  }

  if (canvas && ctx) {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });
    if (!reduceMotion) {
      window.addEventListener('pointermove', function (e) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
        drawGrid(false);
      }, { passive: true });
      window.addEventListener('pointerleave', function () {
        pointer.active = false;
        drawGrid(false);
      }, { passive: true });
    }
  }

  applyLanguage(currentLang);
})();
