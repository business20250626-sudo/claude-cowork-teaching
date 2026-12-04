/* ============================================================
   Cowork 教學 — 互動腳本
   功能:
   1) 為每一個 .prompt 區塊產生「複製」按鈕
   ============================================================ */

(function () {
  'use strict';

  function getPromptText(promptEl) {
    // 複製按鈕本身不應被複製進去
    const clone = promptEl.cloneNode(true);
    clone.querySelectorAll('.copy-btn').forEach((b) => b.remove());
    // innerText 會保留 <br> 換成換行,且去除多餘空白
    return clone.innerText.trim();
  }

  function makeCopyButton(promptEl) {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = '📋 複製';
    btn.setAttribute('aria-label', '複製這段 prompt');

    btn.addEventListener('click', async function () {
      const text = getPromptText(promptEl);
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
        } else {
          // file:// 開啟時 clipboard API 可能不可用,用 fallback
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.focus();
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        }
        btn.textContent = '✅ 已複製';
        btn.classList.add('copied');
        setTimeout(function () {
          btn.textContent = '📋 複製';
          btn.classList.remove('copied');
        }, 1500);
      } catch (err) {
        btn.textContent = '❌ 複製失敗';
        setTimeout(function () {
          btn.textContent = '📋 複製';
        }, 2000);
      }
    });

    return btn;
  }

  // 側邊欄資料：加章 / 改標題只要動這裡一個地方
  var CHAPTERS = [
    ['A01-claude-是什麼.html', 'Claude 是什麼'],
    ['A02-安裝設定.html', '安裝設定'],
    ['A03-基礎設定.html', '基礎設定'],
    ['A04-prompt-基本功.html', 'Prompt 基本功'],
    ['A05-上下文與檔案.html', '上下文與檔案'],
    ['A06-claude-md.html', 'CLAUDE.md'],
    ['A07-skills.html', 'Skills'],
    ['A08-connector.html', 'Connector'],
    ['A09-claude-in-chrome.html', 'Claude in Chrome'],
    ['A10-隱私與不可逆.html', '隱私與不可逆'],
    ['A11-artifacts.html', 'Artifacts'],
    ['A12-排程.html', '排程'],
    ['A13-meetings.html', 'Claude Meetings'],
    ['A14-design-artifacts.html', 'Design 與 Artifacts']
  ];

  function currentFile() {
    var path = decodeURIComponent(location.pathname);
    return path.substring(path.lastIndexOf('/') + 1);
  }

  function link(href, label, num) {
    var active = href === currentFile() ? ' active' : '';
    var numHtml = num ? '<span class="num">' + num + '</span>' : '';
    return '<a class="sidebar-link' + active + '" href="' + href + '">' + numHtml + label + '</a>';
  }

  function renderSidebar() {
    var host = document.querySelector('[data-sidebar]');
    if (!host) return;

    var chapterLinks = CHAPTERS.map(function (c, i) {
      return link(c[0], c[1], i + 1);
    }).join('\n    ');

    host.innerHTML = [
      '<a class="sidebar-brand" href="index.html">Cowork 教學<small>給人資同事的 6 小時旅程</small></a>',
      '<div class="sidebar-section">',
      '  <div class="sidebar-heading">開始</div>',
      '  ' + link('index.html', '首頁'),
      '  ' + link('序章.html', '序章：終點預覽'),
      '</div>',
      '<div class="sidebar-section">',
      '  <div class="sidebar-heading">基本功 · Chapter</div>',
      '  ' + chapterLinks,
      '</div>',
      '<div class="sidebar-section">',
      '  <div class="sidebar-heading">進階補充</div>',
      '  ' + link('subagent.html', 'Sub-agent'),
      '</div>'
    ].join('\n');
  }

  function initTabs() {
    const groups = document.querySelectorAll('.tabs');
    groups.forEach(function (group) {
      const btns = group.querySelectorAll('.tab-btn');
      const panels = group.querySelectorAll('.tab-panel');
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const target = btn.getAttribute('data-tab');
          btns.forEach(function (b) { b.classList.remove('active'); });
          panels.forEach(function (p) {
            p.classList.toggle('active', p.getAttribute('data-tab') === target);
          });
          btn.classList.add('active');
        });
      });
    });
  }

  function init() {
    renderSidebar();
    const prompts = document.querySelectorAll('.prompt');
    prompts.forEach(function (p) {
      if (p.querySelector('.copy-btn')) return; // 防止重複加
      p.appendChild(makeCopyButton(p));
    });
    initTabs();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
