(function () {
  'use strict';

  var translations = {
    zh: {
      pageTitle: 'Rush (ZhuBa) · AI 时代的交互与 Web 工程师',
      skip: '跳到主要内容',
      'nav.craft': '方向',
      'nav.works': '作品',
      'nav.principles': '原则',
      'nav.contact': '联系',
      'hero.eyebrow': 'Rush · ZhuBa · 深圳 · AI 时代交互与 Web 工程师',
      'hero.titleLine1': '以克制的工程精度，',
      'hero.titleLine2': '把 AI 想法做成可验证的作品。',
      'hero.subtitle': '从 Vue / React 应用与技术博客出发，如今专注在浏览器 3D 图形、AI 辅助多模态创作管线、互动前端性能打磨，以及离线即用的本地工具。',
      'hero.ctaWorks': '浏览精选作品',
      'hero.ctaBlog': '阅读博客',
      'studio.location': '深圳 / 湖南衡阳 · 写作于 zhuba.cloud 与语雀',
      'studio.tabGraphics': '3D 图形',
      'studio.tabPipeline': 'AI 管线',
      'studio.tabPerf': '互动性能',
      'studio.tabLocal': '本地工具',
      'studio.m1': '公开仓库',
      'studio.m2': '3D 建模机型',
      'studio.m3': '对齐配音片段',
      'studio.m4': '社区 Stars',
      'craft.eyebrow': '01 · AI 时代的方向',
      'craft.title': '模型放大速度，细节决定质感。',
      'craft.desc': '生成式能力让原型触手可及，但真正让人愿意打开并反复使用的作品，依然来自准确的交互手感、克制的界面与可复现的验证闭环。',
      'craft.c1.title': 'Web 3D 与交互图形',
      'craft.c1.body': '用 Three.js、WebGL 2 与 Canvas 2D 构建按需渲染的三维展示，追求毫米级比例对齐、单文件离线可运行以及高帧率触控手感。',
      'craft.c2.title': 'AI 辅助多模态素材管线',
      'craft.c2.body': '把生成式能力沉淀为稳定管线：从提示词配方、透明动画、PNG 动作图集到词级字幕对齐音频，让素材真正服务于终端体验。',
      'craft.c3.title': '互动前端与性能工程',
      'craft.c3.body': '关注首屏出画、按需分包、画布内存与响应式安全区，让互动伴侣、双语训练室和可视化工具在桌面与移动端都轻快稳定。',
      'craft.c4.title': 'Agent 协同与本地优先工具',
      'craft.c4.body': '深度借助编程代理推进跨栈原型与原生桌面软件，坚持清晰边界、零冗余依赖与真实浏览器实测核验的交付节奏。',
      'works.eyebrow': '02 · 精选作品',
      'works.title': '公开项目与实验陈列。',
      'works.desc': '每一张卡片均对应真实的公开 GitHub 仓库或在线预览，可按方向筛选浏览。',
      'works.filterAll': '全部',
      'works.filterGraphics': '3D 与图形',
      'works.filterAi': 'AI 与互动',
      'works.filterTools': '工具与全栈',
      'works.featured': '旗舰精选',
      'works.p1.liveDemo': '打开 3D 预览',
      'works.p5.liveDemo': '在线访问',
      'works.sourceCode': '源码仓库',
      'works.catAi': 'AI 与互动',
      'works.catTools': '工具与全栈',
      'works.catUtilities': 'Web 小工具',
      'works.p1.subtitle': 'Apple 全系产品外观 3D 模型与同尺度对照',
      'works.p1.desc': '基于 Three.js 构建的非官方三维硬件模型库，覆盖 iPhone、iPad、Mac、Apple Watch 与 AirPods 共 22 项设备。支持自由旋转缩放、实时换色、正交视角与细节特写、单文件离线打开，并内置 0.001 mm 几何包围盒自动化自检。',
      'works.p2.subtitle': '英日双语交互式训练室',
      'works.p2.desc': '围绕今日、口语、阅读、复习与记录五个入口组织学习。内容制作阶段预生成 650 条配音与 61 段词级字幕时间轴，支持点词听读、同步高亮与 IndexedDB 个人录音备份，运行时零外部配音依赖。',
      'works.p3.subtitle': '透明动画桌面宠物与 AI DIY 素材链',
      'works.p3.desc': '串联提示词配方、AI 视频转透明动画管线与桌面宠物插件的三件套实践。支持百余个无缝动作、多开同屏、事件联动与自定义宠物包。',
      'works.p4.subtitle': 'Windows 原生轻量剪贴板历史管理器',
      'works.p4.desc': '基于 C# / WPF / .NET 8 实现的 Maccy 风格效率工具。零第三方依赖、纯本地离线不联网、单文件自包含即开即用。',
      'works.p5.subtitle': '三角洲行动材料图鉴全栈应用与开放 API',
      'works.p5.desc': '前后端分离的社区游戏图鉴项目：后端采用 NestJS 提供结构化 OpenAPI 接口，前端基于 React + Vite 构建清晰高效的材料检索体验，累计获得社区 40+ Stars。',
      'works.p6.subtitle': '多角色互动伴侣与 PNG 动作图集管线',
      'works.p6.desc': '探索从角色参考图生成关键姿势、打包 PNG 动作图集并在端内按需加载的轻量互动方案，支持沉浸模式、多角色切换与随机挂机反馈。',
      'works.p7.subtitle': '零安装在线开发与配色效率工具',
      'works.p7.desc': '面向日常前端开发的静态效率小工具：JsonTool 提供即时的 JSON 格式化与校验，gradient-editor 支持可视化拖拽色标并实时导出 CSS 渐变代码。',
      'principles.eyebrow': '03 · 工程原则',
      'principles.quote': '“速度可以由模型放大，但确定性、克制感与真实的交互体验，依然靠工程守住。”',
      'principles.note': '无论写一个三维渲染器、一条音频对齐脚本，还是一个单文件桌面小工具，我都更在意能否用最小的代码量交付清晰、可验证、能离线长期运行的结果。',
      'principles.m1.title': '先定边界与规格',
      'principles.m1.body': '动手前明确交互路径、比例尺寸与成功标准，不为假设性的未来过度抽象。',
      'principles.m2.title': 'AI 协同最小化构建',
      'principles.m2.body': '让 AI 承担高吞吐实现与素材管线，同时保持代码结构干净、可读、可回滚。',
      'principles.m3.title': '实测回读再交付',
      'principles.m3.body': '不把构建通过等同于验收完成——用自动化脚本和真实浏览器双端逐项确认。',
      'stack.title': '常用技术栈与工具链',
      'stack.g1': 'Web 与图形渲染',
      'stack.g2': '服务端与原生桌面',
      'stack.g3': 'AI 协同与质量核验',
      'contact.eyebrow': '04 · 保持联系',
      'contact.title': '欢迎交流想法与作品。',
      'contact.desc': '如果你对 Web 3D 交互、AI 多模态工具或轻量桌面应用感兴趣，欢迎通过 GitHub、博客或邮件聊聊。',
      'contact.blog': '个人博客',
      'contact.yuque': '语雀笔记',
      'contact.copy': '复制',
      'footer.note': '极简静态构建，零外部运行时依赖',
      'footer.top': '回到顶部 ↑',
      copied: '已复制到剪贴板：'
    },
    en: {
      pageTitle: 'Rush (ZhuBa) · AI-Era Web & Interactive Engineer',
      skip: 'Skip to main content',
      'nav.craft': 'Focus',
      'nav.works': 'Works',
      'nav.principles': 'Principles',
      'nav.contact': 'Contact',
      'hero.eyebrow': 'Rush · ZhuBa · Shenzhen · AI-Era Web & Interactive Engineer',
      'hero.titleLine1': 'Calm engineering precision,',
      'hero.titleLine2': 'turning AI ideas into verifiable software.',
      'hero.subtitle': 'Starting from Vue / React apps and technical writing, I now build browser 3D graphics, AI-assisted multimodal pipelines, responsive interactive front-ends, and offline-first local utilities.',
      'hero.ctaWorks': 'Explore Works',
      'hero.ctaBlog': 'Read Blog',
      'studio.location': 'Shenzhen / Hengyang · Writing on zhuba.cloud & YuQue',
      'studio.tabGraphics': '3D Graphics',
      'studio.tabPipeline': 'AI Pipelines',
      'studio.tabPerf': 'Performance',
      'studio.tabLocal': 'Local Tools',
      'studio.m1': 'Public Repos',
      'studio.m2': '3D Models',
      'studio.m3': 'Synced Clips',
      'studio.m4': 'GitHub Stars',
      'craft.eyebrow': '01 · AI-ERA FOCUS',
      'craft.title': 'Models amplify speed. Craft earns trust.',
      'craft.desc': 'Generative models make prototypes immediate—yet lasting software still depends on tactile responsiveness, calm clarity, and reproducible verification.',
      'craft.c1.title': 'Web 3D & Interactive Graphics',
      'craft.c1.body': 'Demand-driven Three.js, WebGL 2, and Canvas 2D showcases built with millimeter alignment, single-file offline bundles, and fluid touch controls.',
      'craft.c2.title': 'AI Multimodal Asset Pipelines',
      'craft.c2.body': 'Repeatable pipelines turning prompt recipes, transparent animation loops, PNG sprite atlases, and word-aligned audio into production-ready assets.',
      'craft.c3.title': 'Interactive Front-End & Performance',
      'craft.c3.body': 'Careful first-screen budgets, on-demand asset loading, canvas memory discipline, and safe-area responsive ergonomics across desktop and mobile.',
      'craft.c4.title': 'Agentic & Local-First Engineering',
      'craft.c4.body': 'Partnering with coding agents to ship cross-stack prototypes and native utilities—grounded in clear specs, minimal diffs, and real-browser verification.',
      'works.eyebrow': '02 · SELECTED WORKS',
      'works.title': 'Public projects and experiments.',
      'works.desc': 'Every tile points to a live public GitHub repository or deployed preview. Filter by discipline below.',
      'works.filterAll': 'All',
      'works.filterGraphics': '3D & Graphics',
      'works.filterAi': 'AI & Interactive',
      'works.filterTools': 'Tools & Full-Stack',
      'works.featured': 'Featured',
      'works.p1.liveDemo': 'Open 3D Preview',
      'works.p5.liveDemo': 'Live Site',
      'works.sourceCode': 'Repository',
      'works.catAi': 'AI & Interactive',
      'works.catTools': 'Tools & Full-Stack',
      'works.catUtilities': 'Web Utilities',
      'works.p1.subtitle': 'Unofficial Apple hardware 3D lineup with true-to-scale comparison',
      'works.p1.desc': 'Interactive WebGL 2 showcase built with Three.js covering 22 Apple models across iPhone, iPad, Mac, Apple Watch, and AirPods. Ships as a single offline HTML file with finish switching, detail views, and automated 0.001 mm bounding-box verification.',
      'works.p2.subtitle': 'Interactive English & Japanese language studio',
      'works.p2.desc': 'Organized around Today, Speaking, Reading, Review, and History. Pre-generates 650 CDN audio clips and 61 word-level subtitle timelines for tap-to-listen highlighting and IndexedDB personal recordings with zero runtime TTS dependency.',
      'works.p3.subtitle': 'Transparent desktop pet & AI video-to-sprite DIY pipeline',
      'works.p3.desc': 'Three-part workflow connecting prompt recipes, an AI video-to-alpha pipeline, and an interactive desktop companion with 100+ seamless actions, multi-instance support, and custom pet packs.',
      'works.p4.subtitle': 'Lightweight native clipboard manager for Windows',
      'works.p4.desc': 'Maccy-inspired clipboard history utility written in C# / WPF / .NET 8. Zero third-party dependencies, 100% offline, and packaged as a single self-contained executable.',
      'works.p5.subtitle': 'Full-stack Delta Force item database & OpenAPI service',
      'works.p5.desc': 'Community game encyclopedia built with a NestJS OpenAPI backend and a React + Vite frontend on Vercel, earning 40+ combined GitHub stars.',
      'works.p6.subtitle': 'Multi-character interactive companion & PNG sprite pipeline',
      'works.p6.desc': 'Lightweight interactive companion exploring character-sheet to PNG sprite-sheet packaging, on-demand action loading, immersive controls, and ambient idle behaviors.',
      'works.p7.subtitle': 'Zero-install browser utilities for daily front-end work',
      'works.p7.desc': 'Compact static developer tools: JsonTool for instant JSON formatting and validation, and gradient-editor for visual multi-stop CSS gradient editing and export.',
      'principles.eyebrow': '03 · PRINCIPLES',
      'principles.quote': '“Models amplify speed, but certainty, restraint, and genuine interaction craft still come from engineering.”',
      'principles.note': 'Whether building a 3D hardware viewer, an audio alignment pipeline, or a single-file desktop tool, I optimize for clear boundaries, lean code, and verifiable offline-ready results.',
      'principles.m1.title': 'Define boundaries first',
      'principles.m1.body': 'Clarify user flows, dimensions, and acceptance criteria before coding—avoiding speculative complexity.',
      'principles.m2.title': 'Build lean with AI agents',
      'principles.m2.body': 'Use coding agents as high-throughput collaborators while keeping code clean, readable, and easy to verify.',
      'principles.m3.title': 'Verify in real environments',
      'principles.m3.body': 'A green build is only the start—validate with automated scripts and real desktop plus mobile browser passes.',
      'stack.title': 'Core stack & tooling',
      'stack.g1': 'Web & Graphics',
      'stack.g2': 'Backend & Native',
      'stack.g3': 'AI Workflows & QA',
      'contact.eyebrow': '04 · CONNECT',
      'contact.title': 'Let us talk ideas and craft.',
      'contact.desc': 'Always happy to connect over Web 3D, AI-assisted interactive apps, or calm local-first tools via GitHub, my blog, or email.',
      'contact.blog': 'Blog',
      'contact.yuque': 'YuQue',
      'contact.copy': 'Copy',
      'footer.note': 'Minimal static build · zero external runtime dependencies',
      'footer.top': 'Back to top ↑',
      copied: 'Copied to clipboard: '
    }
  };

  var studioModes = {
    graphics: {
      badge: 'Three.js · WebGL 2',
      zh: {
        summary: '以毫米级外廓与按需渲染构建三维模型体验，打包为单文件离线 HTML，在桌面与手机触屏上同样顺滑。',
        proof: '代表作：threejs-iphone-18（22 项设备 · 0.001 mm 几何自检）'
      },
      en: {
        summary: 'Building millimeter-accurate 3D hardware showcases with demand-driven WebGL 2 rendering, packed into a single offline-ready HTML file.',
        proof: 'Featured: threejs-iphone-18 (22 models · 0.001 mm geometry checks)'
      }
    },
    pipeline: {
      badge: 'AI Asset Pipeline',
      zh: {
        summary: '把提示词、音频合成对齐、透明动画与 PNG 动作图集串联成可复用的制作链，让运行时零外部推理依赖。',
        proof: '代表作：LinguaDesk（650 条对齐音频）与 dsh-pet（DIY 宠物素材链）'
      },
      en: {
        summary: 'Connecting prompt recipes, word-aligned audio, transparent loops, and PNG sprite sheets into repeatable build-time pipelines with zero runtime TTS/AI lock-in.',
        proof: 'Featured: LinguaDesk (650 aligned clips) & dsh-pet (DIY sprite pipeline)'
      }
    },
    perf: {
      badge: 'Interactive & Perf',
      zh: {
        summary: '重视首屏加载速度、按需资源加载、画布分辨率上限与响应式布局，用真实设备与浏览器数据验证每一次改动。',
        proof: '实践：按需绘制画布 · 桌面与窄屏零溢出 · 零控制台报错交付'
      },
      en: {
        summary: 'Focused on fast first-screen paint, on-demand loading, DPR-capped rendering, and responsive ergonomics backed by real-browser verification.',
        proof: 'Practice: On-demand rendering · Zero overflow · Clean runtime telemetry'
      }
    },
    local: {
      badge: 'Local-First · C# / TS',
      zh: {
        summary: '偏好轻量、纯本地、开箱即用的工程工具：从零依赖的 Windows 剪贴板管理器到全栈社区图鉴与静态 Web 工具。',
        proof: '代表作：WinMaccy（.NET 8 单文件离线）与 df-api / df-web（44★）'
      },
      en: {
        summary: 'Shipping fast, offline-first utilities and full-stack apps—from a zero-dependency native Windows clipboard manager to OpenAPI community tools.',
        proof: 'Featured: WinMaccy (.NET 8 offline single EXE) & df-api / df-web (44★)'
      }
    }
  };

  var finishNames = {
    burgundy: {
      zh: '当前预览配色：勃艮第酒红 × 冰川蓝',
      en: 'Finish preview: Burgundy × Glacier Blue'
    },
    glacier: {
      zh: '当前预览配色：冰川蓝双机对比',
      en: 'Finish preview: Glacier Blue Duo'
    },
    silver: {
      zh: '当前预览配色：原色银金属质感',
      en: 'Finish preview: Natural Silver'
    },
    obsidian: {
      zh: '当前预览配色：深空黑暗调金属',
      en: 'Finish preview: Space Black'
    }
  };

  var root = document.documentElement;
  var currentLang = root.getAttribute('lang') === 'en' ? 'en' : 'zh';
  var currentMode = 'graphics';
  var currentFinish = 'burgundy';

  var themeBtn = document.getElementById('theme-toggle');
  var langBtn = document.getElementById('lang-toggle');
  var toastEl = document.getElementById('toast');
  var yearEl = document.getElementById('year');
  var toastTimer = null;

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function renderStudioMode(mode) {
    if (!studioModes[mode]) return;
    currentMode = mode;
    var data = studioModes[mode];
    var copy = data[currentLang];
    var badgeEl = document.getElementById('studio-badge');
    var summaryEl = document.getElementById('studio-summary');
    var proofEl = document.getElementById('studio-proof');
    if (badgeEl) badgeEl.textContent = data.badge;
    if (summaryEl) summaryEl.textContent = copy.summary;
    if (proofEl) proofEl.textContent = copy.proof;

    document.querySelectorAll('.studio-tab').forEach(function (tab) {
      var active = tab.getAttribute('data-mode') === mode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  function renderFinish(finish) {
    if (!finishNames[finish]) return;
    currentFinish = finish;
    var stage = document.getElementById('flagship-stage');
    var label = document.getElementById('finish-label');
    if (stage) stage.setAttribute('data-finish', finish);
    if (label) label.textContent = finishNames[finish][currentLang];

    document.querySelectorAll('.swatch-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-finish') === finish;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function applyTheme(theme) {
    var next = theme === 'dark' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(next === 'dark'));
    }
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', next === 'dark' ? '#141413' : '#faf9f5');
    }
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

    renderStudioMode(currentMode);
    renderFinish(currentFinish);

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
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', initTheme === 'dark' ? '#141413' : '#faf9f5');
    }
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

  // Interactive Studio Mode Tabs
  document.querySelectorAll('.studio-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var mode = tab.getAttribute('data-mode');
      if (mode) renderStudioMode(mode);
    });
  });

  // Interactive Flagship Hardware Finish Swatches
  document.querySelectorAll('.swatch-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var finish = btn.getAttribute('data-finish');
      if (finish) renderFinish(finish);
    });
  });

  // Bento Category Filters
  var worksGrid = document.getElementById('works-grid');
  var filterButtons = document.querySelectorAll('.seg-btn');
  var workCards = document.querySelectorAll('#works-grid .bento-tile');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach(function (item) {
        var active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      if (worksGrid) {
        worksGrid.classList.toggle('is-filtered', filter !== 'all');
      }
      workCards.forEach(function (card) {
        var categories = (card.getAttribute('data-category') || '').split(/\s+/);
        var match = filter === 'all' || categories.indexOf(filter) !== -1;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.remove('reveal-pending');
          card.classList.add('is-revealed');
        }
      });
    });
  });

  // Clipboard Copy Buttons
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

  // Subtle Pointer-Responsive Card Sheen (Desktop fine pointer only)
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

  if (!reduceMotion && finePointer) {
    document.querySelectorAll('.sheen-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
      }, { passive: true });
    });
  }

  // Restrained Apple-Style Scroll Reveal Choreography
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var revealNodes = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
    var vh = window.innerHeight || 900;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px 80px 0px' });

    revealNodes.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top > vh + 24) {
        el.classList.add('reveal-pending');
        observer.observe(el);
      } else {
        el.classList.add('is-revealed');
      }
    });

    // Safety net for fast anchor jumps so elements above the viewport never remain hidden
    var revealAboveFold = function () {
      var limit = window.innerHeight + 120;
      revealNodes.forEach(function (el) {
        if (el.classList.contains('reveal-pending') && el.getBoundingClientRect().top <= limit) {
          el.classList.remove('reveal-pending');
          el.classList.add('is-revealed');
          observer.unobserve(el);
        }
      });
    };
    window.addEventListener('scroll', revealAboveFold, { passive: true });
    window.addEventListener('hashchange', function () {
      setTimeout(revealAboveFold, 60);
    });
  }

  applyLanguage(currentLang);
})();
