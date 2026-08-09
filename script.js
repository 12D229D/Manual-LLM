/* ==========================================================================
   Manual-LLM — Interactive SPA Logic & Tools
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------------
  // 1. Theme Toggle (Dark / Light Mode)
  // ------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  const savedTheme = localStorage.getItem('manual_llm_theme') || 'dark';

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('manual_llm_theme', theme);
    if (themeToggleBtn) {
      themeToggleBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
      themeToggleBtn.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    }
  }

  setTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
  }

  // ------------------------------------------------------------------------
  // 2. SPA Navigation & Hash Routing
  // ------------------------------------------------------------------------
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.manual-section');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinksContainer = document.querySelector('.nav-links');

  function switchTab(targetId) {
    const cleanId = targetId.replace('#', '');
    let activeFound = false;

    sections.forEach(section => {
      if (section.id === cleanId) {
        section.classList.add('active');
        activeFound = true;
      } else {
        section.classList.remove('active');
      }
    });

    if (!activeFound && sections.length > 0) {
      sections[0].classList.add('active');
    }

    navLinks.forEach(link => {
      const href = link.getAttribute('href') || link.getAttribute('data-target');
      if (href === `#${cleanId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Close mobile menu if open
    if (navLinksContainer) navLinksContainer.classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = link.getAttribute('href') || link.getAttribute('data-target');
      window.location.hash = target;
      switchTab(target);
    });
  });

  window.addEventListener('hashchange', () => {
    if (window.location.hash) {
      switchTab(window.location.hash);
    }
  });

  // Initial load hash check
  if (window.location.hash) {
    switchTab(window.location.hash);
  } else {
    switchTab('#introduccion');
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinksContainer.classList.toggle('open');
    });
  }

  // ------------------------------------------------------------------------
  // 3. Live Global Search Modal & Engine
  // ------------------------------------------------------------------------
  const searchInput = document.getElementById('global-search-input');
  const searchModal = document.getElementById('search-modal');
  const searchCloseBtn = document.getElementById('search-close-btn');
  const searchResultsContainer = document.getElementById('search-results-container');

  function performSearch(query) {
    if (!query || query.trim().length < 2) {
      searchResultsContainer.innerHTML = '<p class="card-text">Ingresa al menos 2 caracteres para buscar...</p>';
      return;
    }

    const q = query.toLowerCase().trim();
    const results = [];

    sections.forEach(section => {
      const sectionTitle = section.querySelector('h2')?.innerText || section.id;
      const cards = section.querySelectorAll('.card, p, li, .code-block');

      cards.forEach(card => {
        const text = card.innerText || '';
        if (text.toLowerCase().includes(q)) {
          const snippet = text.length > 140 ? text.substring(0, 140) + '...' : text;
          results.push({
            sectionId: section.id,
            sectionTitle: sectionTitle,
            snippet: snippet
          });
        }
      });
    });

    if (results.length === 0) {
      searchResultsContainer.innerHTML = `<p class="card-text">No se encontraron resultados para "<strong>${escapeHtml(query)}</strong>".</p>`;
      return;
    }

    searchResultsContainer.innerHTML = results.slice(0, 10).map(res => `
      <div class="search-result-item" data-section="${res.sectionId}">
        <div class="search-result-title">${escapeHtml(res.sectionTitle)}</div>
        <div class="search-result-snippet">${escapeHtml(res.snippet)}</div>
      </div>
    `).join('');

    document.querySelectorAll('.search-result-item').forEach(item => {
      item.addEventListener('click', () => {
        const secId = item.getAttribute('data-section');
        window.location.hash = `#${secId}`;
        switchTab(`#${secId}`);
        closeSearchModal();
      });
    });
  }

  function openSearchModal() {
    if (searchModal) searchModal.classList.add('active');
  }

  function closeSearchModal() {
    if (searchModal) searchModal.classList.remove('active');
  }

  if (searchInput) {
    searchInput.addEventListener('focus', () => {
      openSearchModal();
      performSearch(searchInput.value);
    });

    searchInput.addEventListener('input', (e) => {
      openSearchModal();
      performSearch(e.target.value);
    });
  }

  if (searchCloseBtn) {
    searchCloseBtn.addEventListener('click', closeSearchModal);
  }

  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearchModal();
    });
  }

  // ------------------------------------------------------------------------
  // 4. Token & API Cost Calculator
  // ------------------------------------------------------------------------
  const calcText = document.getElementById('calc-text');
  const calcModel = document.getElementById('calc-model');
  const calcTokensDisplay = document.getElementById('calc-tokens');
  const calcCostDisplay = document.getElementById('calc-cost');

  // Cost per 1M tokens in USD (Input / Output rates)
  const MODEL_RATES = {
    'gpt-4o': { name: 'GPT-4o', inputPer1M: 2.50, outputPer1M: 10.00 },
    'o3-mini': { name: 'OpenAI o3-mini', inputPer1M: 1.10, outputPer1M: 4.40 },
    'claude-sonnet': { name: 'Claude 3.5 Sonnet', inputPer1M: 3.00, outputPer1M: 15.00 },
    'gemini-2-flash': { name: 'Gemini 2.0 Flash', inputPer1M: 0.10, outputPer1M: 0.40 },
    'gemini-pro': { name: 'Gemini 1.5 Pro', inputPer1M: 1.25, outputPer1M: 5.00 },
    'deepseek-r1': { name: 'DeepSeek R1 / V3', inputPer1M: 0.14, outputPer1M: 0.55 },
    'qwen-coder': { name: 'Qwen 2.5 Coder 32B', inputPer1M: 0.20, outputPer1M: 0.60 },
    'llama-3-70b': { name: 'Llama 3.3 70B (Hosted)', inputPer1M: 0.60, outputPer1M: 0.80 },
    'mistral-large': { name: 'Mistral Large 2', inputPer1M: 2.00, outputPer1M: 6.00 },
    'phi-4': { name: 'Phi-4 (Hosted)', inputPer1M: 0.15, outputPer1M: 0.30 },
    'cohere-command': { name: 'Cohere Command R+', inputPer1M: 2.50, outputPer1M: 10.00 },
    'amazon-nova': { name: 'Amazon Nova Pro', inputPer1M: 0.80, outputPer1M: 3.20 }
  };

  function updateCalculator() {
    if (!calcText || !calcModel) return;

    const text = calcText.value || '';
    const selectedModelKey = calcModel.value;
    const modelInfo = MODEL_RATES[selectedModelKey] || MODEL_RATES['gpt-4o'];

    // Approx rule of thumb: ~4 characters per token in Spanish/English
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const estTokens = Math.ceil(chars > 0 ? chars / 3.6 : 0);

    // Assume typical output is 50% length of input for prompt response
    const outputTokens = Math.ceil(estTokens * 0.5);

    const inputCost = (estTokens / 1000000) * modelInfo.inputPer1M;
    const outputCost = (outputTokens / 1000000) * modelInfo.outputPer1M;
    const totalCost = inputCost + outputCost;

    if (calcTokensDisplay) calcTokensDisplay.innerText = estTokens.toLocaleString();
    if (calcCostDisplay) calcCostDisplay.innerText = `$${totalCost.toFixed(5)}`;
  }

  if (calcText) calcText.addEventListener('input', updateCalculator);
  if (calcModel) calcModel.addEventListener('change', updateCalculator);

  // Initial calculation trigger
  updateCalculator();

  // ------------------------------------------------------------------------
  // 5. Interactive Prompt Engineering Playground
  // ------------------------------------------------------------------------
  const promptRole = document.getElementById('prompt-role');
  const promptTask = document.getElementById('prompt-task');
  const promptContext = document.getElementById('prompt-context');
  const promptOutputFormat = document.getElementById('prompt-format');
  const promptPreview = document.getElementById('prompt-preview');
  const promptCopyBtn = document.getElementById('prompt-copy-btn');

  function generatePromptPreview() {
    if (!promptPreview) return;

    const role = promptRole ? promptRole.value : 'Experto en IA';
    const task = promptTask ? promptTask.value : 'Resumir el siguiente texto';
    const context = promptContext ? promptContext.value : 'Provee 3 puntos clave accionables.';
    const format = promptOutputFormat ? promptOutputFormat.value : 'Markdown con bullets';

    const formattedPrompt = `[ROL]: Actúa como un ${role}.
[OBJETIVO]: Tu tarea principal es: ${task}.
[CONTEXTO Y RESTRICCIONES]:
- ${context}
- Si no sabes una respuesta con certeza, indica que no dispones de suficiente información.

[FORMATO DE SALIDA DEBERÁ SER]: ${format}.

[ENTRADA]:
"""
<Ingresa tu texto aquí>
"""`;

    promptPreview.innerText = formattedPrompt;
  }

  [promptRole, promptTask, promptContext, promptOutputFormat].forEach(elem => {
    if (elem) elem.addEventListener('input', generatePromptPreview);
  });

  generatePromptPreview();

  if (promptCopyBtn) {
    promptCopyBtn.addEventListener('click', () => {
      if (promptPreview) {
        navigator.clipboard.writeText(promptPreview.innerText).then(() => {
          const originalText = promptCopyBtn.innerText;
          promptCopyBtn.innerText = '¡Copiado! ✓';
          promptCopyBtn.style.background = 'var(--accent-green)';
          setTimeout(() => {
            promptCopyBtn.innerText = originalText;
            promptCopyBtn.style.background = '';
          }, 2000);
        });
      }
    });
  }

  // ------------------------------------------------------------------------
  // 6. Interactive LLM Knowledge Quiz
  // ------------------------------------------------------------------------
  const QUIZ_DATA = [
    {
      q: "1. ¿Cuál es el mecanismo clave introducido en la arquitectura Transformer en 2017?",
      options: ["Convolutional Layers", "Self-Attention Mechanism", "Recurrent Backpropagation", "Generative Adversarial Nets"],
      answer: 1,
      explain: "El mecanismo de Self-Attention permite que el modelo sondere la relevancia relativa de cada token frente a los demás en toda la secuencia."
    },
    {
      q: "2. ¿Qué significa RLHF en la fase de alineación de un LLM?",
      options: ["Reinforcement Learning from Human Feedback", "Randomized Layer Scaling for Heavy Features", "Recursive Logic for High Frequency", "Real-Time Language Hybrid Framework"],
      answer: 0,
      explain: "RLHF entrena una función de recompensa basada en preferencias humanas para orientar el comportamiento del modelo hacia respuestas útiles y seguras."
    },
    {
      q: "3. En RAG (Retrieval-Augmented Generation), ¿qué elemento convierte el texto en vectores densos?",
      options: ["Tokenizer", "Embedding Model", "Softmax Layer", "Quantizer GGUF"],
      answer: 1,
      explain: "Un modelo de embeddings transforma pasajes de texto en vectores matemáticos densos capturando su significado semántico."
    },
    {
      q: "4. ¿Qué técnica permite ejecutar modelos LLM en hardware local reduciendo la precisión de sus pesos (ej. de FP16 a INT4)?",
      options: ["SFT (Supervised Fine-Tuning)", "Temperature Scaling", "Quantization (Cuantización)", "Prompt Injection"],
      answer: 2,
      explain: "La cuantización (como GGUF o AWQ) comprime los pesos del modelo a 4 o 8 bits reduciendo drásticamente el consumo de VRAM y memoria RAM."
    },
    {
      q: "5. ¿Qué hiperparámetro controla la aleatoriedad en el muestreo de tokens durante la inferencia?",
      options: ["Top-K", "Temperature (Temperatura)", "Learning Rate", "Batch Size"],
      answer: 1,
      explain: "Valores bajos de Temperatura (ej. 0.1) producen salidas deterministas; valores altos (ej. 0.8) incrementan la creatividad y variabilidad."
    }
  ];

  const quizContainer = document.getElementById('quiz-questions-container');
  const quizScoreBox = document.getElementById('quiz-score-box');

  if (quizContainer) {
    let userAnswers = {};

    quizContainer.innerHTML = QUIZ_DATA.map((item, idx) => `
      <div class="quiz-question-card" id="quiz-q-${idx}">
        <h4 style="margin-bottom:0.75rem; font-weight:700;">${item.q}</h4>
        <div>
          ${item.options.map((opt, optIdx) => `
            <button class="quiz-option" data-q="${idx}" data-opt="${optIdx}">${opt}</button>
          `).join('')}
        </div>
        <div class="quiz-feedback" id="quiz-fb-${idx}"></div>
      </div>
    `).join('');

    document.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => {
        const qIdx = parseInt(btn.getAttribute('data-q'));
        const optIdx = parseInt(btn.getAttribute('data-opt'));
        const qData = QUIZ_DATA[qIdx];
        const fbBox = document.getElementById(`quiz-fb-${qIdx}`);
        const parentCard = document.getElementById(`quiz-q-${qIdx}`);

        // Prevent re-answering
        if (userAnswers[qIdx] !== undefined) return;
        userAnswers[qIdx] = optIdx;

        const optionsInCard = parentCard.querySelectorAll('.quiz-option');

        if (optIdx === qData.answer) {
          btn.classList.add('correct');
          fbBox.innerHTML = `<span style="color:var(--accent-green)">¡Correcto! ✓</span> ${qData.explain}`;
        } else {
          btn.classList.add('incorrect');
          optionsInCard[qData.answer].classList.add('correct');
          fbBox.innerHTML = `<span style="color:#ef4444">Incorrecto.</span> ${qData.explain}`;
        }

        // Check if all answered
        if (Object.keys(userAnswers).length === QUIZ_DATA.length) {
          let correctCount = 0;
          QUIZ_DATA.forEach((q, i) => {
            if (userAnswers[i] === q.answer) correctCount++;
          });
          if (quizScoreBox) {
            quizScoreBox.innerHTML = `
              <div class="metric-box" style="margin-top:1rem; border-color:var(--accent-cyan);">
                <div class="metric-value">${correctCount} / ${QUIZ_DATA.length}</div>
                <div class="metric-label">Puntuación Final en el Quiz</div>
              </div>
            `;
          }
        }
      });
    });
  }

  // ------------------------------------------------------------------------
  // 7. General Code Copy Buttons & Back to Top
  // ------------------------------------------------------------------------
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const codeBlock = btn.closest('.code-block');
      if (codeBlock) {
        const textToCopy = codeBlock.innerText.replace('Copiar', '').trim();
        navigator.clipboard.writeText(textToCopy).then(() => {
          btn.innerText = '¡Copiado!';
          setTimeout(() => btn.innerText = 'Copiar', 2000);
        });
      }
    });
  });

  const backToTopBtn = document.getElementById('back-to-top-btn');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn?.classList.add('visible');
    } else {
      backToTopBtn?.classList.remove('visible');
    }
  });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ------------------------------------------------------------------------
  // 8. LLM Catalog Category Filter
  // ------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const modelCards = document.querySelectorAll('.model-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      modelCards.forEach(card => {
        const categories = (card.getAttribute('data-category') || '').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Helper HTML Escaper
  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }
});
