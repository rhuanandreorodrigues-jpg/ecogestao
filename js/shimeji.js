/**
 * ============================================================================
 * EcoGestão — Widget Interativo de Mascote Shimeji ("Glassy Sprout")
 * ============================================================================
 * 100% HTML, CSS e JavaScript puro (zero dependências).
 *
 * COMO PERSONALIZAR:
 * 1. Sprites / Imagens: troque `sprites.mode` de 'svg' para 'image' e preencha
 *    os caminhos das imagens PNG geradas a partir do seu model sheet.
 * 2. Perguntas prontas: edite o array `quickReplies`.
 * 3. Respostas por palavra-chave: edite o array `faqKeywords`.
 * 4. Tempo para dormir: ajuste `inactivitySleepMs` (em milissegundos).
 * ============================================================================
 */
(() => {
  'use strict';

  const SHIMEJI_CONFIG = {
    mascotName: 'Brotinho Eco',
    mascotSubtitle: 'Assistente EcoGestão • Online',
    welcomeMessage:
      'Oi! Eu sou o Brotinho do EcoGestão 🌱💧 Posso te ajudar com a troca de recicláveis, doação de cestas ou dicas sustentáveis!',

    // Comportamento e física na base da tela
    walkSpeedPxPerSec: 46,
    edgePadding: 18,
    inactivitySleepMs: 25000, // 25s sem interação -> dorme

    // Troca fácil entre o SVG Frutiger Aero nativo e sprites PNG do model sheet
    sprites: {
      mode: 'svg', // 'svg' | 'image'
      images: {
        idle: '',      // ex.: 'assets/shimeji/idle.png'
        walkLeft: '',  // ex.: 'assets/shimeji/walk-left.png'
        walkRight: '', // ex.: 'assets/shimeji/walk-right.png'
        thinking: '',  // ex.: 'assets/shimeji/thinking.png'
        happy: '',     // ex.: 'assets/shimeji/happy.png'
        sleeping: '',  // ex.: 'assets/shimeji/sleeping.png'
        dragging: '',  // ex.: 'assets/shimeji/hanging.png'
      },
    },

    // Frases do balãozinho discreto ao lado do mascote
    bubbleMessages: [
      'Oi! Tem dúvida sobre o site?',
      'Precisa de ajuda com a troca?',
      'Quer se cadastrar para cesta básica?',
      'Clique em mim para conversar! 🌱',
    ],

    // Botões de perguntas rápidas dentro do mini-chat
    quickReplies: [
      {
        label: 'Como funciona a troca?',
        question: 'Como funciona a troca de recicláveis?',
        answer:
          'É bem simples: 1) Separe recicláveis limpos e secos (PET, papelão, vidro ou alumínio); 2) Entregue no ponto de coleta no dia da ação; 3) Troque por recompensas sustentáveis!',
        action: { text: 'Ver página Sistema de Troca', route: '#troca' },
      },
      {
        label: 'O que posso ganhar?',
        question: 'Quais produtos posso ganhar na troca?',
        answer:
          'Você pode trocar seus recicláveis por Ecobag, Lâmpada LED econômica, Muda de árvore ou Redutor de vazão para torneira.',
        action: { text: 'Ver tabela de trocas', route: '#troca' },
      },
      {
        label: 'Pedir cesta básica',
        question: 'Como faço para pedir uma cesta básica?',
        answer:
          'Famílias de Caridade podem se cadastrar gratuitamente pelo nosso formulário oficial no Google Forms. Depois, nossa equipe analisa e avisa pelo WhatsApp!',
        action: {
          text: 'Abrir formulário de cadastro',
          href: 'https://forms.gle/F7y99KVY4URkZNfD8',
        },
      },
      {
        label: 'Dicas de economia',
        question: 'Quero dicas para economizar água e energia.',
        answer:
          'Temos uma página inteira com hábitos simples (como trocar lâmpadas por LED, tirar aparelhos da tomada e consertar vazamentos) para reduzir suas contas.',
        action: { text: 'Ver Dicas Sustentáveis', route: '#dicas' },
      },
    ],

    // Respostas automáticas por palavras-chave digitadas pelo usuário
    faqKeywords: [
      {
        keywords: ['troca', 'trocar', 'reciclavel', 'recicláveis', 'pet', 'papelao', 'papelão', 'vidro', 'aluminio', 'alumínio', 'lata'],
        answer:
          'Aceitamos garrafas PET lavadas, papelão seco sem fita, vidro lavado sem tampa e latas de alumínio. Confira as quantidades exatas na página de Troca!',
        action: { text: 'Ir para Sistema de Troca', route: '#troca' },
      },
      {
        keywords: ['cesta', 'doacao', 'doação', 'cadastro', 'cadastrar', 'forms', 'formulario', 'formulário', 'receber'],
        answer:
          'O cadastro para doação de cestas básicas é gratuito e feito pelo Google Forms oficial do projeto.',
        action: {
          text: 'Preencher cadastro no Forms',
          href: 'https://forms.gle/F7y99KVY4URkZNfD8',
        },
      },
      {
        keywords: ['ecobag', 'led', 'lampada', 'lâmpada', 'muda', 'redutor', 'recompensa', 'premio', 'prêmio', 'ganhar'],
        answer:
          'As recompensas disponíveis são: Ecobag, Lâmpada LED, Muda de planta e Redutor de vazão. Cada item mostra quantas garrafas 2L ou latinhas são necessárias.',
        action: { text: 'Ver recompensas', route: '#troca' },
      },
      {
        keywords: ['agua', 'água', 'energia', 'luz', 'economizar', 'economia', 'dica', 'dicas', 'conta'],
        answer:
          'Pequenos hábitos fazem muita diferença: desligar luzes ao sair, usar redutor de vazão e revisar vazamentos. Veja todas as dicas no site!',
        action: { text: 'Abrir página de Dicas', route: '#dicas' },
      },
      {
        keywords: ['horario', 'horário', 'local', 'endereco', 'endereço', 'quando', 'onde', 'caridade', 'ponto', 'coleta'],
        answer:
          'As datas, horários e o ponto de coleta em Caridade são atualizados na página Sistema de Troca e no nosso atendimento via WhatsApp.',
        action: { text: 'Ver Ponto de Coleta', route: '#troca' },
      },
      {
        keywords: ['oi', 'ola', 'olá', 'bom dia', 'boa tarde', 'boa noite', 'ajuda'],
        answer:
          'Oi! 😊 Escolha uma das opções rápidas abaixo ou pergunte sobre recicláveis, recompensas, cestas básicas ou dicas de economia!',
      },
    ],

    fallbackAnswer:
      'Ainda estou aprendendo sobre isso 🌱 Tente perguntar sobre "troca", "cesta básica", "recompensas" ou "dicas", ou clique em um dos botões abaixo!',
  };

  /**
   * Retorna o SVG Frutiger Aero do mascote:
   * - Corpo verde esmeralda/água translúcido com brilho vítreo
   * - 2 folhas de broto no topo da cabeça
   * - 2 pequenas gotas flutuantes ao redor da cabeça
   * - Barriga totalmente lisa (sem folha no peito)
   */
  function createMascotSvgMarkup() {
    return `
      <svg class="shimeji-svg" viewBox="0 0 120 124" aria-hidden="true">
        <defs>
          <radialGradient id="sproutHeadGrad" cx="34%" cy="26%" r="72%">
            <stop offset="0%" stop-color="#c8ffe2" stop-opacity="0.96"/>
            <stop offset="32%" stop-color="#45d399" stop-opacity="0.92"/>
            <stop offset="76%" stop-color="#198744" stop-opacity="0.94"/>
            <stop offset="100%" stop-color="#0f5129" stop-opacity="0.98"/>
          </radialGradient>

          <linearGradient id="sproutBodyGrad" x1="25%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stop-color="#7ef2bd" stop-opacity="0.94"/>
            <stop offset="48%" stop-color="#229d57" stop-opacity="0.93"/>
            <stop offset="100%" stop-color="#115d2e" stop-opacity="0.98"/>
          </linearGradient>

          <linearGradient id="sproutLeafGrad" x1="15%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stop-color="#d4ff8a"/>
            <stop offset="55%" stop-color="#48c766"/>
            <stop offset="100%" stop-color="#167638"/>
          </linearGradient>

          <radialGradient id="sproutDropGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#9cf7da" stop-opacity="0.88"/>
            <stop offset="100%" stop-color="#2bb884" stop-opacity="0.9"/>
          </radialGradient>

          <linearGradient id="sproutGloss" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.82"/>
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
          </linearGradient>
        </defs>

        <!-- Gotinhas flutuantes ao redor da cabeça -->
        <g class="sprout-droplets">
          <path class="sprout-droplet-left"
            d="M19 42 C19 42 13 50 13 54 A6 6 0 0 0 25 54 C25 50 19 42 19 42 Z"
            fill="url(#sproutDropGrad)" stroke="rgba(255,255,255,0.75)" stroke-width="1"/>
          <path class="sprout-droplet-right"
            d="M101 38 C101 38 96 45 96 48.5 A5 5 0 0 0 106 48.5 C106 45 101 38 101 38 Z"
            fill="url(#sproutDropGrad)" stroke="rgba(255,255,255,0.75)" stroke-width="1"/>
        </g>

        <!-- Duas folhas de broto no topo da cabeça -->
        <g class="sprout-leaves">
          <path d="M60 33 C60 27 59 23 59 19" stroke="#187739" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <path d="M59 21 C45 10 34 15 37 26 C42 30 53 28 59 21 Z"
            fill="url(#sproutLeafGrad)" stroke="rgba(255,255,255,0.65)" stroke-width="1"/>
          <path d="M59 21 C73 9 85 15 81 26 C76 30 66 28 59 21 Z"
            fill="url(#sproutLeafGrad)" stroke="rgba(255,255,255,0.65)" stroke-width="1"/>
          <path d="M43 20 C48 19 53 20 57 21" stroke="rgba(255,255,255,0.6)" stroke-width="1.2" stroke-linecap="round" fill="none"/>
          <path d="M75 20 C70 19 65 20 61 21" stroke="rgba(255,255,255,0.6)" stroke-width="1.2" stroke-linecap="round" fill="none"/>
        </g>

        <!-- Corpo (barriga totalmente lisa, sem folha no peito) -->
        <g class="sprout-body-group">
          <!-- Braços -->
          <path class="sprout-arm-left"
            d="M42 69 C32 72 28 80 32 85 C36 89 43 85 45 78 Z"
            fill="url(#sproutBodyGrad)" stroke="rgba(255,255,255,0.5)" stroke-width="1"/>
          <path class="sprout-arm-right"
            d="M78 69 C88 72 92 80 88 85 C84 89 77 85 75 78 Z"
            fill="url(#sproutBodyGrad)" stroke="rgba(255,255,255,0.5)" stroke-width="1"/>

          <!-- Pernas -->
          <rect class="sprout-leg-left" x="45" y="88" width="12" height="22" rx="6"
            fill="url(#sproutBodyGrad)" stroke="rgba(255,255,255,0.45)" stroke-width="1"/>
          <rect class="sprout-leg-right" x="63" y="88" width="12" height="22" rx="6"
            fill="url(#sproutBodyGrad)" stroke="rgba(255,255,255,0.45)" stroke-width="1"/>

          <!-- Tronco translúcido liso -->
          <rect x="41" y="61" width="38" height="36" rx="18"
            fill="url(#sproutBodyGrad)" stroke="rgba(255,255,255,0.58)" stroke-width="1.2"/>
          <!-- Reflexo vítreo suave na barriga lisa -->
          <ellipse cx="52" cy="73" rx="7" ry="11" fill="url(#sproutGloss)" opacity="0.55"/>
        </g>

        <!-- Cabeça esférica translúcida (orientação frontal / 3/4) -->
        <g class="sprout-head-group">
          <ellipse cx="60" cy="48" rx="26" ry="23"
            fill="url(#sproutHeadGrad)" stroke="rgba(255,255,255,0.68)" stroke-width="1.4"/>
          <!-- Brilho especular Frutiger Aero no topo da cabeça -->
          <ellipse cx="52" cy="34" rx="13" ry="6.5" transform="rotate(-12 52 34)" fill="url(#sproutGloss)"/>
          <circle cx="42" cy="39" r="2.2" fill="rgba(255,255,255,0.75)"/>

          <!-- Expressão Normal / Idle / Walk (leve desvio 3/4 frontal) -->
          <g class="sprout-eyes-normal">
            <ellipse class="sprout-eye" cx="49" cy="49" rx="3.4" ry="4.8" fill="#0b3519"/>
            <ellipse class="sprout-eye" cx="67" cy="49" rx="3.4" ry="4.8" fill="#0b3519"/>
            <circle cx="48" cy="47.2" r="1.3" fill="#ffffff"/>
            <circle cx="66" cy="47.2" r="1.3" fill="#ffffff"/>
            <path d="M54 57 Q58 60 62 57" stroke="#0c3d1d" stroke-width="2" stroke-linecap="round" fill="none"/>
          </g>

          <!-- Expressão Pensando / Alerta -->
          <g class="sprout-eyes-curious">
            <ellipse cx="49" cy="48" rx="3.8" ry="5.2" fill="#0b3519"/>
            <ellipse cx="67" cy="49.5" rx="3.2" ry="4.2" fill="#0b3519"/>
            <circle cx="48" cy="46.2" r="1.4" fill="#ffffff"/>
            <circle cx="66" cy="48" r="1.2" fill="#ffffff"/>
            <path d="M44 41 Q49 38.5 54 41" stroke="#0c3d1d" stroke-width="1.8" stroke-linecap="round" fill="none"/>
            <circle cx="58" cy="58" r="2.2" fill="#0c3d1d"/>
          </g>

          <!-- Expressão Feliz (carinho ao passar o mouse) -->
          <g class="sprout-eyes-happy">
            <ellipse cx="42" cy="54" rx="4.2" ry="2.4" fill="#ff9fb2" opacity="0.65"/>
            <ellipse cx="74" cy="54" rx="4.2" ry="2.4" fill="#ff9fb2" opacity="0.65"/>
            <path d="M44 49 Q49 43 54 49" stroke="#0b3519" stroke-width="2.6" stroke-linecap="round" fill="none"/>
            <path d="M62 49 Q67 43 72 49" stroke="#0b3519" stroke-width="2.6" stroke-linecap="round" fill="none"/>
            <path d="M52 55 Q58 63 64 55 Z" fill="#0c3d1d" stroke="#0c3d1d" stroke-width="1" stroke-linejoin="round"/>
            <path d="M55 58.2 Q58 60.5 61 58.2" stroke="#ff9fb2" stroke-width="1.8" stroke-linecap="round" fill="none"/>
          </g>

          <!-- Brilhos de carinho -->
          <g class="sprout-sparkles" fill="#f5e33a" stroke="#ffffff" stroke-width="0.6">
            <path d="M27 30 L29 25 L31 30 L36 32 L31 34 L29 39 L27 34 L22 32 Z"/>
            <path d="M90 24 L91.5 20.5 L93 24 L96.5 25.5 L93 27 L91.5 30.5 L90 27 L86.5 25.5 Z"/>
          </g>

          <!-- Expressão Dormindo -->
          <g class="sprout-eyes-sleep">
            <path d="M45 50 Q49 53 53 50" stroke="#0c3d1d" stroke-width="2.2" stroke-linecap="round" fill="none"/>
            <path d="M63 50 Q67 53 71 50" stroke="#0c3d1d" stroke-width="2.2" stroke-linecap="round" fill="none"/>
            <path d="M55 57 Q58 58.5 61 57" stroke="#0c3d1d" stroke-width="1.8" stroke-linecap="round" fill="none"/>
          </g>

          <!-- Zzz flutuante -->
          <text class="sprout-zzz" x="83" y="29" fill="#14632c" font-size="12" font-weight="800"
            font-family="Poppins, sans-serif">zZ</text>
        </g>
      </svg>
    `;
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function initShimejiWidget() {
    if (document.getElementById('shimeji-root')) return;

    // 1. Cria estrutura DOM do widget
    const root = document.createElement('div');
    root.id = 'shimeji-root';
    root.className = 'shimeji-root';

    root.innerHTML = `
      <div class="shimeji-actor-wrap" id="shimeji-actor-wrap">
        <div class="shimeji-bubble" id="shimeji-bubble" role="button" tabindex="0" aria-label="Abrir ajuda do mascote">
          <span class="shimeji-bubble-text" id="shimeji-bubble-text"></span>
          <button type="button" class="shimeji-bubble-close" id="shimeji-bubble-close" aria-label="Ocultar balão">&times;</button>
        </div>

        <div class="shimeji-actor" id="shimeji-actor" role="button" tabindex="0"
          data-state="idle" data-dir="left" aria-label="Mascote EcoGestão — clique para abrir o chat ou arraste">
          <div class="shimeji-shadow" aria-hidden="true"></div>
          <div class="shimeji-visual" id="shimeji-visual"></div>
        </div>
      </div>

      <section class="shimeji-chat" id="shimeji-chat" aria-label="Chat com o mascote EcoGestão" hidden>
        <header class="shimeji-chat-header">
          <div class="shimeji-chat-brand">
            <div class="shimeji-chat-avatar" aria-hidden="true">🌱</div>
            <div>
              <h2 class="shimeji-chat-title">${SHIMEJI_CONFIG.mascotName}</h2>
              <p class="shimeji-chat-subtitle">${SHIMEJI_CONFIG.mascotSubtitle}</p>
            </div>
          </div>
          <div class="shimeji-chat-actions">
            <button type="button" class="shimeji-chat-btn" id="shimeji-chat-minimize" aria-label="Minimizar chat" title="Minimizar">&minus;</button>
            <button type="button" class="shimeji-chat-btn" id="shimeji-chat-close" aria-label="Fechar chat" title="Fechar">&times;</button>
          </div>
        </header>

        <div class="shimeji-chat-messages" id="shimeji-chat-messages" aria-live="polite"></div>
        <div class="shimeji-quick-replies" id="shimeji-quick-replies"></div>

        <form class="shimeji-chat-form" id="shimeji-chat-form">
          <input type="text" class="shimeji-chat-input" id="shimeji-chat-input"
            placeholder="Digite sua dúvida..." autocomplete="off" aria-label="Digite sua dúvida">
          <button type="submit" class="shimeji-chat-send">Enviar</button>
        </form>
      </section>
    `;

    document.body.appendChild(root);

    // 2. Referências de elementos
    const actorWrap = document.getElementById('shimeji-actor-wrap');
    const actor = document.getElementById('shimeji-actor');
    const visual = document.getElementById('shimeji-visual');
    const bubble = document.getElementById('shimeji-bubble');
    const bubbleText = document.getElementById('shimeji-bubble-text');
    const bubbleClose = document.getElementById('shimeji-bubble-close');
    const chat = document.getElementById('shimeji-chat');
    const chatMessages = document.getElementById('shimeji-chat-messages');
    const quickRepliesBox = document.getElementById('shimeji-quick-replies');
    const chatForm = document.getElementById('shimeji-chat-form');
    const chatInput = document.getElementById('shimeji-chat-input');
    const chatClose = document.getElementById('shimeji-chat-close');
    const chatMinimize = document.getElementById('shimeji-chat-minimize');

    // 3. Renderização do visual (SVG ou Sprite PNG)
    let spriteImg = null;
    if (SHIMEJI_CONFIG.sprites.mode === 'image' && SHIMEJI_CONFIG.sprites.images.idle) {
      spriteImg = document.createElement('img');
      spriteImg.className = 'shimeji-sprite';
      spriteImg.alt = SHIMEJI_CONFIG.mascotName;
      spriteImg.src = SHIMEJI_CONFIG.sprites.images.idle;
      visual.appendChild(spriteImg);
    } else {
      visual.innerHTML = createMascotSvgMarkup();
    }

    function syncSpriteForState(nextState, dir) {
      if (!spriteImg) return;
      const imgs = SHIMEJI_CONFIG.sprites.images;
      let src = imgs.idle;
      if (nextState === 'walk') {
        src = dir === 'left' ? imgs.walkLeft || imgs.idle : imgs.walkRight || imgs.idle;
      } else if (nextState === 'thinking' && imgs.thinking) {
        src = imgs.thinking;
      } else if (nextState === 'happy' && imgs.happy) {
        src = imgs.happy;
      } else if (nextState === 'sleeping' && imgs.sleeping) {
        src = imgs.sleeping;
      } else if (nextState === 'dragging' && imgs.dragging) {
        src = imgs.dragging;
      }
      if (src && spriteImg.getAttribute('src') !== src) {
        spriteImg.src = src;
      }
    }

    // 4. Estado do mascote & física
    const actorSize = () => actorWrap.offsetWidth || 86;
    const minX = () => SHIMEJI_CONFIG.edgePadding;
    const maxX = () => Math.max(minX(), window.innerWidth - actorSize() - SHIMEJI_CONFIG.edgePadding);

    const state = {
      mode: 'idle', // 'idle' | 'walk' | 'thinking' | 'sleeping' | 'dragging'
      dir: 'left',  // 'left' | 'right'
      x: Math.max(SHIMEJI_CONFIG.edgePadding, window.innerWidth - 130),
      yOffset: 0,   // distância acima do chão durante drag
      walkTargetX: null,
      stateEndsAt: performance.now() + 2600,
      lastInteractionAt: performance.now(),
      isHovered: false,
      isChatOpen: false,
      bubbleDismissed: false,
      bubbleIndex: 0,
      hasGreetedInChat: false,
    };

    function setMode(nextMode, durationMs) {
      state.mode = nextMode;
      actor.setAttribute('data-state', nextMode);
      syncSpriteForState(nextMode, state.dir);
      if (durationMs) {
        state.stateEndsAt = performance.now() + durationMs;
      }
    }

    function setDirection(nextDir) {
      state.dir = nextDir;
      actor.setAttribute('data-dir', nextDir);
      syncSpriteForState(state.mode, nextDir);
    }

    function registerActivity() {
      state.lastInteractionAt = performance.now();
      if (state.mode === 'sleeping') {
        setMode(state.isHovered ? 'happy' : state.isChatOpen ? 'thinking' : 'idle', 2400);
      }
    }

    function renderPosition() {
      state.x = clamp(state.x, minX(), maxX());
      actorWrap.style.transform = `translate3d(${Math.round(state.x)}px, ${Math.round(-state.yOffset)}px, 0)`;
    }

    // 5. Balãozinho discreto
    function showBubble(text) {
      if (state.bubbleDismissed || state.isChatOpen || state.mode === 'sleeping') return;
      bubbleText.textContent = text;
      bubble.classList.add('is-visible');
    }

    function hideBubble() {
      bubble.classList.remove('is-visible');
    }

    setTimeout(() => {
      showBubble(SHIMEJI_CONFIG.bubbleMessages[0]);
    }, 1100);

    setInterval(() => {
      if (state.bubbleDismissed || state.isChatOpen || state.mode === 'sleeping') return;
      state.bubbleIndex = (state.bubbleIndex + 1) % SHIMEJI_CONFIG.bubbleMessages.length;
      showBubble(SHIMEJI_CONFIG.bubbleMessages[state.bubbleIndex]);
    }, 9000);

    bubbleClose.addEventListener('click', (event) => {
      event.stopPropagation();
      state.bubbleDismissed = true;
      hideBubble();
    });

    // 6. Mini-chat Frutiger Aero
    function positionChat() {
      if (!state.isChatOpen) return;
      const margin = 12;
      const chatWidth = Math.min(360, window.innerWidth - margin * 2);
      const desiredLeft = state.x + actorSize() / 2 - chatWidth / 2;
      const clampedLeft = clamp(desiredLeft, margin, Math.max(margin, window.innerWidth - chatWidth - margin));
      const bottomPos = Math.min(window.innerHeight - 120, actorSize() + 26);

      chat.style.left = `${Math.round(clampedLeft)}px`;
      chat.style.bottom = `${Math.round(bottomPos)}px`;
    }

    function appendMessage(sender, text, action) {
      const msgEl = document.createElement('div');
      msgEl.className = `shimeji-msg shimeji-msg-${sender}`;

      const textNode = document.createElement('div');
      textNode.textContent = text;
      msgEl.appendChild(textNode);

      if (action && action.text) {
        const actionBtn = document.createElement('a');
        actionBtn.className = 'shimeji-msg-action';
        actionBtn.textContent = action.text;

        if (action.href) {
          actionBtn.href = action.href;
          actionBtn.target = '_blank';
          actionBtn.rel = 'noopener noreferrer';
        } else if (action.route) {
          actionBtn.href = action.route;
          actionBtn.addEventListener('click', () => {
            window.location.hash = action.route;
          });
        }
        msgEl.appendChild(actionBtn);
      }

      chatMessages.appendChild(msgEl);
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function findKeywordReply(query) {
      const normalized = normalizeText(query);
      for (const item of SHIMEJI_CONFIG.faqKeywords) {
        const matched = item.keywords.some((kw) => normalized.includes(normalizeText(kw)));
        if (matched) return item;
      }
      return { answer: SHIMEJI_CONFIG.fallbackAnswer };
    }

    function renderQuickReplies() {
      quickRepliesBox.innerHTML = '';
      SHIMEJI_CONFIG.quickReplies.forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'shimeji-quick-btn';
        btn.textContent = item.label;
        btn.addEventListener('click', () => {
          registerActivity();
          appendMessage('user', item.question);
          setTimeout(() => {
            appendMessage('bot', item.answer, item.action);
          }, 220);
        });
        quickRepliesBox.appendChild(btn);
      });
    }

    function openChat() {
      registerActivity();
      state.isChatOpen = true;
      hideBubble();
      chat.hidden = false;
      positionChat();
      requestAnimationFrame(() => {
        chat.classList.add('is-open');
      });
      setMode('thinking');

      if (!state.hasGreetedInChat) {
        state.hasGreetedInChat = true;
        appendMessage('bot', SHIMEJI_CONFIG.welcomeMessage);
        renderQuickReplies();
      }
      chatInput.focus();
    }

    function closeChat() {
      state.isChatOpen = false;
      chat.classList.remove('is-open');
      setTimeout(() => {
        if (!state.isChatOpen) chat.hidden = true;
      }, 240);
      setMode('idle', 2400);
    }

    bubble.addEventListener('click', openChat);
    bubble.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openChat();
      }
    });

    chatClose.addEventListener('click', closeChat);
    chatMinimize.addEventListener('click', closeChat);

    chatForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const text = chatInput.value.trim();
      if (!text) return;
      registerActivity();
      appendMessage('user', text);
      chatInput.value = '';

      const reply = findKeywordReply(text);
      setTimeout(() => {
        appendMessage('bot', reply.answer, reply.action);
      }, 250);
    });

    // 7. Interações do mascote (Hover, Clique e Arrastar)
    let dragState = null;

    actor.addEventListener('mouseenter', () => {
      state.isHovered = true;
      registerActivity();
      if (state.mode !== 'dragging') {
        setMode('happy');
      }
    });

    actor.addEventListener('mouseleave', () => {
      state.isHovered = false;
      if (state.mode === 'happy') {
        setMode(state.isChatOpen ? 'thinking' : 'idle', 2200);
      }
    });

    actor.addEventListener('pointerdown', (event) => {
      if (event.button !== 0) return;
      registerActivity();
      actor.setPointerCapture(event.pointerId);
      dragState = {
        pointerId: event.pointerId,
        startClientX: event.clientX,
        startClientY: event.clientY,
        startX: state.x,
        startYOffset: state.yOffset,
        moved: false,
      };
    });

    actor.addEventListener('pointermove', (event) => {
      if (!dragState || event.pointerId !== dragState.pointerId) return;
      const dx = event.clientX - dragState.startClientX;
      const dy = event.clientY - dragState.startClientY;

      if (!dragState.moved && Math.hypot(dx, dy) > 6) {
        dragState.moved = true;
        actor.classList.add('is-dragging');
        setMode('dragging');
      }

      if (dragState.moved) {
        state.x = clamp(dragState.startX + dx, minX(), maxX());
        state.yOffset = clamp(dragState.startYOffset - dy, 0, Math.max(0, window.innerHeight - actorSize() - 24));
        if (Math.abs(dx) > 2) {
          setDirection(dx < 0 ? 'left' : 'right');
        }
        renderPosition();
        positionChat();
      }
    });

    function endPointerDrag(event) {
      if (!dragState || event.pointerId !== dragState.pointerId) return;
      const wasDragged = dragState.moved;
      dragState = null;
      actor.classList.remove('is-dragging');

      if (!wasDragged) {
        // Clique simples: alterna o mini-chat
        if (state.isChatOpen) closeChat();
        else openChat();
      } else {
        // Soltou após arrastar: volta suavemente para o chão
        setMode(state.isChatOpen ? 'thinking' : 'idle', 2400);
      }
    }

    actor.addEventListener('pointerup', endPointerDrag);
    actor.addEventListener('pointercancel', endPointerDrag);

    actor.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (state.isChatOpen) closeChat();
        else openChat();
      }
    });

    // Atividades globais da página acordam o mascote se estiver dormindo
    ['mousemove', 'keydown', 'scroll', 'touchstart'].forEach((evt) => {
      window.addEventListener(
        evt,
        () => {
          state.lastInteractionAt = performance.now();
          if (state.mode === 'sleeping' && evt !== 'mousemove') {
            setMode('idle', 2600);
          }
        },
        { passive: true }
      );
    });

    window.addEventListener('resize', () => {
      renderPosition();
      positionChat();
    });

    // 8. Loop principal de animação (Shimeji)
    let lastFrame = performance.now();

    function tick(now) {
      const dt = Math.min(0.05, (now - lastFrame) / 1000);
      lastFrame = now;

      // Queda suave até o chão após arrastar
      if (state.mode !== 'dragging' && state.yOffset > 0) {
        state.yOffset = Math.max(0, state.yOffset - 420 * dt);
        renderPosition();
      }

      // Verifica inatividade para dormir
      if (
        !state.isChatOpen &&
        !state.isHovered &&
        state.mode !== 'dragging' &&
        state.mode !== 'sleeping' &&
        now - state.lastInteractionAt > SHIMEJI_CONFIG.inactivitySleepMs
      ) {
        hideBubble();
        setMode('sleeping');
      }

      // Máquina de estados: alterna entre idle e caminhar na base
      if (!state.isChatOpen && !state.isHovered && state.mode !== 'dragging' && state.mode !== 'sleeping') {
        if (state.mode === 'idle' && now >= state.stateEndsAt) {
          const span = maxX() - minX();
          if (span > 60) {
            // Escolhe um alvo de caminhada confortável na barra inferior
            const step = (Math.random() * 220 + 90) * (Math.random() < 0.5 ? -1 : 1);
            state.walkTargetX = clamp(state.x + step, minX(), maxX());
            setDirection(state.walkTargetX < state.x ? 'left' : 'right');
            setMode('walk');
          } else {
            state.stateEndsAt = now + 3000;
          }
        } else if (state.mode === 'walk') {
          const diff = state.walkTargetX - state.x;
          if (Math.abs(diff) <= 3) {
            state.x = state.walkTargetX;
            setMode('idle', 2800 + Math.random() * 2600);
          } else {
            const stepPx = Math.sign(diff) * SHIMEJI_CONFIG.walkSpeedPxPerSec * dt;
            state.x += Math.abs(stepPx) > Math.abs(diff) ? diff : stepPx;
          }
          renderPosition();
        }
      }

      requestAnimationFrame(tick);
    }

    renderPosition();
    requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShimejiWidget);
  } else {
    initShimejiWidget();
  }
})();
