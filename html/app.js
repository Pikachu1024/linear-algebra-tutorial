(function () {
  'use strict';

  const DATA = window.COURSE_DATA;
  const app = document.getElementById('app');
  if (!DATA) {
    app.innerHTML = '<div class="fatal">数据文件未生成：请先在项目根目录运行 <code>python3 scripts/build.py</code>。</div>';
    return;
  }

  // ---------- Indexes ----------
  const SECTIONS = new Map();
  const SECTION_LIST = [];
  const Q_BY_ID = new Map();

  DATA.chapters.forEach((ch) => {
    ch.sections.forEach((sec) => {
      sec.chapterId = ch.id;
      sec.chapterNum = ch.num;
      sec.chapterTitle = ch.title;
      SECTIONS.set(sec.id, sec);
      SECTION_LIST.push(sec);
      sec.questions.forEach((q) => {
        q.sectionId = sec.id;
        Q_BY_ID.set(q.id, q);
      });
    });
  });

  const TYPE_LABEL = { single: '单选题', multi: '多选题', fill: '填空题' };
  const OPTION_KEYS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const STORAGE_KEY = 'linalg-tutorial-progress-v1';

  // ---------- Persistence ----------
  function defaultProgress() {
    return { learned: {}, attempts: {}, wrong: {}, lastSection: null };
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const p = JSON.parse(raw);
      return {
        learned: p.learned && typeof p.learned === 'object' ? p.learned : {},
        attempts: p.attempts && typeof p.attempts === 'object' ? p.attempts : {},
        wrong: p.wrong && typeof p.wrong === 'object' ? p.wrong : {},
        lastSection: p.lastSection || null
      };
    } catch (e) {
      return defaultProgress();
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      /* ignore storage failures (e.g. private mode / file://) */
    }
  }

  let progress = loadProgress();
  let route = null;
  let practice = null;
  let pendingQid = null;

  // ---------- Small helpers ----------
  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[c]));
  }

  function rich(s) {
    return escapeHtml(s).replace(/\n/g, '<br>');
  }

  function sectionHash(sec, mode) {
    const chSlug = sec.id.split('-')[0];
    return '#/' + chSlug + '/s' + sec.num + '/' + (mode || 'learn');
  }

  function normalizeAnswer(s) {
    return String(s == null ? '' : s)
      .trim()
      .toLowerCase()
      .replace(/[\u2212\uff0d\u2013\u2014]/g, '-')
      .replace(/[，、]/g, ',')
      .replace(/[（]/g, '(')
      .replace(/[）]/g, ')')
      .replace(/\s+/g, '');
  }

  function sortQuestions(list) {
    return list.slice().sort((a, b) => (a.kp - b.kp) || String(a.id).localeCompare(String(b.id)));
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function stats() {
    const totalSections = SECTION_LIST.length;
    let learned = 0;
    SECTION_LIST.forEach((s) => { if (progress.learned[s.id]) learned++; });
    let attempted = 0;
    let correct = 0;
    Object.keys(progress.attempts).forEach((qid) => {
      if (!Q_BY_ID.has(qid)) return;
      attempted++;
      if (progress.attempts[qid] && progress.attempts[qid].correct) correct++;
    });
    const wrong = Object.keys(progress.wrong).filter((qid) => Q_BY_ID.has(qid)).length;
    const totalQuestions = Q_BY_ID.size;
    return {
      totalSections,
      learned,
      learnedPct: totalSections ? Math.round((learned / totalSections) * 100) : 0,
      attempted,
      correct,
      accuracy: attempted ? Math.round((correct / attempted) * 100) : 0,
      wrong,
      totalQuestions
    };
  }

  function typeset(root) {
    if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
      window.MathJax.typesetPromise(root ? [root] : undefined).catch((err) => {
        console.warn('MathJax typeset error:', err);
      });
    }
  }
  window.__typesetAll = function () {
    typeset(document.getElementById('view') || document.body);
  };

  function toast(message) {
    let el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  // ---------- Routing ----------
  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '');
    if (!raw || raw === 'home') return { view: 'home' };
    if (raw === 'wrong') return { view: 'wrong' };
    const parts = raw.split('/');
    if (parts.length >= 2) {
      const sid = parts[0] + '-' + parts[1];
      if (SECTIONS.has(sid)) {
        return {
          view: 'section',
          sectionId: sid,
          mode: parts[2] === 'practice' ? 'practice' : 'learn'
        };
      }
    }
    return { view: 'home' };
  }

  function onRoute() {
    document.body.classList.remove('sidebar-open');
    route = parseHash();
    if (route.view === 'section' && route.mode === 'practice') {
      const sec = SECTIONS.get(route.sectionId);
      const hasPending = pendingQid && sec.questions.some((q) => q.id === pendingQid);
      if (!practice || practice.sectionId !== sec.id || hasPending) {
        startPractice(sec, hasPending ? pendingQid : null);
        pendingQid = null;
      }
    }
    renderAll();
    window.scrollTo(0, 0);
  }

  function goPractice(sec, qid) {
    pendingQid = qid || null;
    const target = sectionHash(sec, 'practice');
    if (location.hash === target) {
      const hasPending = pendingQid && sec.questions.some((q) => q.id === pendingQid);
      startPractice(sec, hasPending ? pendingQid : null);
      pendingQid = null;
      renderAll();
      window.scrollTo(0, 0);
    } else {
      location.hash = target;
    }
  }

  // ---------- Practice state ----------
  function startPractice(sec, jumpQid) {
    practice = {
      sectionId: sec.id,
      kp: 'all',
      order: sortQuestions(sec.questions),
      index: 0,
      selected: [],
      submitted: false,
      answers: {},
      results: {}
    };
    if (jumpQid) {
      const q = sec.questions.find((x) => x.id === jumpQid);
      if (q) {
        practice.kp = q.kp;
        practice.order = sortQuestions(sec.questions.filter((x) => x.kp === q.kp));
        practice.index = Math.max(0, practice.order.findIndex((x) => x.id === jumpQid));
        restoreQuestionState();
      }
    }
  }

  function restoreQuestionState() {
    const p = practice;
    if (!p || !p.order.length) return;
    const q = p.order[p.index];
    if (p.answers[q.id]) {
      p.selected = p.answers[q.id].slice();
      p.submitted = true;
    } else {
      p.selected = [];
      p.submitted = false;
    }
  }

  function goToQuestion(index) {
    const p = practice;
    if (!p || index < 0 || index >= p.order.length) return;
    p.index = index;
    restoreQuestionState();
  }

  function scrollToPracticeTop() {
    const anchor = document.querySelector('.section-header');
    if (anchor) {
      const top = anchor.getBoundingClientRect().top + window.scrollY - 8;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  // ---------- Rendering: shell ----------
  function initShell() {
    app.innerHTML = `
      <div class="sidebar" id="sidebar">
        <div class="side-inner" id="sidebarInner"></div>
      </div>
      <div class="backdrop" id="backdrop"></div>
      <main class="main">
        <header class="topbar">
          <button class="menu-btn" id="menuBtn" aria-label="打开导航">☰</button>
          <div class="topbar-title" id="topbarTitle">线性代数</div>
        </header>
        <div class="view" id="view"></div>
      </main>`;
    document.getElementById('menuBtn').addEventListener('click', () => {
      document.body.classList.toggle('sidebar-open');
    });
    document.getElementById('backdrop').addEventListener('click', () => {
      document.body.classList.remove('sidebar-open');
    });
    window.addEventListener('hashchange', onRoute);
    onRoute();
  }

  function sidebarHtml() {
    const st = stats();
    const activeSection = route && route.view === 'section' ? route.sectionId : null;
    let chapterHtml = '';

    DATA.chapters.forEach((ch) => {
      const done = ch.sections.filter((s) => progress.learned[s.id]).length;
      const links = ch.sections.map((sec) => {
        const isActive = activeSection === sec.id;
        const learned = !!progress.learned[sec.id];
        return `
          <a class="side-section ${isActive ? 'active' : ''}" href="${sectionHash(sec, 'learn')}">
            <span class="side-sec-num">§${sec.num}</span>
            <span class="side-sec-title">${escapeHtml(sec.title)}</span>
            <span class="side-sec-state ${learned ? 'done' : ''}">${learned ? '✓' : ''}</span>
          </a>`;
      }).join('');
      chapterHtml += `
        <div class="side-chapter">
          <div class="side-ch-title">
            <span class="side-ch-name">第${ch.num}章 ${escapeHtml(ch.title)}</span>
            <span class="side-ch-prog">${done}/${ch.sections.length}</span>
          </div>
          ${links}
        </div>`;
    });

    return `
      <div class="brand">
        <div class="brand-mark">LA</div>
        <div>
          <div class="brand-title">线性代数</div>
          <div class="brand-sub">同济 · 第六版</div>
        </div>
      </div>
      <nav class="side-nav">
        <a class="side-link ${route && route.view === 'home' ? 'active' : ''}" href="#/home">
          <span>学习首页</span>
        </a>
        <a class="side-link ${route && route.view === 'wrong' ? 'active' : ''}" href="#/wrong">
          <span>错题本</span>
          <span class="side-badge ${st.wrong ? 'warn' : ''}">${st.wrong}</span>
        </a>
      </nav>
      <div class="side-progress">
        <div class="side-progress-row">
          <span>学习进度</span>
          <strong>${st.learned}/${st.totalSections} 节</strong>
        </div>
        <div class="bar"><div class="bar-fill" style="width:${st.learnedPct}%"></div></div>
        <div class="side-progress-sub">已练 ${st.attempted}/${st.totalQuestions} 题 · 正确率 ${st.accuracy}%</div>
      </div>
      <div class="side-scroll">
        <div class="side-scroll-title">课程目录</div>
        ${chapterHtml}
      </div>`;
  }

  function renderAll() {
    const sideInner = document.getElementById('sidebarInner');
    const oldScrollEl = document.querySelector('.side-scroll');
    const oldTop = oldScrollEl ? oldScrollEl.scrollTop : 0;
    sideInner.innerHTML = sidebarHtml();
    sideInner.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => document.body.classList.remove('sidebar-open'));
    });
    const newScrollEl = document.querySelector('.side-scroll');
    if (newScrollEl) newScrollEl.scrollTop = oldTop;
    renderView(false);
  }

  function renderView(preserveScroll) {
    const view = document.getElementById('view');
    const y = window.scrollY;
    const topTitle = document.getElementById('topbarTitle');
    let html = '';

    if (route.view === 'home') {
      html = renderHome();
    } else if (route.view === 'wrong') {
      html = renderWrong();
    } else {
      const sec = SECTIONS.get(route.sectionId);
      if (!sec) {
        html = '<div class="fatal">未找到该小节。</div>';
      } else {
        html = renderSection(sec, route.mode);
      }
    }

    view.innerHTML = html;
    if (topTitle) {
      if (route.view === 'home') topTitle.textContent = '学习首页';
      else if (route.view === 'wrong') topTitle.textContent = '错题本';
      else {
        const sec = SECTIONS.get(route.sectionId);
        topTitle.textContent = sec ? ('§' + sec.num + ' ' + sec.title) : '线性代数';
      }
    }
    bindView();
    if (preserveScroll) window.scrollTo(0, y);
    typeset(view);
  }

  // ---------- Home ----------
  function renderHome() {
    const st = stats();
    const lastSec = progress.lastSection && SECTIONS.get(progress.lastSection);
    const firstSec = SECTION_LIST[0];
    const continueSec = lastSec || firstSec;
    const continueHash = continueSec ? sectionHash(continueSec, 'learn') : '#/home';

    const chapterCards = DATA.chapters.map((ch) => {
      const done = ch.sections.filter((s) => progress.learned[s.id]).length;
      const rows = ch.sections.map((sec) => {
        const learned = !!progress.learned[sec.id];
        const qCount = sec.questions.length;
        return `
          <a class="home-sec" href="${sectionHash(sec, 'learn')}">
            <span class="home-sec-num">§${sec.num}</span>
            <span class="home-sec-main">
              <span class="home-sec-title">${escapeHtml(sec.title)}</span>
              <span class="home-sec-meta">${sec.kps.length} 个知识点 · ${qCount} 道练习 · ${sec.hours}h</span>
            </span>
            <span class="home-sec-state ${learned ? 'done' : ''}">${learned ? '已学' : '开始'}</span>
          </a>`;
      }).join('');
      return `
        <section class="home-chapter card">
          <div class="home-ch-head">
            <div>
              <div class="home-ch-kicker">第 ${ch.num} 章</div>
              <h3>${escapeHtml(ch.title)}</h3>
            </div>
            <div class="home-ch-side">
              <span class="muted">${escapeHtml(ch.pages)} · 约 ${ch.hours}h</span>
              <span class="pill subtle">${done}/${ch.sections.length} 节已学</span>
            </div>
          </div>
          <div class="home-sec-list">${rows}</div>
        </section>`;
    }).join('');

    return `
      <div class="page home-page">
        <section class="hero">
          <div class="hero-kicker">线性代数 · 系统学习与刷题</div>
          <h1>${escapeHtml(DATA.meta.title)}</h1>
          <p class="hero-sub">${escapeHtml(DATA.meta.subtitle)}</p>
          <p class="hero-textbook">${escapeHtml(DATA.meta.textbook)}</p>
          <div class="hero-actions">
            <a class="btn primary" href="${continueHash}">${lastSec ? '继续学习' : '开始学习'}</a>
            <a class="btn ghost" href="#/wrong">错题本（${st.wrong}）</a>
          </div>
          <div class="hero-progress">
            <div class="hero-progress-label"><span>总体进度</span><strong>${st.learned}/${st.totalSections} 小节 · ${st.learnedPct}%</strong></div>
            <div class="bar big"><div class="bar-fill" style="width:${st.learnedPct}%"></div></div>
          </div>
        </section>

        <section class="stat-grid">
          <div class="stat-card">
            <div class="stat-label">已学小节</div>
            <div class="stat-value">${st.learned}<span class="stat-unit">/${st.totalSections}</span></div>
          </div>
          <div class="stat-card">
            <div class="stat-label">已练习题</div>
            <div class="stat-value">${st.attempted}<span class="stat-unit">/${st.totalQuestions}</span></div>
          </div>
          <div class="stat-card">
            <div class="stat-label">答题正确率</div>
            <div class="stat-value">${st.accuracy}<span class="stat-unit">%</span></div>
          </div>
          <div class="stat-card">
            <div class="stat-label">待消灭错题</div>
            <div class="stat-value">${st.wrong}</div>
          </div>
        </section>

        <section class="home-guide card">
          <h3>使用方式</h3>
          <ol class="guide-list">
            <li><strong>按节学习</strong>：每节先看知识点讲解，再标记「本节已学完」。</li>
            <li><strong>按知识点刷题</strong>：进入小节的「刷题」页，可按知识点筛选，提交后立即判分并查看解析。</li>
            <li><strong>错题回顾</strong>：答错的题自动进入错题本，重做正确后自动移出。</li>
            <li><strong>自由节奏</strong>：不绑定周数，建议每章结束做综合小测并整理笔记。</li>
          </ol>
        </section>

        <section class="home-chapters">
          <div class="section-heading-row">
            <h2>课程目录</h2>
            <span class="muted">共 ${st.totalSections} 节 · 约 ${DATA.meta.totalHours} 学时 · ${st.totalQuestions} 道练习</span>
          </div>
          <div class="home-chapter-grid">${chapterCards}</div>
          <div class="home-footer">
            <button class="btn ghost small danger" id="resetProgressBtn">重置全部学习进度</button>
          </div>
        </section>
      </div>`;
  }

  // ---------- Section ----------
  function renderSection(sec, mode) {
    const idx = SECTION_LIST.indexOf(sec);
    const prevSec = idx > 0 ? SECTION_LIST[idx - 1] : null;
    const nextSec = idx < SECTION_LIST.length - 1 ? SECTION_LIST[idx + 1] : null;
    const learned = !!progress.learned[sec.id];
    const qCount = sec.questions.length;
    const kpChips = sec.kps.map((k) => {
      const c = sec.questions.filter((q) => q.kp === k.idx).length;
      return `<a class="kp-link" href="#kp-${k.idx}" data-kp-jump="${k.idx}">
        <span class="kp-link-num">知识点 ${k.idx}</span>
        <span class="kp-link-title">${escapeHtml(k.title)}</span>
        <span class="kp-link-count">${c} 题</span>
      </a>`;
    }).join('');

    const tabs = `
      <div class="section-tabs">
        <a class="tab ${mode === 'learn' ? 'active' : ''}" href="${sectionHash(sec, 'learn')}">学习</a>
        <a class="tab ${mode === 'practice' ? 'active' : ''}" href="${sectionHash(sec, 'practice')}">刷题 <span class="tab-count">${qCount}</span></a>
      </div>`;

    let body = '';
    if (mode === 'practice') {
      body = renderPractice(sec);
    } else {
      body = `
        <div class="learn-layout">
          <article class="section-article card">
            ${sec.html}
          </article>
          <aside class="kp-side">
            <div class="kp-side-card">
              <div class="kp-side-title">本节知识点</div>
              <div class="kp-links">${kpChips || '<div class="muted">暂无知识点</div>'}</div>
              <a class="btn primary block" href="${sectionHash(sec, 'practice')}">去刷题（${qCount}）</a>
            </div>
          </aside>
        </div>
        <div class="section-footnav">
          ${prevSec ? `<a class="btn ghost" href="${sectionHash(prevSec, 'learn')}">← 上一节：§${prevSec.num} ${escapeHtml(prevSec.title)}</a>` : '<span></span>'}
          ${nextSec ? `<a class="btn ghost" href="${sectionHash(nextSec, 'learn')}">下一节：§${nextSec.num} ${escapeHtml(nextSec.title)} →</a>` : '<span></span>'}
        </div>`;
    }

    return `
      <div class="page section-page">
        <div class="section-header">
          <div class="breadcrumb"><a href="#/home">首页</a><span>/</span><span>第${sec.chapterNum}章 ${escapeHtml(sec.chapterTitle)}</span><span>/</span><span>§${sec.num}</span></div>
          <div class="section-title-row">
            <div>
              <h1 class="section-title">§${sec.num} ${escapeHtml(sec.title)}</h1>
              <div class="section-meta">
                <span class="pill">${escapeHtml(sec.pages)}</span>
                <span class="pill subtle">约 ${sec.hours} 学时</span>
                <span class="pill subtle">${sec.kps.length} 个知识点</span>
                <span class="pill subtle">${qCount} 道练习</span>
              </div>
            </div>
            <button class="btn ${learned ? 'success' : 'ghost'} learn-toggle" data-toggle-learn="${sec.id}">
              ${learned ? '✓ 本节已学完' : '标记本节已学完'}
            </button>
          </div>
          ${tabs}
        </div>
        ${body}
      </div>`;
  }

  // ---------- Practice rendering ----------
  function renderPractice(sec) {
    const p = practice;
    if (!sec.questions.length) {
      return `<div class="card empty">本节题库正在补充中，先去学习知识点吧。<div style="margin-top:12px"><a class="btn primary" href="${sectionHash(sec, 'learn')}">返回学习</a></div></div>`;
    }
    if (!p || p.sectionId !== sec.id || !p.order.length) {
      startPractice(sec, null);
    }
    const cur = practice;
    const q = cur.order[cur.index];
    const kpTitle = (sec.kps.find((k) => k.idx === q.kp) || {}).title || ('知识点 ' + q.kp);
    const answeredSession = Object.keys(cur.results).length;
    const correctSession = Object.values(cur.results).filter(Boolean).length;

    const chips = [`<button type="button" class="kp-chip ${cur.kp === 'all' ? 'active' : ''}" data-kp="all">全部 <span class="chip-count">${sec.questions.length}</span></button>`];
    sec.kps.forEach((k) => {
      const c = sec.questions.filter((x) => x.kp === k.idx).length;
      chips.push(`<button type="button" class="kp-chip ${cur.kp === k.idx ? 'active' : ''}" data-kp="${k.idx}">知识点 ${k.idx}｜${escapeHtml(k.title)} <span class="chip-count">${c}</span></button>`);
    });

    const dots = cur.order.map((qq, i) => {
      let cls = '';
      if (i === cur.index) cls += ' current';
      if (cur.results[qq.id] === true) cls += ' correct';
      else if (cur.results[qq.id] === false) cls += ' wrong';
      return `<button type="button" class="qdot${cls}" data-jump="${i}" aria-label="第 ${i + 1} 题">${i + 1}</button>`;
    }).join('');

    const allDoneInGroup = cur.order.every((qq) => cur.results[qq.id] !== undefined);

    const bodyHtml = q.type === 'fill' ? renderFill(q, cur) : renderOptions(q, cur);
    const feedbackHtml = cur.submitted ? renderFeedback(q, cur) : '';

    let actionHtml = '';
    const isLast = cur.index === cur.order.length - 1;
    if (cur.submitted) {
      actionHtml = `
        <button type="button" class="btn ghost" id="prevBtn" ${cur.index === 0 ? 'disabled' : ''}>上一题</button>
        <button type="button" class="btn primary" id="nextBtn">${isLast ? '完成本组' : '下一题'}</button>`;
    } else {
      const canSubmit = q.type === 'fill' ? true : cur.selected.length > 0;
      actionHtml = `
        <button type="button" class="btn ghost" id="prevBtn" ${cur.index === 0 ? 'disabled' : ''}>上一题</button>
        <button type="button" class="btn primary" id="submitBtn" ${canSubmit ? '' : 'disabled'}>提交答案</button>`;
    }

    const summaryHtml = allDoneInGroup ? `
      <div class="card practice-summary" id="practiceSummary">
        <div class="summary-icon">${correctSession === cur.order.length ? '🎉' : '📘'}</div>
        <div class="summary-main">
          <h3>本组练习完成</h3>
          <p>共 ${cur.order.length} 题，答对 <strong>${correctSession}</strong> 题，正确率 <strong>${Math.round((correctSession / cur.order.length) * 100)}%</strong>。</p>
          <div class="summary-actions">
            <button type="button" class="btn ghost" id="redoGroupBtn">重做本组</button>
            <button type="button" class="btn ghost" id="goLearnBtn">回看本节知识点</button>
          </div>
        </div>
      </div>` : '';

    return `
      <div class="practice-wrap">
        <div class="kp-chips">${chips.join('')}</div>
        <div class="practice-bar">
          <div class="pbar-info">第 <strong>${cur.index + 1}</strong> / ${cur.order.length} 题 <span class="sep">·</span> 本次已答 ${answeredSession} 题，答对 ${correctSession} 题</div>
          <div class="pbar-actions">
            <button type="button" class="btn ghost small" id="shuffleBtn">打乱顺序</button>
            <button type="button" class="btn ghost small" id="resetPracticeBtn">重置本节练习</button>
          </div>
        </div>
        <div class="dots">${dots}</div>
        <article class="card q-card">
          <div class="q-meta">
            <span class="pill">知识点 ${q.kp} · ${escapeHtml(kpTitle)}</span>
            <span class="pill subtle">${TYPE_LABEL[q.type] || '题目'}</span>
            <span class="stars" title="难度 ${q.difficulty || 1}">${'★'.repeat(q.difficulty || 1)}${'☆'.repeat(Math.max(0, 3 - (q.difficulty || 1)))}</span>
          </div>
          <div class="q-stem">${rich(q.stem)}</div>
          <div class="q-body" id="qBody">${bodyHtml}</div>
          ${feedbackHtml}
          <div class="q-actions">${actionHtml}</div>
        </article>
        ${summaryHtml}
        <p class="practice-hint">提示：选择题点击选项后提交；多选题可选多项；填空题输入答案后按回车或点击「提交答案」。</p>
      </div>`;
  }

  function renderOptions(q, p) {
    const ans = new Set(q.answer.map(Number));
    const multi = q.type === 'multi';
    return `<div class="options" role="group">` + q.options.map((opt, i) => {
      const selected = p.selected.includes(i);
      let cls = 'option';
      if (p.submitted) {
        if (ans.has(i)) cls += ' correct';
        else if (selected) cls += ' wrong';
      } else if (selected) {
        cls += ' selected';
      }
      return `<button type="button" class="${cls}" data-opt="${i}" ${p.submitted ? 'disabled' : ''}>
        <span class="opt-key">${OPTION_KEYS[i] || (i + 1)}</span>
        <span class="opt-text">${rich(opt)}</span>
        ${multi && !p.submitted ? `<span class="opt-checkbox ${selected ? 'on' : ''}"></span>` : ''}
      </button>`;
    }).join('') + `</div>`;
  }

  function renderFill(q, p) {
    if (p.submitted) {
      const ok = p.results[q.id];
      return `<div class="fill-row">
        <input class="fill-input ${ok ? 'correct' : 'wrong'}" value="${escapeHtml(p.selected[0] || '')}" disabled>
        <span class="fill-mark ${ok ? 'ok' : 'bad'}">${ok ? '✓ 正确' : '✗ 错误'}</span>
      </div>`;
    }
    return `<div class="fill-row">
      <input class="fill-input" id="fillInput" type="text" autocomplete="off" placeholder="输入答案（数值、表达式或向量，如 -1、(1,2)）" value="${escapeHtml(p.selected[0] || '')}">
    </div>`;
  }

  function renderFeedback(q, p) {
    const ok = p.results[q.id];
    let answerText = '';
    if (q.type === 'fill') {
      answerText = q.answer.join(' / ');
    } else {
      answerText = q.answer.map((i) => OPTION_KEYS[i] || String(Number(i) + 1)).join('、');
    }
    const showAnswer = !ok || q.type === 'fill';
    return `<div class="feedback ${ok ? 'ok' : 'bad'}">
      <div class="feedback-head">
        <span>${ok ? '✓ 回答正确' : '✗ 回答错误'}</span>
        ${showAnswer ? `<span class="ans-label">参考答案：${escapeHtml(answerText)}</span>` : ''}
      </div>
      <div class="feedback-body"><strong>解析：</strong>${rich(q.explanation || '')}</div>
    </div>`;
  }

  // ---------- Wrong book ----------
  function renderWrong() {
    const wrongIds = Object.keys(progress.wrong).filter((id) => Q_BY_ID.has(id));
    if (!wrongIds.length) {
      return `<div class="page">
        <div class="page-head">
          <h1>错题本</h1>
          <p class="muted">答错的题目会自动出现在这里；答对后自动移出。</p>
        </div>
        <div class="card empty">
          <div class="empty-icon">✓</div>
          <h3>暂时没有错题</h3>
          <p class="muted">去做几道练习题吧。</p>
          <a class="btn primary" href="#/home">返回首页</a>
        </div>
      </div>`;
    }
    const groups = SECTION_LIST.map((sec) => {
      const qs = sec.questions.filter((q) => progress.wrong[q.id]);
      if (!qs.length) return '';
      const items = qs.map((q) => {
        const kpTitle = (sec.kps.find((k) => k.idx === q.kp) || {}).title || ('知识点 ' + q.kp);
        let answerText;
        if (q.type === 'fill') answerText = q.answer.join(' / ');
        else answerText = q.answer.map((i) => OPTION_KEYS[i]).join('、');
        return `<article class="wrong-item card">
          <div class="q-meta">
            <span class="pill">§${sec.num} ${escapeHtml(sec.title)}</span>
            <span class="pill subtle">知识点 ${q.kp} · ${escapeHtml(kpTitle)}</span>
            <span class="pill subtle">${TYPE_LABEL[q.type] || '题目'}</span>
          </div>
          <div class="q-stem">${rich(q.stem)}</div>
          ${q.type === 'fill' ? '' : `<div class="wrong-options">${q.options.map((opt, i) => `<div class="wrong-opt ${q.answer.includes(i) ? 'correct' : ''}"><span class="opt-key">${OPTION_KEYS[i]}</span>${rich(opt)}</div>`).join('')}</div>`}
          <div class="feedback ok"><div class="feedback-head"><span>参考答案：${escapeHtml(answerText)}</span></div><div class="feedback-body"><strong>解析：</strong>${rich(q.explanation || '')}</div></div>
          <div class="wrong-actions">
            <button type="button" class="btn primary small" data-wrong-redo="${q.id}">去重做</button>
            <button type="button" class="btn ghost small" data-wrong-remove="${q.id}">移出错题本</button>
          </div>
        </article>`;
      }).join('');
      return `<section class="wrong-group">
        <h2 class="wrong-group-title">第${sec.chapterNum}章 §${sec.num} ${escapeHtml(sec.title)} <span class="muted">(${qs.length})</span></h2>
        <div class="wrong-list">${items}</div>
      </section>`;
    }).join('');
    return `<div class="page">
      <div class="page-head">
        <h1>错题本 <span class="count-pill">${wrongIds.length}</span></h1>
        <p class="muted">答错的题目会自动出现在这里；答对后自动移出。也可手动移出。</p>
      </div>
      ${groups}
    </div>`;
  }

  // ---------- Event binding ----------
  function bindView() {
    // Toggle learned
    document.querySelectorAll('[data-toggle-learn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-toggle-learn');
        if (progress.learned[id]) {
          delete progress.learned[id];
          toast('已取消「已学完」标记');
        } else {
          progress.learned[id] = Date.now();
          toast('已标记本节学完');
        }
        saveProgress();
        renderAll();
      });
    });

    // KP anchor links in learn view (smooth scroll)
    document.querySelectorAll('[data-kp-jump]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('data-kp-jump');
        const target = document.getElementById('kp-' + id);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Home reset
    const resetBtn = document.getElementById('resetProgressBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (window.confirm('确定要清空全部学习进度、答题记录与错题本吗？此操作不可恢复。')) {
          progress = defaultProgress();
          saveProgress();
          practice = null;
          pendingQid = null;
          renderAll();
          toast('已重置全部进度');
        }
      });
    }

    // Wrong book buttons
    document.querySelectorAll('[data-wrong-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.getAttribute('data-wrong-remove');
        delete progress.wrong[qid];
        saveProgress();
        renderAll();
        toast('已移出错题本');
      });
    });
    document.querySelectorAll('[data-wrong-redo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.getAttribute('data-wrong-redo');
        const q = Q_BY_ID.get(qid);
        if (!q) return;
        const sec = SECTIONS.get(q.sectionId);
        if (sec) goPractice(sec, qid);
      });
    });

    if (route.view === 'section' && route.mode === 'practice') {
      const sec = SECTIONS.get(route.sectionId);
      if (sec) bindPractice(sec);
    }
  }

  function submitCurrent(sec) {
    const p = practice;
    if (!p || p.submitted) return;
    const q = p.order[p.index];
    if (q.type === 'fill') {
      const input = document.getElementById('fillInput');
      const value = input ? input.value : (p.selected[0] || '');
      if (!String(value).trim()) {
        toast('请先填写答案');
        return;
      }
      p.selected = [value];
    } else if (!p.selected.length) {
      toast('请先选择答案');
      return;
    }

    let correct;
    if (q.type === 'fill') {
      correct = q.answer.some((a) => normalizeAnswer(a) === normalizeAnswer(p.selected[0]));
    } else {
      const a = q.answer.map(Number).sort((x, y) => x - y).join(',');
      const b = p.selected.map(Number).sort((x, y) => x - y).join(',');
      correct = a === b;
    }

    p.submitted = true;
    p.results[q.id] = correct;
    p.answers[q.id] = p.selected.slice();

    progress.attempts[q.id] = {
      correct: correct,
      answer: p.selected.slice(),
      ts: Date.now()
    };
    if (correct) {
      delete progress.wrong[q.id];
    } else {
      progress.wrong[q.id] = Date.now();
    }
    progress.lastSection = sec.id;
    saveProgress();
    renderView(true);
    typeset(document.getElementById('view'));
  }

  function bindPractice(sec) {
    const p = practice;
    if (!p) return;
    const view = document.getElementById('view');
    const q = p.order[p.index];

    view.querySelectorAll('.kp-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const raw = btn.getAttribute('data-kp');
        const kp = raw === 'all' ? 'all' : Number(raw);
        if (p.kp === kp) return;
        p.kp = kp;
        p.order = sortQuestions(sec.questions.filter((x) => kp === 'all' || x.kp === kp));
        p.index = 0;
        p.selected = [];
        p.submitted = false;
        restoreQuestionState();
        renderView(false);
        scrollToPracticeTop();
      });
    });

    view.querySelectorAll('.option').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (p.submitted) return;
        const i = Number(btn.getAttribute('data-opt'));
        if (q.type === 'multi') {
          if (p.selected.includes(i)) p.selected = p.selected.filter((x) => x !== i);
          else p.selected.push(i);
        } else {
          p.selected = [i];
        }
        renderView(true);
      });
    });

    const fillInput = document.getElementById('fillInput');
    if (fillInput) {
      fillInput.addEventListener('input', () => { p.selected = [fillInput.value]; });
      fillInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitCurrent(sec);
        }
      });
    }

    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => submitCurrent(sec));
    }

    const prevBtn = document.getElementById('prevBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goToQuestion(p.index - 1);
        renderView(false);
        scrollToPracticeTop();
      });
    }

    const nextBtn = document.getElementById('nextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (p.index < p.order.length - 1) {
          goToQuestion(p.index + 1);
          renderView(false);
          scrollToPracticeTop();
        } else {
          const firstUnanswered = p.order.findIndex((qq) => p.results[qq.id] === undefined);
          if (firstUnanswered >= 0) {
            goToQuestion(firstUnanswered);
            renderView(false);
            scrollToPracticeTop();
          } else {
            const summary = document.getElementById('practiceSummary');
            if (summary) summary.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      });
    }

    view.querySelectorAll('.qdot').forEach((dot) => {
      dot.addEventListener('click', () => {
        goToQuestion(Number(dot.getAttribute('data-jump')));
        renderView(false);
        scrollToPracticeTop();
      });
    });

    const shuffleBtn = document.getElementById('shuffleBtn');
    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', () => {
        p.order = shuffle(p.order);
        p.index = 0;
        restoreQuestionState();
        renderView(false);
        scrollToPracticeTop();
      });
    }

    const resetPracticeBtn = document.getElementById('resetPracticeBtn');
    if (resetPracticeBtn) {
      resetPracticeBtn.addEventListener('click', () => {
        startPractice(sec, null);
        renderView(false);
        scrollToPracticeTop();
        toast('已重置本节本次练习（全局学习记录保留）');
      });
    }

    const redoGroupBtn = document.getElementById('redoGroupBtn');
    if (redoGroupBtn) {
      redoGroupBtn.addEventListener('click', () => {
        p.order.forEach((qq) => {
          delete p.answers[qq.id];
          delete p.results[qq.id];
        });
        p.index = 0;
        p.selected = [];
        p.submitted = false;
        renderView(false);
        scrollToPracticeTop();
      });
    }

    const goLearnBtn = document.getElementById('goLearnBtn');
    if (goLearnBtn) {
      goLearnBtn.addEventListener('click', () => {
        location.hash = sectionHash(sec, 'learn');
      });
    }
  }

  initShell();
})();
