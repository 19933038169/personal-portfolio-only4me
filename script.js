/* ========================================
   卡片 3D 跟随鼠标倾斜效果
   ======================================== */

function initCardTilt() {
  const cards = document.querySelectorAll('.card-hover:not(#match-panel)');

  cards.forEach((card) => {
    let targetRotateX = 0;
    let targetRotateY = 0;
    let currentRotateX = 0;
    let currentRotateY = 0;
    let isHovering = false;
    let rafId = null;
    let liftProgress = 0;

    card.addEventListener('mouseenter', () => {
      isHovering = true;
      card.classList.add('tilting');
    });

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const distFromCenterX = Math.abs(x - centerX) / centerX;
      const distFromCenterY = (y - centerY) / centerY;

      let tiltStrength = 1;
      if (distFromCenterX < 0.6) {
        const t = distFromCenterX / 0.6;
        tiltStrength = Math.pow(t, 1.5);
      }

      targetRotateY = ((x - centerX) / centerX) * 8 * tiltStrength;
      targetRotateX = -(distFromCenterY) * 8 * tiltStrength;

      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    });

    function animate() {
      const diffX = targetRotateX - currentRotateX;
      const diffY = targetRotateY - currentRotateY;
      const dist = Math.sqrt(diffX * diffX + diffY * diffY);

      let lerp;
      if (isHovering) {
        if (dist > 15) {
          lerp = 0.19;
        } else if (dist > 5) {
          lerp = 0.082;
        } else if (dist > 1) {
          lerp = 0.028;
        } else {
          lerp = 0.01;
        }
      } else {
        if (dist > 15) {
          lerp = 0.13;
        } else if (dist > 5) {
          lerp = 0.06;
        } else if (dist > 1) {
          lerp = 0.022;
        } else {
          lerp = 0.008;
        }
      }

      currentRotateX += diffX * lerp;
      currentRotateY += diffY * lerp;

      let liftLerp;
      if (isHovering) {
        if (liftProgress < 0.7) {
          liftLerp = 0.06;
        } else {
          liftLerp = 0.032;
        }
        liftProgress = Math.min(1, liftProgress + liftLerp);
      } else {
        if (liftProgress > 0.5) {
          liftLerp = 0.065;
        } else if (liftProgress > 0.1) {
          liftLerp = 0.035;
        } else {
          liftLerp = 0.015;
        }
        liftProgress = Math.max(0, liftProgress - liftLerp);
      }
      liftProgress = Math.max(0, Math.min(1, liftProgress));

      const liftAmount = 8 * (1 - Math.pow(1 - liftProgress, 4));

      const shadowX = currentRotateY * 0.8;
      const shadowY = -currentRotateX * 0.8 + liftAmount * 0.5;
      const shadowBlur = 16 + liftAmount * 0.8;
      const shadowAlpha = 0.08 + liftProgress * 0.12;

      card.style.transform = `translateY(-${liftAmount}px) rotateX(${currentRotateX}deg) rotateY(${currentRotateY}deg)`;
      card.style.boxShadow = `${shadowX}px ${shadowY}px ${shadowBlur}px rgba(0, 0, 0, ${shadowAlpha})`;

      const dx = Math.abs(targetRotateX - currentRotateX);
      const dy = Math.abs(targetRotateY - currentRotateY);

      if (isHovering) {
        if (dx > 0.05 || dy > 0.05 || liftProgress < 0.99) {
          rafId = requestAnimationFrame(animate);
        } else {
          rafId = null;
        }
      } else {
        if (liftProgress > 0.01 || dx > 0.1 || dy > 0.1) {
          rafId = requestAnimationFrame(animate);
        } else {
          card.style.transform = '';
          card.style.boxShadow = '';
          card.classList.remove('tilting');
          targetRotateX = 0;
          targetRotateY = 0;
          currentRotateX = 0;
          currentRotateY = 0;
          liftProgress = 0;
          rafId = null;
        }
      }
    }

    card.addEventListener('mouseleave', () => {
      isHovering = false;
      targetRotateX = 0;
      targetRotateY = 0;

      if (!rafId) {
        rafId = requestAnimationFrame(animate);
      }
    });
  });
}

/* ========================================
   输入框跟随鼠标倾斜效果
   ======================================== */

function initInputTilt() {
  const inputRow = document.querySelector('.match-input-row');
  const matchInput = inputRow?.querySelector('.match-input');
  if (!inputRow || !matchInput) return;

  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;
  let rafId = null;
  const maxMove = 8;

  inputRow.addEventListener('mousemove', (e) => {
    const rect = inputRow.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    targetX = ((e.clientX - rect.left - centerX) / centerX) * maxMove;
    targetY = ((e.clientY - rect.top - centerY) / centerY) * maxMove;

    if (!rafId) {
      rafId = requestAnimationFrame(animate);
    }
  });

  inputRow.addEventListener('mouseleave', () => {
    targetX = 0;
    targetY = 0;
    if (!rafId) {
      rafId = requestAnimationFrame(animate);
    }
  });

  function animate() {
    currentX += (targetX - currentX) * 0.1;
    currentY += (targetY - currentY) * 0.1;
    matchInput.style.transform = `translate(${currentX}px, ${currentY}px)`;

    if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
      rafId = requestAnimationFrame(animate);
    } else {
      matchInput.style.transform = '';
      rafId = null;
    }
  }
}

/* ========================================
   页面加载入场动画
   ======================================== */

const entranceAnimations = [
  { selector: '.hero .location-pill', class: 'animate-fadeInUp', delay: 0 },
  { selector: '.hero h1', class: 'animate-fadeInUp', delay: 100 },
  { selector: '.hero .hero-role', class: 'animate-fadeInUp', delay: 200 },
  { selector: '.hero .hero-summary', class: 'animate-fadeInUp', delay: 300 },
  { selector: '.hero .hero-actions', class: 'animate-fadeInUp', delay: 400 },
  { selector: '.hero .profile-panel', class: 'animate-fadeInRight', delay: 150 },
];

function initEntranceAnimations() {
  entranceAnimations.forEach(({ selector, class: animClass, delay }) => {
    const el = document.querySelector(selector);
    if (el) {
      el.classList.add('animate-on-load', animClass);
      setTimeout(() => {
        el.style.animationDelay = `${delay}ms`;
        el.classList.add(animClass);
      }, 10);
    }
  });
}

/* ========================================
   导航功能
   ======================================== */

const body = document.body;
const header = document.querySelector("[data-header]");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = Array.from(document.querySelectorAll(".nav-list a"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

// 移动端导航切换
navToggle?.addEventListener("click", () => {
  const isOpen = body.classList.toggle("nav-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    body.classList.remove("nav-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

// 导航栏状态
const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 8);
};

// 导航高亮
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  {
    rootMargin: "-36% 0px -54% 0px",
    threshold: 0,
  }
);

sections.forEach((section) => navObserver.observe(section));
setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

/* ========================================
   Apple 风格滚动触发动画
   ======================================== */

const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        scrollObserver.unobserve(entry.target);
      }
    });
  },
  {
    root: null,
    rootMargin: "0px 0px -80px 0px",
    threshold: 0.15,
  }
);

function initScrollReveal() {
  const sectionHeadings = document.querySelectorAll(".section-heading");
  sectionHeadings.forEach((el) => {
    el.classList.add("scroll-reveal", "reveal-up");
    scrollObserver.observe(el);
  });

  const aboutCards = document.querySelectorAll("#about .compact-card");
  aboutCards.forEach((card, index) => {
    card.classList.add("scroll-reveal", "reveal-up", `scroll-reveal-delay-${index + 1}`);
    scrollObserver.observe(card);
  });

  const educationCard = document.querySelector("#education .education-card");
  if (educationCard) {
    educationCard.classList.add("scroll-reveal", "reveal-left");
    scrollObserver.observe(educationCard);
  }

  const experienceCard = document.querySelector("#experience .timeline-card");
  if (experienceCard) {
    experienceCard.classList.add("scroll-reveal", "reveal-right");
    scrollObserver.observe(experienceCard);
  }

  const projectCards = document.querySelectorAll("#projects .project-card");
  projectCards.forEach((card, index) => {
    card.classList.add("scroll-reveal", "reveal-up", `scroll-reveal-delay-${index + 1}`);
    scrollObserver.observe(card);
  });

  const skillCards = document.querySelectorAll("#skills .big-card");
  skillCards.forEach((card, index) => {
    card.classList.add("scroll-reveal", "reveal-up", `scroll-reveal-delay-${index + 1}`);
    scrollObserver.observe(card);
  });

  const contactCard = document.querySelector("#contact .contact-card");
  if (contactCard) {
    contactCard.classList.add("scroll-reveal", "reveal-up");
    scrollObserver.observe(contactCard);
  }
}

/* ========================================
   导航进度指示器
   ======================================== */

function initNavProgress() {
  const progressBar = document.createElement("div");
  progressBar.className = "nav-progress";
  document.body.appendChild(progressBar);

  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
}

/* ========================================
   平滑滚动增强
   ======================================== */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href === "#") return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const headerOffset = 100;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});

/* ========================================
   页面加载完成后初始化
   ======================================== */

function init() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    document.querySelectorAll(".animate-on-load, .scroll-reveal").forEach((el) => {
      el.classList.add("visible");
      el.style.opacity = "1";
      el.style.transform = "none";
    });
  } else {
    initCardTilt();
    initEntranceAnimations();
    initScrollReveal();
    initNavProgress();
    initInputTilt();
  }

  initJobMatch();
}

/* ========================================
   岗位匹配度检测功能
   ======================================== */

function initJobMatch() {
  const panel = document.getElementById('match-panel');
  const card = panel?.querySelector('.match-card');
  if (!panel || !card) return;
  const frontFace = card.querySelector('.match-front');
  if (!frontFace) return;

  const floatingPanel = document.createElement('aside');
  floatingPanel.className = 'profile-panel match-floating-panel';
  floatingPanel.setAttribute('aria-hidden', 'true');
  floatingPanel.innerHTML = `
    <div class="match-card">
      <div class="match-front"></div>
      <div class="match-back"></div>
    </div>
`;
document.body.appendChild(floatingPanel);

const floatingCard = floatingPanel.querySelector('.match-card');
const floatingFrontFace = floatingPanel.querySelector('.match-front');
const floatingBackFace = floatingPanel.querySelector('.match-back');
if (!floatingCard || !floatingFrontFace || !floatingBackFace) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let isExpanded = false;
  let isSubmitting = false;
  let overlay = null;
  let activeRequestId = 0;

  function createOverlay() {
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'match-overlay';
      document.body.appendChild(overlay);
      overlay.addEventListener('click', () => resetCard());
    }
    return overlay;
  }

  function escapeHtml(text) {
    return String(text)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function getPreviewText(text) {
    if (!text) return '等待输入岗位信息';
    return text.length > 80 ? `${text.slice(0, 80)}...` : text;
  }

  function getFrontTemplate(value = '') {
    return `
      <div class="match-shell">
        <div class="match-face-top">
          <span class="match-eyebrow">AI Match</span>
        </div>
        <div class="match-search-wrap">
          <div class="match-prompt">
            <svg class="match-icon"><use href="#icon-sparkle"></use></svg>
            <h3>输入岗位 JD</h3>
          </div>
          <div class="match-input-row">
            <input
              type="text"
              class="match-input"
              id="jd-input"
              placeholder="例如：ERP实施工程师、数据分析员..."
              autocomplete="off"
              value="${escapeHtml(value)}"
            />
            <button type="button" class="match-submit" id="match-submit" aria-label="开始匹配">
              <svg class="match-submit-icon" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
          <p class="match-hint">输入岗位描述，AI帮你分析匹配度</p>
        </div>
      </div>
    `;
  }

  function getBackTemplate() {
    return `
      <div class="match-shell match-shell-back">
        <div class="match-result-header">
          <div>
            <span class="match-eyebrow">Match Result</span>
            <h3>岗位匹配概览</h3>
          </div>
          <button class="match-reset" id="match-reset" aria-label="重新搜索">
            <svg><use href="#icon-arrow"></use></svg>
          </button>
        </div>
        <div class="match-overview">
          <div class="match-summary">
            <span class="match-summary-head"><svg><use href="#icon-sparkle"></use></svg>综合判断</span>
            <p id="match-summary-text"></p>
          </div>
        </div>
        <div class="match-scores">
          <div class="match-score-item">
            <div class="match-score-label">
              <span><svg><use href="#icon-code"></use></svg>技能匹配</span>
              <span class="match-score-value" data-score="skill">--</span>
            </div>
            <div class="match-progress-track">
              <div class="match-progress-bar" data-dimension="skill"></div>
            </div>
            <p class="match-score-desc" data-desc="skill"></p>
          </div>
          <div class="match-score-item">
            <div class="match-score-label">
              <span><svg><use href="#icon-brain"></use></svg>素养匹配</span>
              <span class="match-score-value" data-score="quality">--</span>
            </div>
            <div class="match-progress-track">
              <div class="match-progress-bar" data-dimension="quality"></div>
            </div>
            <p class="match-score-desc" data-desc="quality"></p>
          </div>
          <div class="match-score-item">
            <div class="match-score-label">
              <span><svg><use href="#icon-handshake"></use></svg>价值观匹配</span>
              <span class="match-score-value" data-score="value">--</span>
            </div>
            <div class="match-progress-track">
              <div class="match-progress-bar" data-dimension="value"></div>
            </div>
            <p class="match-score-desc" data-desc="value"></p>
          </div>
        </div>
      </div>
    `;
  }

  function getLoadingTemplate(jdText) {
    return `
      <div class="match-shell">
        <span class="match-eyebrow">Analyzing</span>
        <div class="match-loading visible">
          <div class="match-spinner"></div>
          <h3>正在分析岗位匹配度</h3>
        </div>
      </div>
    `;
  }

  function renderFront(value = '') {
    frontFace.innerHTML = getFrontTemplate(value);
  }

  function renderBack() {
    floatingBackFace.innerHTML = getBackTemplate();
  }

  function showLoading(jdText) {
    floatingBackFace.innerHTML = getLoadingTemplate(jdText);
  }

function renderFloatingFront(value = '') {
  floatingFrontFace.innerHTML = getFrontTemplate(value);
}

function setExpandedLayout() {
    const rect = panel.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    const horizontalInset = viewportWidth <= 560 ? 26 : viewportWidth <= 820 ? 40 : 72;
    const verticalInset = viewportWidth <= 560 ? 32 : viewportWidth <= 820 ? 44 : 72;
    const desktopPreferredWidth = Math.max(880, Math.round(viewportWidth * 0.68));
    const desktopPreferredHeight = Math.min(620, viewportHeight - verticalInset);
    const targetWidth = Math.min(
      viewportWidth - horizontalInset,
      viewportWidth <= 820 ? 620 : desktopPreferredWidth
    );
    const targetHeight = Math.min(
      viewportHeight - verticalInset,
      viewportWidth <= 560 ? 760 : viewportWidth <= 820 ? 780 : desktopPreferredHeight
    );
    const targetTop = Math.max(12, (viewportHeight - targetHeight) / 2);
    const targetLeft = Math.max(12, (viewportWidth - targetWidth) / 2);

    floatingPanel.style.setProperty('--match-origin-top', `${rect.top}px`);
    floatingPanel.style.setProperty('--match-origin-left', `${rect.left}px`);
    floatingPanel.style.setProperty('--match-origin-width', `${rect.width}px`);
    floatingPanel.style.setProperty('--match-origin-height', `${rect.height}px`);
    floatingPanel.style.setProperty('--match-target-top', `${targetTop}px`);
    floatingPanel.style.setProperty('--match-target-left', `${targetLeft}px`);
    floatingPanel.style.setProperty('--match-target-width', `${targetWidth}px`);
    floatingPanel.style.setProperty('--match-target-height', `${targetHeight}px`);
  }

  function clearExpandedLayout() {
    floatingPanel.style.removeProperty('--match-origin-top');
    floatingPanel.style.removeProperty('--match-origin-left');
    floatingPanel.style.removeProperty('--match-origin-width');
    floatingPanel.style.removeProperty('--match-origin-height');
    floatingPanel.style.removeProperty('--match-target-top');
    floatingPanel.style.removeProperty('--match-target-left');
    floatingPanel.style.removeProperty('--match-target-width');
    floatingPanel.style.removeProperty('--match-target-height');
  }

  function expandCard() {
    overlay = createOverlay();
    overlay.classList.add('visible');
    setExpandedLayout();
    floatingPanel.classList.add('visible', 'expanded');
    document.body.classList.add('match-expanded');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        floatingPanel.classList.add('match-focus');
        floatingCard.classList.add('flipping');
        isExpanded = true;
      });
    });
  }

  function collapseCard() {
    floatingPanel.classList.remove('match-focus');
    if (overlay) {
      overlay.classList.remove('visible');
    }
    isExpanded = false;
  }

  function cleanupAfterCollapse() {
    floatingCard.classList.remove('flipping');
    floatingPanel.classList.remove('expanded', 'visible');
    clearExpandedLayout();
    document.body.classList.remove('match-expanded');
  }

  function resetCard() {
    activeRequestId += 1;
    isSubmitting = false;
    floatingBackFace.classList.add('match-content-hidden');
    panel.classList.add('match-fade-out');
    collapseCard();
    const wait = prefersReducedMotion ? 0 : 980;
    setTimeout(() => {
      panel.classList.remove('match-fade-out');
      floatingCard.classList.remove('flipping');
      floatingPanel.classList.remove('expanded', 'visible');
      clearExpandedLayout();
      document.body.classList.remove('match-expanded');
      floatingBackFace.classList.remove('match-content-hidden');
      renderFront('');
      renderBack();
      bindElements();
    }, wait);
  }

  function showResults(data, jdText) {
    renderBack();
    bindElements();
    const backContent = floatingPanel.querySelector('.match-back');
    const header = backContent?.querySelector('.match-result-header');
    const overview = backContent?.querySelector('.match-overview');
    const scores = backContent?.querySelector('.match-scores');
    const summary = backContent?.querySelector('.match-summary');

    // 批量添加 reveal 类
    [header, overview, scores, summary].forEach((el, i) => {
      if (el) {
        el.classList.add('match-reveal');
        setTimeout(() => el.classList.add('revealed'), i * 80);
      }
    });

    const dimensions = ['skill', 'quality', 'value'];
    dimensions.forEach(dim => {
      const bar = floatingCard.querySelector(`.match-progress-bar[data-dimension="${dim}"]`);
      const valueEl = floatingCard.querySelector(`[data-score="${dim}"]`);
      const descEl = floatingCard.querySelector(`[data-desc="${dim}"]`);
      if (bar && data[dim]?.score !== undefined) {
        bar.style.setProperty('--final-width', `${data[dim].score}%`);
        setTimeout(() => { bar.style.width = `${data[dim].score}%`; }, 120);
      }
      if (valueEl && data[dim]?.score !== undefined) {
        animateValue(valueEl, 0, data[dim].score, 1200);
      }
      if (descEl && data[dim]?.description) {
        descEl.textContent = data[dim].description;
      }
    });
    const summaryEl = floatingPanel.querySelector('#match-summary-text');
    if (summaryEl && data.summary) {
      setTimeout(() => { summaryEl.textContent = data.summary; }, 420);
    }
  }

  function animateValue(el, start, end, duration) {
    if (prefersReducedMotion) {
      el.textContent = `${end}%`;
      return;
    }
    const startTime = performance.now();
    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (end - start) * easeProgress);
      el.textContent = `${current}%`;
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    requestAnimationFrame(update);
  }

  async function fetchMatchScore(jdText) {
    const API_ENDPOINT = 'https://api.minimaxi.com/v1/chat/completions';
    const API_KEY = 'Bearer sk-cp-bHwjEjc3R2vYIMO-g4hWY3EJ9FMZJV92mdTVO18uM8heZpLHzLNDavK4f1OXwxvfrXoY8JlK9Gu2uUrGtey_9JsadH5rUK1gMDQ8NhOEkALWCECGdcXoigI';
    const systemPrompt = `你是一个帮助HR评估候选人与岗位匹配度的助手。候选人信息：张冉，管理科学与工程硕士在读，物流管理本科，求职方向是数据分析、商业分析、ERP实施、产品运营。技能包括Python(pandas/numpy/matplotlib)、SQL、Excel、Stata和ERP实施经验（用友网络实习）。素养方面学习驱动力强，习惯研究底层逻辑，理性结构化思维。如果用户输入与求职方向完全不相关，请返回：{"skill":{"score":0,"description":"不太相关"},"quality":{"score":0,"description":"不太匹配"},"value":{"score":0,"description":"关联度低"},"summary":"你输入的内容跟岗位匹配分析不太搭，换个正经岗位JD试试？"}返回格式必须严格JSON：{"skill":{"score":数字(0-100),"description":"一句话评价"},"quality":{"score":数字(0-100),"description":"一句话评价"},"value":{"score":数字(0-100),"description":"一句话评价"},"summary":"综合评价一段话"}`;
    try {
      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': API_KEY },
        body: JSON.stringify({
          model: 'MiniMax-M2.7',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: `请分析我与以下岗位的匹配度：\n\n岗位描述：\n${jdText}\n\n请返回JSON格式结果。` }
          ],
          temperature: 0.3,
          max_tokens: 800
        })
      });
      const data = await response.json();
      return parseAIResponse(data);
    } catch (error) {
      console.error('API调用失败:', error);
      return getMockMatchData();
    }
  }

  function parseAIResponse(data) {
    try {
      const content = data.choices?.[0]?.message?.content;
      if (content) {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) return JSON.parse(jsonMatch[0]);
      }
      throw new Error('无法解析API响应');
    } catch (error) {
      console.error('解析失败，使用模拟数据:', error);
      return getMockMatchData();
    }
  }

  function getMockMatchData() {
    return {
      skill: { score: Math.floor(Math.random() * 30) + 65, description: '具备Python、Stata数据分析和ERP系统实施经验' },
      quality: { score: Math.floor(Math.random() * 25) + 70, description: '责任心强，善于沟通协作' },
      value: { score: Math.floor(Math.random() * 20) + 78, description: '职业目标清晰，对ERP实施方向有浓厚兴趣' },
      summary: '综合来看，你与该岗位有较高的匹配度。'
    };
  }

  function handleSubmit() {
    if (isSubmitting) return;
    const jdInputCurrent = document.getElementById('jd-input');
    const jdText = jdInputCurrent?.value.trim();
    if (!jdText) {
      jdInputCurrent?.focus();
      return;
    }

    activeRequestId += 1;
    const requestId = activeRequestId;
    isSubmitting = true;
    renderFloatingFront(jdText);
    showLoading(jdText);
    expandCard();
    const wait = prefersReducedMotion ? 0 : 760;
    setTimeout(async () => {
      const data = await fetchMatchScore(jdText);
      if (requestId !== activeRequestId) return;
      showResults(data, jdText);
      isSubmitting = false;
    }, wait);
  }

  function bindElements() {
    const input = document.getElementById('jd-input');
    const btn = document.getElementById('match-submit');
    const resetBtn = floatingPanel.querySelector('#match-reset');
    input?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit();
      }
    });
    btn?.addEventListener('click', handleSubmit);
    resetBtn?.addEventListener('click', resetCard);
  }

  function onKeyDown(e) {
    if (e.key === 'Escape' && isExpanded) {
      resetCard();
    }
  }

  renderFront();
  renderFloatingFront();
  renderBack();
  bindElements();
  document.addEventListener('keydown', onKeyDown);
}

// DOM 加载完成后执行
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
