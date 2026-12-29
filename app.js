/* 高等数学（2026秋）期末刷题 —— 渲染 / 判题 / 本地进度 / 续刷存档 */
(function () {
  'use strict';
  const QB = (window.QB || []).slice();
  const LS = 'gaoshu-quiz-v1';
  const SAVE = 'gaoshu-quiz-session-v1';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  const state = {
    mode: 'all',        // all | lianxi | outline | exam | wrong | fav
    ch: '',
    type: '',
    order: QB.map(q => q.id),
    pos: 0,
    shuffled: false,
    progress: loadProgress()
  };

  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(LS) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveProgress() {
    try { localStorage.setItem(LS, JSON.stringify(state.progress)); } catch (e) {}
  }
  function loadSession() {
    try { return JSON.parse(localStorage.getItem(SAVE) || 'null'); } catch (e) { return null; }
  }
  function saveSession() {
    try {
      localStorage.setItem(SAVE, JSON.stringify({
        mode: state.mode, ch: state.ch, type: state.type,
        order: state.order, pos: state.pos, shuffled: state.shuffled,
        ts: Date.now()
      }));
    } catch (e) {}
  }

  const byId = new Map(QB.map(q => [q.id, q]));
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  // ---------- 筛选 ----------
  function filtered() {
    const ids = state.order.map(id => byId.get(id)).filter(Boolean);
    return ids.filter(q => {
      if (state.mode === 'lianxi' && q.src !== '综合练习') return false;
      if (state.mode === 'outline' && q.src !== '期末复习提纲') return false;
      if (state.mode === 'exam' && q.src !== '去年期末试卷') return false;
      if (state.mode === 'wrong' && state.progress[q.id]?.status !== 'bad') return false;
      if (state.mode === 'fav' && !state.progress[q.id]?.fav) return false;
      if (state.ch && chapterKey(q) !== state.ch) return false;
      if (state.type && q.type !== state.type) return false;
      return true;
    });
  }
  function chapterKey(q) {
    if (q.src === '去年期末试卷') return 'exam';
    return q.ch != null ? String(q.ch) : 'lianxi';
  }
  function currentList() { return filtered(); }
  function currentQ() {
    const list = currentList();
    if (!list.length) return null;
    if (state.pos >= list.length) state.pos = list.length - 1;
    if (state.pos < 0) state.pos = 0;
    return list[state.pos];
  }

  // ---------- KaTeX ----------
  function tex(src, display) {
    if (window.katex) {
      try {
        return window.katex.renderToString(src, {
          displayMode: !!display, throwOnError: false, strict: 'ignore', trust: false,
          macros: { '\\dd': '\\mathrm{d}', '\\R': '\\mathbb{R}' }
        });
      } catch (e) { /* fallback */ }
    }
    return escapeHtml(src);
  }

  function rich(text) {
    if (text == null) return '';
    const s = String(text);
    let out = '', i = 0;
    while (i < s.length) {
      const a = s.indexOf('$', i);
      if (a < 0) { out += escapeHtml(s.slice(i)); break; }
      out += escapeHtml(s.slice(i, a));
      let b = a + 1, found = -1;
      while (b < s.length) {
        if (s[b] === '$' && s[b - 1] !== '\\') { found = b; break; }
        b++;
      }
      if (found < 0) { out += escapeHtml(s.slice(a)); break; }
      const body = s.slice(a + 1, found);
      out += `<span class="math">${tex(body, false)}</span>`;
      i = found + 1;
    }
    return out;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // ---------- 判题 ----------
  function normalize(s) {
    let t = String(s ?? '').trim();
    t = t.replace(/^\\\(|\\\)$/g, '').replace(/^\$+|\$+$/g, '').trim();
    t = t.replace(/\\left|\\right|\\,|\\;|\\!|\\quad|\\qquad|\\displaystyle/g, '');
    t = t.replace(/\\dfrac|\\tfrac/g, '\\frac');
    t = t.replace(/\\cdot|\\times/g, '*');
    t = t.replace(/\\pi/g, 'pi').replace(/\\ln/g, 'ln').replace(/\\sin/g, 'sin').replace(/\\cos/g, 'cos').replace(/\\tan/g, 'tan').replace(/\\arctan/g, 'arctan').replace(/\\arcsin/g, 'arcsin');
    t = t.replace(/\\sqrt\s*\{([^{}]*)\}/g, 'sqrt($1)').replace(/\\sqrt\s*(\d+)/g, 'sqrt($1)');
    t = t.replace(/\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '($1)/($2)');
    t = t.replace(/[{}]/g, '');
    t = t.replace(/[−–—]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/');
    t = t.replace(/（/g, '(').replace(/）/g, ')').replace(/，/g, ',').replace(/；/g, ';').replace(/＝/g, '=');
    t = t.replace(/²/g, '^2').replace(/³/g, '^3').replace(/π/g, 'pi').replace(/√/g, 'sqrt');
    t = t.replace(/\s+/g, '').toLowerCase();
    return t;
  }

  // 数值等价：只对纯数字/四则/幂/根号/π 的表达式求值
  function evalNum(s) {
    let t = normalize(s);
    if (!/^[0-9e+\-*/().^]+$/i.test(t.replace(/sqrt/g, '').replace(/pi/g, ''))) return null;
    t = t.replace(/\^/g, '**').replace(/sqrt\(/g, 'Math.sqrt(').replace(/\bpi\b/g, 'Math.PI');
    try {
      const v = Function('"use strict";return (' + t + ')')();
      return Number.isFinite(v) ? v : null;
    } catch (e) { return null; }
  }

  function sameAnswer(q, input) {
    const got = normalize(input);
    if (!got) return false;
    const list = (q.accept && q.accept.length ? q.accept : [q.answer]).map(normalize);
    if (list.includes(got)) return true;
    const v1 = evalNum(input);
    if (v1 !== null) {
      for (const a of (q.accept && q.accept.length ? q.accept : [q.answer])) {
        const v2 = evalNum(a);
        if (v2 !== null && Math.abs(v1 - v2) <= 1e-6 * Math.max(1, Math.abs(v2))) return true;
      }
    }
    return false;
  }

  // ---------- 渲染 ----------
  const TYPE_LABEL = { choice: '选择题', fill: '填空题', calc: '计算题', proof: '证明题' };

  let lastRenderedId = null;
  function render(dir) {
    const list = currentList();
    const q = currentQ();
    renderStats();
    renderChips();
    renderSheet(list);
    const qbody = $('#qbody'), empty = $('#emptyBox');
    if (!q) {
      qbody.innerHTML = '';
      empty.style.display = '';
      $('#posInfo').textContent = '';
      $('#pbar').style.width = '0';
      $('#prevBtn').disabled = $('#nextBtn').disabled = true;
      lastRenderedId = null;
      saveSession();
      return;
    }
    empty.style.display = 'none';
    $('#prevBtn').disabled = state.pos <= 0;
    $('#nextBtn').disabled = state.pos >= list.length - 1;

    const p = state.progress[q.id] || {};
    const answered = p.status === 'ok' || p.status === 'bad';

    let html = '';
    html += `<div class="qhead">
      <span class="qno">${escapeHtml(q.id.toUpperCase())}</span>
      <span class="pill src">${escapeHtml(q.src || '题库')}</span>
      ${q.chapter && q.src !== '去年期末试卷' ? `<span class="pill topic">${escapeHtml(q.chapter)}</span>` : ''}
      ${q.sec ? `<span class="pill ${q.src === '去年期末试卷' ? 'exam' : 'src'}">${escapeHtml(q.sec)}</span>` : ''}
      <span class="pill">${TYPE_LABEL[q.type] || q.type}</span>
      ${q.no ? `<span class="muted">原题号 ${escapeHtml(q.no)}</span>` : ''}
      ${q.topic ? `<span class="pill topic">${escapeHtml(q.topic)}</span>` : ''}
      ${q.diff ? `<span class="muted" title="难度（1–3 星）">${'★'.repeat(q.diff)}${'☆'.repeat(Math.max(0, 3 - q.diff))}</span>` : ''}
    </div>`;
    html += `<div class="stem">${rich(q.stem)}</div>`;

    if (q.type === 'choice') {
      html += '<div class="opts">';
      (q.options || []).forEach((o, i) => {
        const L = LETTERS[i];
        let cls = 'opt';
        if (answered || p.revealed) {
          if (L === q.answer) cls += ' right';
          else if (L === p.pick) cls += ' wrong';
          else cls += ' dim';
        } else if (p.pick === L) cls += ' sel';
        html += `<div class="${cls}" data-k="${L}" role="button" tabindex="0"><span class="k">${L}</span><span class="v">${rich(o)}</span></div>`;
      });
      html += '</div>';
      if (!answered && !p.revealed) {
        html += `<div class="qactions"><button class="btn ghost" data-act="reveal">显示答案</button></div>`;
      }
    } else if (q.type === 'fill') {
      html += `<div class="fillbox">
        <input id="fillInput" type="text" autocomplete="off" spellcheck="false" enterkeyhint="done"
          placeholder="输入答案（如 1/2、sqrt(2)、x^2、arctan x+C）"
          value="${escapeHtml(p.val ?? '')}" ${answered || p.revealed ? 'disabled' : ''}>
        <div class="hintline">输入后按 Enter 或点「提交答案」判题；不会做可直接点「显示答案」。</div>
        ${(!answered && !p.revealed) ? `<div class="qactions">
          <button class="btn primary" data-act="submit">提交答案</button>
          <button class="btn" data-act="reveal">显示答案</button>
        </div>` : ''}
      </div>`;
    } else {
      html += `<div class="fillbox">
        <div class="hintline">在草稿纸上推演，再点下方按钮核对答案与解析。</div>
        ${(!answered && !p.revealed) ? `<div class="qactions"><button class="btn primary" data-act="reveal">显示答案</button></div>` : ''}
      </div>`;
    }

    if (answered || p.revealed) html += renderAnswer(q, p);

    qbody.innerHTML = html;
    bindQEvents(q, answered);

    // 切题动画（只在题目变化时触发）
    if (lastRenderedId !== q.id) {
      qbody.classList.remove('q-in-left', 'q-in-right');
      void qbody.offsetWidth;
      if (dir === 'next') qbody.classList.add('q-in-right');
      else if (dir === 'prev') qbody.classList.add('q-in-left');
      lastRenderedId = q.id;
    }

    $('#posInfo').textContent = `第 ${state.pos + 1} / ${list.length} 题 · 题库共 ${QB.length} 题${state.shuffled ? ' · 已打乱' : ''}`;
    $('#pbar').style.width = list.length ? ((state.pos + 1) / list.length * 100).toFixed(1) + '%' : '0';
    $('#favBtn').textContent = p.fav ? '★ 已收藏' : '☆ 收藏';
    $('#favBtn').classList.toggle('primary', !!p.fav);
    const sb = $('#shuffleBtn');
    if (sb) {
      sb.textContent = state.shuffled ? '恢复顺序' : '随机打乱';
      sb.title = state.shuffled ? '恢复原来的题目顺序' : '随机打乱题目顺序';
      sb.classList.toggle('primary', state.shuffled);
    }
    saveSession();
  }

  function renderAnswer(q, p) {
    const st = p.status;
    let h = '<div class="answer">';
    if (st === 'ok' || st === 'bad') {
      h += `<div class="selfgrade" style="margin:0 0 12px">
        <span class="done ${st}">${st === 'ok' ? '✔ 答对了' : '✘ 答错了'}</span>
        <span class="muted">${st === 'bad' ? '已记入错题本' : '已记入答题卡'}</span>
        <span style="flex:1"></span>
        <button class="btn small" data-act="redo">重做本题</button>
      </div>`;
    } else if (p.revealed) {
      h += `<div class="selfgrade" style="margin:0 0 12px">
        <span class="muted">已显示答案</span>
        <span style="flex:1"></span>
        <button class="btn small" data-act="redo">重新作答</button>
      </div>`;
    }
    h += `<div class="ansbox"><div class="lbl">参考答案</div><div class="body">${rich(q.answer)}</div></div>`;
    if (q.analysis && q.analysis.length) {
      h += '<ol class="steps">' + q.analysis.map(a => `<li>${rich(a)}</li>`).join('') + '</ol>';
    }
    if ((q.type === 'calc' || q.type === 'proof') && st !== 'ok' && st !== 'bad') {
      h += `<div class="selfgrade">
        <span>对照参考答案自评：</span>
        <button class="btn small ok" data-act="grade" data-v="ok">我做对了</button>
        <button class="btn small no" data-act="grade" data-v="bad">我做错了</button>
      </div>`;
    }
    h += '</div>';
    return h;
  }

  function bindQEvents(q, answered) {
    $$('.opt', $('#qbody')).forEach(el => {
      el.addEventListener('click', () => {
        if (state.progress[q.id]?.status || state.progress[q.id]?.revealed) return;
        const k = el.dataset.k;
        state.progress[q.id] = { ...(state.progress[q.id] || {}), pick: k, status: k === q.answer ? 'ok' : 'bad', ts: Date.now() };
        saveProgress(); render();
        toast(k === q.answer ? '答对了 ✔' : '答错了，看看解析吧');
      });
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } });
    });

    const inp = $('#fillInput');
    if (inp) {
      inp.addEventListener('keydown', e => {
        if (e.key === 'Enter') { e.preventDefault(); submitFill(q, inp.value); }
      });
      inp.addEventListener('change', () => {
        state.progress[q.id] = { ...(state.progress[q.id] || {}), val: inp.value };
        saveProgress();
      });
    }

    $$('[data-act]', $('#qbody')).forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const act = btn.dataset.act;
        if (act === 'submit') {
          const fi = $('#fillInput');
          if (fi) submitFill(q, fi.value);
        } else if (act === 'reveal') {
          state.progress[q.id] = { ...(state.progress[q.id] || {}), revealed: true };
          saveProgress(); render();
          toast('已显示答案与解析');
        } else if (act === 'grade') {
          state.progress[q.id] = { ...(state.progress[q.id] || {}), status: btn.dataset.v, ts: Date.now() };
          saveProgress(); render();
        } else if (act === 'redo') {
          const p = state.progress[q.id] || {};
          delete p.status; delete p.pick; delete p.val; delete p.revealed;
          state.progress[q.id] = p; saveProgress(); render();
          const fi = $('#fillInput'); if (fi) fi.focus();
        }
      });
    });
  }

  function submitFill(q, value) {
    const ok = sameAnswer(q, value);
    state.progress[q.id] = { ...(state.progress[q.id] || {}), val: value, status: ok ? 'ok' : 'bad', ts: Date.now() };
    saveProgress(); render();
    toast(ok ? '答对了 ✔' : '答错了，看看解析吧');
  }

  // ---------- 统计 / 侧栏 ----------
  function renderStats() {
    let done = 0, ok = 0, bad = 0;
    Object.values(state.progress).forEach(p => {
      if (p.status === 'ok' || p.status === 'bad') done++;
      if (p.status === 'ok') ok++;
      if (p.status === 'bad') bad++;
    });
    $('#sTotal').textContent = QB.length;
    $('#sDone').textContent = done;
    $('#sOk').textContent = ok;
    $('#sWrong').textContent = bad;
  }

  function chapters() {
    const map = new Map();
    const order = { lianxi: 0, 5: 5, 6: 6, 7: 7, 8: 8, 9: 9, exam: 10 };
    QB.forEach(q => {
      const key = chapterKey(q);
      if (!map.has(key)) {
        let label = q.chapter || '综合练习';
        if (key === 'exam') label = '去年期末试卷（2025-2026）';
        map.set(key, { key, label, n: 0 });
      }
      map.get(key).n++;
    });
    return [...map.values()].sort((a, b) => (order[a.key] ?? 99) - (order[b.key] ?? 99));
  }

  function renderChips() {
    const box = $('#chChips');
    const cs = chapters();
    let html = `<button class="chip ${state.ch === '' ? 'on' : ''}" data-ch="">全部<span class="n">${QB.length}</span></button>`;
    cs.forEach(c => {
      const short = c.label.replace(/（.*）/, '').replace(/^第.+?章\s*/, m => m.trim());
      html += `<button class="chip ${state.ch === c.key ? 'on' : ''}" data-ch="${escapeHtml(c.key)}">${escapeHtml(short)}<span class="n">${c.n}</span></button>`;
    });
    box.innerHTML = html;
    $$('.chip', box).forEach(b => b.addEventListener('click', () => {
      state.ch = b.dataset.ch; state.pos = 0; render();
      const sel = $('#chSel'); if (sel) sel.value = state.ch;
    }));
  }

  function renderSheet(list) {
    const box = $('#sheet');
    if (!list.length) { box.innerHTML = '<div class="muted">（无题目）</div>'; $('#sheetInfo').textContent = ''; return; }
    let html = '';
    list.forEach((q, i) => {
      const p = state.progress[q.id] || {};
      let cls = 'cell';
      if (p.status === 'ok') cls += ' ok';
      else if (p.status === 'bad') cls += ' bad';
      if (p.fav) cls += ' flag';
      if (i === state.pos) cls += ' cur';
      html += `<button class="${cls}" data-i="${i}" title="${escapeHtml(q.id)} ${escapeHtml(q.topic || '')}">${i + 1}</button>`;
    });
    box.innerHTML = html;
    $('#sheetInfo').textContent = `当前 ${list.length} 题`;
    $$('.cell', box).forEach(b => b.addEventListener('click', () => {
      state.pos = Number(b.dataset.i); render();
    }));
  }

  // ---------- 翻页 ----------
  function go(delta) {
    const list = currentList();
    const np = state.pos + delta;
    if (np < 0 || np >= list.length) return;
    state.pos = np;
    render(delta > 0 ? 'next' : 'prev');
    const qc = $('#qcard');
    if (qc && qc.getBoundingClientRect().top < 0) qc.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ---------- 全局事件 ----------
  function bindGlobal() {
    $$('#modeTabs .tab').forEach(t => t.addEventListener('click', () => {
      $$('#modeTabs .tab').forEach(x => x.classList.remove('on'));
      t.classList.add('on');
      state.mode = t.dataset.mode; state.pos = 0; render();
    }));
    const chSel = $('#chSel');
    chSel.innerHTML = '<option value="">全部章节</option>' + chapters().map(c => `<option value="${escapeHtml(c.key)}">${escapeHtml(c.label)}（${c.n}）</option>`).join('');
    chSel.addEventListener('change', () => { state.ch = chSel.value; state.pos = 0; render(); });
    const typeSel = $('#typeSel');
    typeSel.addEventListener('change', () => { state.type = typeSel.value; state.pos = 0; render(); });

    $('#prevBtn').addEventListener('click', () => go(-1));
    $('#nextBtn').addEventListener('click', () => go(1));
    $('#favBtn').addEventListener('click', toggleFav);

    $('#shuffleBtn').addEventListener('click', () => {
      if (state.shuffled) {
        // 恢复自然顺序：尽量停在当前正在做的题上（仅限当前筛选内）
        const curId = currentQ()?.id;
        state.order = QB.map(q => q.id);
        state.shuffled = false;
        if (curId) {
          const list = currentList();
          const idx = list.findIndex(q => q.id === curId);
          state.pos = idx >= 0 ? idx : 0;
        } else state.pos = 0;
        render(); toast('已恢复原顺序');
      } else {
        for (let i = state.order.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [state.order[i], state.order[j]] = [state.order[j], state.order[i]];
        }
        state.shuffled = true; state.pos = 0; render(); toast('已随机打乱题目顺序');
      }
    });
    $('#resetBtn').addEventListener('click', () => {
      if (!confirm('确定清空所有作答记录、错题本和收藏吗？')) return;
      state.progress = {}; saveProgress(); state.pos = 0; render(); toast('已重置进度');
    });

    // 键盘
    document.addEventListener('keydown', e => {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) {
        if (e.key === 'Enter' && e.target.id === 'fillInput') return;
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const q = currentQ();
      if (!q) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      else if (e.key === 'Enter') {
        if (!state.progress[q.id]?.revealed && !state.progress[q.id]?.status) {
          state.progress[q.id] = { ...(state.progress[q.id] || {}), revealed: true }; saveProgress(); render();
        }
      }
      else if (/^[a-dA-D]$/.test(e.key) && q.type === 'choice') {
        const k = e.key.toUpperCase();
        if (!state.progress[q.id]?.status) {
          state.progress[q.id] = { ...(state.progress[q.id] || {}), pick: k, status: k === q.answer ? 'ok' : 'bad', ts: Date.now() };
          saveProgress(); render();
        }
      }
      else if (e.key === 'f' || e.key === 'F') toggleFav();
    });

    // 手机左右滑动切题
    let tx = 0, ty = 0, tracking = false;
    const qc = $('#qcard');
    qc.addEventListener('touchstart', e => {
      if (e.touches.length !== 1) return;
      if (e.target.closest('input,select,textarea')) return;
      tx = e.touches[0].clientX; ty = e.touches[0].clientY; tracking = true;
    }, { passive: true });
    qc.addEventListener('touchend', e => {
      if (!tracking) return; tracking = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - tx, dy = t.clientY - ty;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.8) go(dx < 0 ? 1 : -1);
    }, { passive: true });

    // 切到后台时立即落盘（移动端浏览器可能随时回收）
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveSession(); });
    window.addEventListener('pagehide', saveSession);
  }

  function toggleFav() {
    const q = currentQ(); if (!q) return;
    const p = state.progress[q.id] || {};
    p.fav = !p.fav;
    state.progress[q.id] = p; saveProgress(); render();
    toast(p.fav ? '已收藏本题' : '已取消收藏');
  }

  let toastTimer = null;
  function toast(msg) {
    const t = $('#toast'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
  }

  // 暴露给调试/验证
  window.__quiz = { state, QB, sameAnswer, render, go, saveSession, saveProgress };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  function restoreSession() {
    const s = loadSession();
    if (!s || !Array.isArray(s.order)) return false;
    // 兼容题库更新：保留当前题库中存在的 id，并把新增题目追加进来
    const valid = s.order.filter(id => byId.has(id));
    const missing = QB.map(q => q.id).filter(id => !valid.includes(id));
    if (!valid.length && !missing.length) return false;
    state.order = valid.concat(missing);
    state.mode = ['all', 'lianxi', 'outline', 'exam', 'wrong', 'fav'].includes(s.mode) ? s.mode : 'all';
    state.ch = typeof s.ch === 'string' ? s.ch : '';
    state.type = typeof s.type === 'string' ? s.type : '';
    state.shuffled = !!s.shuffled;
    state.pos = Number.isFinite(s.pos) ? s.pos : 0;
    // 恢复筛选控件
    const chSel = $('#chSel'); if (chSel) chSel.value = state.ch;
    const typeSel = $('#typeSel'); if (typeSel) typeSel.value = state.type;
    $$('#modeTabs .tab').forEach(x => x.classList.toggle('on', x.dataset.mode === state.mode));
    const list = currentList();
    if (state.pos >= list.length) state.pos = Math.max(0, list.length - 1);
    return true;
  }

  function init() {
    bindGlobal();
    const restored = restoreSession();
    render();
    if (restored && (state.pos > 0 || state.mode !== 'all')) {
      setTimeout(() => toast('已接着上次的位置继续'), 300);
    }
  }
})();
