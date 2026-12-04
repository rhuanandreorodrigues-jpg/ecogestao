(() => {
  'use strict';

  const DEFAULT_CONFIG = {
    whatsapp: 'A definir',
    google_forms_doacao_url: 'https://forms.gle/F7y99KVY4URkZNfD8',
    data_proxima_doacao: '14 de dezembro de 2026',
    local_doacao: 'Praça da Igreja Matriz',
    data_proxima_troca: '14 de dezembro de 2026',
    local_troca: 'Praça da Igreja Matriz',
    horario_troca: '08h da manhã',
    estatisticas: {
      kg_reciclaveis: '00',
      redutores_entregues: '00',
      lampadas_entregues: '00',
      cestas_doadas: '00'
    }
  };

  const ROUTES = ['inicio', 'troca', 'doacao', 'dicas'];
  const PAGE_TITLES = {
    inicio: 'EcoGestão — Educação Hídrica e Energética em Caridade',
    troca: 'Sistema de Troca — EcoGestão',
    doacao: 'Doação de Cestas Básicas — EcoGestão',
    dicas: 'Dicas Sustentáveis — EcoGestão'
  };

  const MONTHS_PT = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  let appConfig = structuredClone ? structuredClone(DEFAULT_CONFIG) : JSON.parse(JSON.stringify(DEFAULT_CONFIG));
  let currentRoute = 'inicio';

  const headerEl = document.getElementById('site-header');
  const menuToggleBtn = document.getElementById('menu-toggle');
  const routeSections = Array.from(document.querySelectorAll('.page-view[data-route]'));
  const routeLinks = Array.from(document.querySelectorAll('[data-route-link]'));
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-route-link]'));
  const globalNotice = document.getElementById('global-notice');
  const globalNoticeText = document.getElementById('global-notice-text');
  const globalNoticeClose = document.getElementById('global-notice-close');

  function cleanValue(value, fallback = 'A definir') {
    if (typeof value !== 'string') return fallback;
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : fallback;
  }

  function isDefined(value) {
    const cleaned = cleanValue(value, '');
    return cleaned !== '' && cleaned.toLowerCase() !== 'a definir';
  }

  function parseDiaMes(rawDate) {
    const text = cleanValue(rawDate);
    if (!isDefined(text)) {
      return { dia: 'A definir', mes: 'A definir' };
    }

    // Formato dd/mm/aaaa ou dd-mm-aaaa ou dd/mm
    const slashMatch = text.match(/^(\d{1,2})\s*[\/\-]\s*(\d{1,2})(?:\s*[\/\-]\s*\d{2,4})?$/);
    if (slashMatch) {
      const day = slashMatch[1].padStart(2, '0');
      const monthIdx = parseInt(slashMatch[2], 10) - 1;
      const monthName = MONTHS_PT[monthIdx] || slashMatch[2];
      return { dia: day, mes: monthName };
    }

    // Formato ISO aaaa-mm-dd
    const isoMatch = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (isoMatch) {
      const day = isoMatch[3].padStart(2, '0');
      const monthIdx = parseInt(isoMatch[2], 10) - 1;
      const monthName = MONTHS_PT[monthIdx] || isoMatch[2];
      return { dia: day, mes: monthName };
    }

    // Formato textual ex: "15 de dezembro" ou "15 de dezembro de 2026"
    const textMatch = text.match(/^(\d{1,2})\s*(?:de\s+)?([A-Za-zÀ-ÿçÇ]+)/i);
    if (textMatch) {
      const rawMonth = textMatch[2];
      const normalizedMonth = rawMonth.charAt(0).toUpperCase() + rawMonth.slice(1).toLowerCase();
      return { dia: textMatch[1].padStart(2, '0'), mes: normalizedMonth };
    }

    return { dia: text, mes: 'A definir' };
  }

  function buildWhatsAppUrl(rawPhone, message) {
    if (!isDefined(rawPhone)) return null;
    let digits = String(rawPhone).replace(/\D/g, '');
    if (digits.length < 10) return null;
    if (digits.length === 10 || digits.length === 11) {
      digits = '55' + digits;
    }
    const text = message ? `?text=${encodeURIComponent(message)}` : '';
    return `https://wa.me/${digits}${text}`;
  }

  function buildValidHttpUrl(rawUrl) {
    if (!isDefined(rawUrl)) return null;
    try {
      const parsed = new URL(rawUrl.trim());
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.toString();
      }
      return null;
    } catch {
      return null;
    }
  }

  function showGlobalNotice(message) {
    if (!globalNotice || !globalNoticeText) return;
    globalNoticeText.textContent = message;
    globalNotice.hidden = false;
  }

  function hideGlobalNotice() {
    if (!globalNotice) return;
    globalNotice.hidden = true;
  }

  function applyConfigToDOM(cfg) {
    // Campos simples de texto
    document.querySelectorAll('[data-config-field]').forEach((el) => {
      const field = el.getAttribute('data-config-field');
      el.textContent = cleanValue(cfg[field], 'A definir');
    });

    // Estatísticas
    const stats = cfg.estatisticas || {};
    document.querySelectorAll('[data-config-stat]').forEach((el) => {
      const key = el.getAttribute('data-config-stat');
      el.textContent = cleanValue(stats[key], '00');
    });

    // Ponto de coleta: Dia e Mês derivados de data_proxima_troca
    const { dia, mes } = parseDiaMes(cfg.data_proxima_troca);
    const diaEl = document.getElementById('troca-dia');
    const mesEl = document.getElementById('troca-mes');
    if (diaEl) diaEl.textContent = dia;
    if (mesEl) mesEl.textContent = mes;

    // Links do WhatsApp
    document.querySelectorAll('.js-whatsapp-link').forEach((link) => {
      const msg = link.getAttribute('data-wa-message') || '';
      const waUrl = buildWhatsAppUrl(cfg.whatsapp, msg);
      if (waUrl) {
        link.href = waUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.removeAttribute('data-unconfigured');
      } else {
        link.href = '#contato-whatsapp';
        link.removeAttribute('target');
        link.removeAttribute('rel');
        link.setAttribute('data-unconfigured', 'true');
      }
    });

    // Links do Google Forms para cadastro de doação
    const formsUrl = buildValidHttpUrl(cfg.google_forms_doacao_url);
    document.querySelectorAll('.js-google-forms-link').forEach((formsBtn) => {
      if (formsUrl) {
        formsBtn.href = formsUrl;
        formsBtn.target = '_blank';
        formsBtn.rel = 'noopener noreferrer';
        formsBtn.removeAttribute('data-unconfigured');
      } else {
        formsBtn.href = '#cadastro-doacao';
        formsBtn.removeAttribute('target');
        formsBtn.removeAttribute('rel');
        formsBtn.setAttribute('data-unconfigured', 'true');
      }
    });
  }

  async function loadConfig() {
    try {
      const response = await fetch('config.json', { cache: 'no-store' });
      if (!response.ok) return;
      const loaded = await response.json();
      appConfig = {
        ...DEFAULT_CONFIG,
        ...loaded,
        estatisticas: {
          ...DEFAULT_CONFIG.estatisticas,
          ...(loaded.estatisticas || {})
        }
      };
    } catch {
      // Mantém os padrões ("A definir" e "00") caso seja aberto via file://
    } finally {
      applyConfigToDOM(appConfig);
    }
  }

  function updateHeaderState() {
    if (!headerEl) return;
    const isHomeTop = currentRoute === 'inicio' && window.scrollY <= 40;
    headerEl.classList.toggle('is-solid', !isHomeTop);
  }

  function setMenuOpen(isOpen) {
    if (!headerEl || !menuToggleBtn) return;
    headerEl.classList.toggle('is-menu-open', isOpen);
    menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
    menuToggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );
  }

  function getRouteFromHash() {
    const raw = window.location.hash.replace(/^#/, '').trim().toLowerCase();
    return ROUTES.includes(raw) ? raw : 'inicio';
  }

  function activateRoute(route, options = { updateHash: false, scrollTop: true }) {
    const targetRoute = ROUTES.includes(route) ? route : 'inicio';
    currentRoute = targetRoute;

    routeSections.forEach((section) => {
      const isMatch = section.getAttribute('data-route') === targetRoute;
      section.hidden = !isMatch;
    });

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-route-link') === targetRoute;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    document.title = PAGE_TITLES[targetRoute] || PAGE_TITLES.inicio;
    setMenuOpen(false);
    hideGlobalNotice();

    if (options.updateHash && window.location.hash !== `#${targetRoute}`) {
      history.pushState(null, '', `#${targetRoute}`);
    }

    if (options.scrollTop) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    updateHeaderState();
  }

  function initNavigation() {
    routeLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        const target = link.getAttribute('data-route-link');
        if (!target) return;
        event.preventDefault();
        activateRoute(target, { updateHash: true, scrollTop: true });
      });
    });

    window.addEventListener('hashchange', () => {
      activateRoute(getRouteFromHash(), { updateHash: false, scrollTop: true });
    });

    window.addEventListener('scroll', updateHeaderState, { passive: true });

    if (menuToggleBtn) {
      menuToggleBtn.addEventListener('click', () => {
        const isOpen = menuToggleBtn.getAttribute('aria-expanded') === 'true';
        setMenuOpen(!isOpen);
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        hideGlobalNotice();
      }
    });

    document.addEventListener('click', (event) => {
      if (!headerEl) return;
      if (headerEl.classList.contains('is-menu-open') && !headerEl.contains(event.target)) {
        setMenuOpen(false);
      }
    });
  }

  function initExternalActionFeedback() {
    if (globalNoticeClose) {
      globalNoticeClose.addEventListener('click', hideGlobalNotice);
    }

    document.querySelectorAll('.js-whatsapp-link').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (link.getAttribute('data-unconfigured') === 'true') {
          event.preventDefault();
          setMenuOpen(false);
          showGlobalNotice(
            'O número de WhatsApp ainda está marcado como "A definir" no arquivo config.json. Preencha-o com 55 + DDD + número para ativar este botão.'
          );
        }
      });
    });

    const formsBtn = document.getElementById('btn-doacao-forms');
    const formsStatusMsg = document.getElementById('forms-status-msg');
    if (formsBtn && formsStatusMsg) {
      formsBtn.addEventListener('click', (event) => {
        if (formsBtn.getAttribute('data-unconfigured') === 'true') {
          event.preventDefault();
          formsStatusMsg.textContent =
            'O link do Google Forms para o cadastro ainda não foi publicado (está como "A definir" em config.json). Em breve ele estará disponível aqui!';
          formsStatusMsg.hidden = false;
        } else {
          formsStatusMsg.hidden = true;
        }
      });
    }
  }

  function initFaqAccordion() {
    const triggers = Array.from(document.querySelectorAll('.faq-trigger'));
    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;
        btn.setAttribute('aria-expanded', String(!expanded));
        panel.hidden = expanded;
      });
    });
  }

  function initDailyPlanChecklist() {
    const checklist = document.getElementById('plan-checklist');
    const progressBar = document.getElementById('plan-progressbar');
    const progressFill = document.getElementById('plan-progress-fill');
    const statusText = document.getElementById('plan-status');
    if (!checklist || !progressBar || !progressFill || !statusText) return;

    const checkboxes = Array.from(checklist.querySelectorAll('.checklist-checkbox'));
    const total = checkboxes.length;

    function updateProgress() {
      let done = 0;
      checkboxes.forEach((cb) => {
        const label = cb.closest('.checklist-item');
        if (cb.checked) done += 1;
        if (label) label.classList.toggle('is-checked', cb.checked);
      });

      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      progressFill.style.width = `${pct}%`;
      progressBar.setAttribute('aria-valuenow', String(done));

      if (done === total && total > 0) {
        statusText.textContent = 'Plano completo!';
        statusText.classList.add('is-complete');
      } else {
        statusText.textContent = `${done} de ${total} ações feitas`;
        statusText.classList.remove('is-complete');
      }
    }

    checkboxes.forEach((cb) => {
      cb.addEventListener('change', updateProgress);
    });

    updateProgress();
  }

  function init() {
    initNavigation();
    initExternalActionFeedback();
    initFaqAccordion();
    initDailyPlanChecklist();
    activateRoute(getRouteFromHash(), { updateHash: false, scrollTop: false });
    loadConfig();
  }

  init();
})();
