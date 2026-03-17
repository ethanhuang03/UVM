// UVM Tutorial - Interactive Website
(function() {
  'use strict';

  let currentLesson = null;

  const lessons = [
    { id: 0, title: 'Welcome to UVM', subtitle: 'Why Verification Needs a Methodology' },
    { id: 1, title: 'Testbench Architecture', subtitle: 'The Big Picture' },
    { id: 2, title: 'Transactions & Sequences', subtitle: 'The Currency of Verification' },
    { id: 3, title: 'Drivers & Monitors', subtitle: 'Bridging Transactions and Signals' },
    { id: 4, title: 'Agents & Sequencers', subtitle: 'Organizing Protocol Components' },
    { id: 5, title: 'Environment & Config', subtitle: 'Config DB and Factory' },
    { id: 6, title: 'Sequences Deep Dive', subtitle: 'Orchestrating Stimulus' },
    { id: 7, title: 'TLM Communication', subtitle: 'Connecting Without Hard-Wiring' },
    { id: 8, title: 'Scoreboards', subtitle: 'Automated Checking' },
    { id: 9, title: 'Functional Coverage', subtitle: 'Knowing When You Are Done' },
    { id: 10, title: 'Virtual Sequences', subtitle: 'Multi-Agent Coordination' },
    { id: 11, title: 'RAL Deep Dive', subtitle: 'Register Abstraction Layer' },
    { id: 12, title: 'Callbacks & Phases', subtitle: 'Advanced UVM Mechanics' },
    { id: 13, title: 'Clocking & Timing', subtitle: 'Getting Synchronization Right' },
    { id: 14, title: 'Advanced Topics', subtitle: 'Scaling and Performance' },
    { id: 15, title: 'Complete Project', subtitle: 'Putting It All Together' }
  ];

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    buildSidebar();
    setupMenuToggle();
    setupHashNavigation();

    // Navigate to hash or default to lesson 0
    const hash = window.location.hash;
    if (hash && hash.startsWith('#lesson-')) {
      const id = parseInt(hash.replace('#lesson-', ''));
      if (!isNaN(id) && id >= 0 && id < lessons.length) {
        navigateToLesson(id);
        return;
      }
    }
    navigateToLesson(0);
  }

  function buildSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;

    let html = '<div class="sidebar-section"><div class="sidebar-section-title">Lessons</div></div>';
    lessons.forEach(l => {
      html += `<a class="nav-item" data-lesson="${l.id}" href="#lesson-${l.id}">
        <span class="lesson-num">${String(l.id).padStart(2, '0')}</span>
        <span class="lesson-title">${l.title}</span>
      </a>`;
    });
    sidebar.innerHTML = html;

    sidebar.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        navigateToLesson(parseInt(item.dataset.lesson));
        sidebar.classList.remove('open');
      });
    });
  }

  function setupMenuToggle() {
    const toggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    if (toggle && sidebar) {
      toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
      document.querySelector('.main-content')?.addEventListener('click', () => {
        if (window.innerWidth <= 768) sidebar.classList.remove('open');
      });
    }
  }

  function setupHashNavigation() {
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash;
      if (hash.startsWith('#lesson-')) {
        const id = parseInt(hash.replace('#lesson-', ''));
        if (!isNaN(id)) navigateToLesson(id);
      }
    });
  }

  function navigateToLesson(id) {
    if (id < 0 || id >= lessons.length) return;
    currentLesson = id;

    document.querySelectorAll('.lesson-container').forEach(el => el.classList.remove('active'));
    const lesson = document.getElementById(`lesson-${id}`);
    if (lesson) {
      lesson.classList.add('active');
      window.scrollTo(0, 0);
    }

    document.querySelectorAll('.nav-item').forEach(el => {
      el.classList.toggle('active', parseInt(el.dataset.lesson) === id);
    });

    window.history.replaceState(null, '', `#lesson-${id}`);
    initLessonInteractives(lesson);
  }

  function initLessonInteractives(container) {
    if (!container) return;

    container.querySelectorAll('.quiz-option:not([data-bound])').forEach(opt => {
      opt.dataset.bound = '1';
      opt.addEventListener('click', handleQuizClick);
    });

    container.querySelectorAll('.reveal-btn:not([data-bound])').forEach(btn => {
      btn.dataset.bound = '1';
      btn.addEventListener('click', handleRevealClick);
    });

    container.querySelectorAll('.tab-header:not([data-bound])').forEach(tab => {
      tab.dataset.bound = '1';
      tab.addEventListener('click', handleTabClick);
    });

    highlightCode(container);
  }

  function handleQuizClick(e) {
    const option = e.currentTarget;
    const question = option.closest('.quiz-question');
    if (!question || question.classList.contains('answered')) return;
    question.classList.add('answered');

    const correct = option.dataset.correct === 'true';
    option.classList.add(correct ? 'correct' : 'incorrect');

    if (!correct) {
      question.querySelectorAll('.quiz-option').forEach(o => {
        if (o.dataset.correct === 'true') o.classList.add('correct');
      });
    }

    const explanation = question.querySelector('.quiz-explanation');
    if (explanation) explanation.classList.add('show');
  }

  function handleRevealClick(e) {
    const btn = e.currentTarget;
    const content = btn.nextElementSibling;
    if (!content) return;
    btn.classList.toggle('open');
    content.classList.toggle('show');
  }

  function handleTabClick(e) {
    const tab = e.currentTarget;
    const container = tab.closest('.tab-container');
    if (!container) return;
    const target = tab.dataset.tab;
    container.querySelectorAll('.tab-header').forEach(t => t.classList.toggle('active', t === tab));
    container.querySelectorAll('.tab-content').forEach(c => c.classList.toggle('active', c.dataset.tab === target));
  }

  function highlightCode(container) {
    container.querySelectorAll('pre code:not(.highlighted)').forEach(block => {
      block.classList.add('highlighted');
      if (!block.className.match(/language-/)) {
        block.classList.add('language-verilog');
      }
      if (window.Prism) {
        Prism.highlightElement(block);
      }
    });
  }

  window.UVMTutorial = { navigateToLesson, lessons };
})();
