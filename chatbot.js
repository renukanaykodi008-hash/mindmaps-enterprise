/**
 * Mindmaps Technologies - Enterprise Suite (v3.2)
 * 1. Minimalist Corporate AI Assistant (Executive Navy & Subtle Electric Blue)
 * 2. Infosys-Style Full-Width Enterprise Cookie Banner (Matched to Mindmaps Color Palette)
 */
(function () {
  // Ensure Font Awesome
  if (!document.getElementById('mm-font-awesome')) {
    const fa = document.createElement('link');
    fa.id = 'mm-font-awesome';
    fa.rel = 'stylesheet';
    fa.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(fa);
  }

  // Inject Refined Corporate Styles
  const style = document.createElement('style');
  style.textContent = `
    /* ======================================================== */
    /* 1. CORPORATE AI ASSISTANT BUTTON (MINIMALIST & CLASSY)   */
    /* ======================================================== */
    #mm-chatbot-widget {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 999999;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      transition: bottom 0.35s cubic-bezier(0.16, 1, 0.3, 1);
    }
    body.mm-cookie-visible #mm-chatbot-widget {
      bottom: 108px;
    }
    body.mm-cookie-visible #mm-chat-window {
      bottom: 180px;
    }
    @media (max-width: 767px) {
      body.mm-cookie-visible #mm-chatbot-widget {
        bottom: 156px;
      }
      body.mm-cookie-visible #mm-chat-window {
        bottom: 224px;
      }
    }

    .mm-corp-btn {
      width: 58px;
      height: 58px;
      border-radius: 50%;
      background: linear-gradient(145deg, #0A1128, #001A4D);
      border: 1.5px solid rgba(0, 160, 243, 0.4);
      box-shadow: 0 10px 25px rgba(0, 13, 51, 0.6), 0 0 20px rgba(0, 160, 243, 0.25);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
      user-select: none;
    }
    .mm-corp-btn:hover {
      transform: scale(1.06) translateY(-2px);
      border-color: #00A0F3;
      box-shadow: 0 14px 30px rgba(0, 13, 51, 0.7), 0 0 25px rgba(0, 160, 243, 0.45);
    }
    .mm-corp-btn::before {
      content: '';
      position: absolute;
      inset: -3px;
      border-radius: 50%;
      border: 1.5px solid #00A0F3;
      opacity: 0.3;
      animation: mmSubtleRing 2.5s infinite ease-out;
    }
    @keyframes mmSubtleRing {
      0% { transform: scale(0.96); opacity: 0.5; }
      100% { transform: scale(1.18); opacity: 0; }
    }
    .mm-corp-icon {
      color: #00A0F3;
      font-size: 22px;
      transition: transform 0.25s, color 0.25s;
    }
    .mm-corp-btn:hover .mm-corp-icon {
      color: #38BDF8;
      transform: scale(1.1);
    }
    .mm-corp-status {
      position: absolute;
      top: 1px;
      right: 1px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #10B981;
      border: 2px solid #0A1128;
    }
    .mm-corp-tooltip {
      position: absolute;
      right: 70px;
      top: 50%;
      transform: translateY(-50%);
      background: #0A1128;
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #F8FAFC;
      font-size: 11.5px;
      font-weight: 600;
      padding: 6px 13px;
      border-radius: 12px;
      white-space: nowrap;
      pointer-events: none;
      box-shadow: 0 8px 24px rgba(0,0,0,0.5);
      opacity: 0;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .mm-corp-btn:hover .mm-corp-tooltip {
      opacity: 1;
      transform: translateY(-50%) translateX(-4px);
    }

    /* CHAT DRAWER */
    .mm-chat-window {
      position: fixed;
      bottom: 96px;
      right: 24px;
      width: 390px;
      max-width: calc(100vw - 32px);
      height: 590px;
      max-height: calc(100vh - 120px);
      background: #080E23;
      border: 1px solid rgba(0, 160, 243, 0.25);
      border-radius: 22px;
      box-shadow: 0 25px 70px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 160, 243, 0.12);
      display: flex;
      flex-direction: column;
      overflow: hidden;
      opacity: 0;
      transform: scale(0.92) translateY(20px);
      pointer-events: none;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      z-index: 999999;
    }
    .mm-chat-window.active {
      opacity: 1;
      transform: scale(1) translateY(0);
      pointer-events: auto;
    }
    .mm-chat-header {
      background: #0A1128;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      padding: 15px 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .mm-chat-messages {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      background: #060B1C;
    }
    .mm-chat-messages::-webkit-scrollbar { width: 5px; }
    .mm-chat-messages::-webkit-scrollbar-thumb { background: #1E293B; border-radius: 10px; }

    .mm-msg {
      max-width: 88%;
      font-size: 12.5px;
      line-height: 1.55;
      padding: 12px 15px;
      border-radius: 16px;
      word-break: break-word;
      animation: mmFadeIn 0.2s ease-out;
    }
    @keyframes mmFadeIn {
      from { opacity: 0; transform: translateY(5px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .mm-msg-bot {
      align-self: flex-start;
      background: #101935;
      border: 1px solid rgba(255, 255, 255, 0.08);
      color: #E2E8F0;
      border-bottom-left-radius: 4px;
    }
    .mm-msg-user {
      align-self: flex-end;
      background: #00A0F3;
      color: #FFFFFF;
      border-bottom-right-radius: 4px;
      box-shadow: 0 4px 12px rgba(0, 160, 243, 0.25);
    }
    .mm-chips-container {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }
    .mm-chip {
      background: rgba(0, 160, 243, 0.1);
      border: 1px solid rgba(0, 160, 243, 0.25);
      color: #7DD3FC;
      font-size: 11px;
      font-weight: 500;
      padding: 5px 11px;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.2s;
    }
    .mm-chip:hover {
      background: #00A0F3;
      color: #FFFFFF;
      transform: translateY(-1px);
    }
    .mm-chat-input-bar {
      padding: 12px 16px;
      background: #0A1128;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .mm-chat-input {
      flex: 1;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 14px;
      padding: 10px 14px;
      color: #FFFFFF;
      font-size: 12px;
      outline: none;
      transition: border-color 0.2s;
    }
    .mm-chat-input:focus { border-color: #00A0F3; }
    .mm-chat-send {
      width: 38px;
      height: 38px;
      border-radius: 12px;
      background: #00A0F3;
      border: none;
      color: #FFFFFF;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
    }
    .mm-chat-send:hover { background: #0088D4; transform: scale(1.05); }

    .mm-typing-dots {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 6px 12px;
    }
    .mm-typing-dot {
      width: 5px;
      height: 5px;
      background: #00A0F3;
      border-radius: 50%;
      animation: mmPulse 1.2s infinite ease-in-out;
    }
    .mm-typing-dot:nth-child(2) { animation-delay: 0.2s; }
    .mm-typing-dot:nth-child(3) { animation-delay: 0.4s; }
    @keyframes mmPulse {
      0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
      40% { transform: scale(1.2); opacity: 1; }
    }

    /* ======================================================== */
    /* 2. INFOSYS-STYLE FULL-WIDTH BOTTOM COOKIE DOCK BAR       */
    /* ======================================================== */
    #mm-infosys-cookie-bar {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      width: 100%;
      background: rgba(10, 17, 40, 0.98);
      backdrop-filter: blur(16px);
      border-top: 1px solid rgba(0, 160, 243, 0.3);
      box-shadow: 0 -10px 35px rgba(0, 0, 0, 0.6);
      z-index: 999998;
      font-family: 'Inter', sans-serif;
      transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s;
      transform: translateY(100%);
      opacity: 0;
    }
    #mm-infosys-cookie-bar.active {
      transform: translateY(0);
      opacity: 1;
    }

    .mm-cookie-inner {
      max-width: 1440px;
      margin: 0 auto;
      padding: 16px 24px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    @media (min-width: 768px) {
      .mm-cookie-inner {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
        padding: 18px 32px;
        gap: 28px;
      }
    }

    .mm-cookie-content {
      flex: 1;
    }
    .mm-cookie-headline {
      font-size: 13px;
      font-weight: 700;
      color: #FFFFFF;
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 4px;
    }
    .mm-cookie-text {
      font-size: 11.5px;
      line-height: 1.55;
      color: #94A3B8;
    }
    .mm-cookie-link {
      color: #00A0F3;
      text-decoration: underline;
      font-weight: 500;
      transition: color 0.2s;
    }
    .mm-cookie-link:hover {
      color: #38BDF8;
    }

    .mm-cookie-btns {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
      flex-wrap: wrap;
    }

    /* Infosys-Style Buttons with Mindmaps Colors */
    .mm-btn-accept-all {
      background: #00A0F3;
      color: #FFFFFF;
      font-size: 12px;
      font-weight: 700;
      padding: 9px 20px;
      border-radius: 8px;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.2s ease;
      white-space: nowrap;
      box-shadow: 0 4px 14px rgba(0, 160, 243, 0.3);
    }
    .mm-btn-accept-all:hover {
      background: #0088D4;
      transform: translateY(-1px);
      box-shadow: 0 6px 18px rgba(0, 160, 243, 0.45);
    }

    .mm-btn-reject-all {
      background: rgba(255, 255, 255, 0.05);
      color: #E2E8F0;
      font-size: 12px;
      font-weight: 600;
      padding: 9px 18px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      cursor: pointer;
      transition: all 0.2s ease;
      white-space: nowrap;
    }
    .mm-btn-reject-all:hover {
      background: rgba(255, 255, 255, 0.12);
      border-color: #00A0F3;
      color: #FFFFFF;
    }
  `;
  document.head.appendChild(style);

  // ==========================================
  // INJECT HTML: CORPORATE AI BUTTON
  // ==========================================
  const widgetContainer = document.createElement('div');
  widgetContainer.id = 'mm-chatbot-widget';
  widgetContainer.innerHTML = `
    <!-- REFINED CORPORATE AI BUTTON -->
    <button class="mm-corp-btn" id="mm-chat-trigger" title="Mindmaps Enterprise Assistant">
      <i class="fa-solid fa-headset mm-corp-icon" id="mm-chat-icon"></i>
      <div class="mm-corp-status"></div>
      <div class="mm-corp-tooltip">
        <i class="fa-solid fa-sparkles text-sky-400 text-[10px]"></i>
        <span>Mindmaps AI Assistant</span>
      </div>
    </button>

    <!-- CHAT WINDOW -->
    <div class="mm-chat-window" id="mm-chat-window">
      <!-- HEADER -->
      <div class="mm-chat-header">
        <div style="display: flex; align-items: center; gap: 10px;">
          <div style="width: 34px; height: 34px; border-radius: 10px; background: #00A0F3; display: flex; align-items: center; justify-content: center; font-weight: 800; color: #FFFFFF; font-size: 13px;">
            MM
          </div>
          <div>
            <div style="font-weight: 700; color: #FFFFFF; font-size: 13px; display: flex; align-items: center; gap: 6px;">
              <span>Mindmaps Enterprise Assistant</span>
              <span style="background: rgba(0, 160, 243, 0.15); color: #38BDF8; font-size: 9px; padding: 2px 6px; border-radius: 6px; font-weight: 600;">AI v3.2</span>
            </div>
            <div style="font-size: 10px; color: #94A3B8; display: flex; align-items: center; gap: 4px; margin-top: 1px;">
              <span style="width: 6px; height: 6px; border-radius: 50%; background: #10B981;"></span>
              Bengaluru Delivery Center • Online
            </div>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 4px;">
          <button id="mm-chat-reset" title="Reset Chat" style="background: transparent; border: none; color: #64748B; cursor: pointer; padding: 6px; font-size: 12px;">
            <i class="fa-solid fa-rotate-right"></i>
          </button>
          <button id="mm-chat-close" title="Close" style="background: transparent; border: none; color: #94A3B8; cursor: pointer; padding: 6px; font-size: 16px;">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      </div>

      <!-- MESSAGES -->
      <div class="mm-chat-messages" id="mm-chat-messages">
        <div class="mm-msg mm-msg-bot">
          <div style="font-weight: 700; color: #38BDF8; margin-bottom: 4px;">Welcome to Mindmaps Technologies 👋</div>
          How can our Bengaluru engineering team assist your technology roadmap today?
          <div class="mm-chips-container">
            <button class="mm-chip" onclick="window.mmSendChip('What AI solutions does Mindmaps build?')">⚡ Autonomous AI Labs</button>
            <button class="mm-chip" onclick="window.mmSendChip('Tell me about Sovereign Cloud & Security')">☁️ Sovereign Cloud</button>
            <button class="mm-chip" onclick="window.mmSendChip('Are there open engineering roles?')">💼 Career Openings</button>
            <button class="mm-chip" onclick="window.mmSendChip('How do I request a project proposal?')">📊 Enterprise Proposal</button>
          </div>
        </div>
      </div>

      <!-- INPUT BAR -->
      <div class="mm-chat-input-bar">
        <input type="text" class="mm-chat-input" id="mm-chat-input" placeholder="Ask about AI, Cloud, Careers, Proposal..." autocomplete="off">
        <button class="mm-chat-send" id="mm-chat-send" title="Send message">
          <i class="fa-solid fa-paper-plane text-xs"></i>
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(widgetContainer);

  // ==========================================
  // INJECT HTML: INFOSYS-STYLE BOTTOM COOKIE BAR
  // ==========================================
  const cookieBar = document.createElement('div');
  cookieBar.id = 'mm-infosys-cookie-bar';
  cookieBar.innerHTML = `
    <div class="mm-cookie-inner">
      <div class="mm-cookie-content">
        <div class="mm-cookie-headline">
          <i class="fa-solid fa-cookie-bite text-sky-400"></i>
          <span>We Value Your Privacy & Experience</span>
        </div>
        <p class="mm-cookie-text">
          Mindmaps Technologies uses cookies to personalize content, maintain secure sessions, and analyze enterprise site performance in accordance with ISO/IEC standards. By clicking "Accept All Cookies", you consent to our storage of cookies. Review our <a href="cookie-policy.html" class="mm-cookie-link">Cookie Policy</a> and <a href="privacy-policy.html" class="mm-cookie-link">Privacy Statement</a>.
        </p>
      </div>
      <div class="mm-cookie-btns">
        <button class="mm-btn-accept-all" onclick="window.mmHandleCookie('accepted')">Accept All Cookies</button>
        <button class="mm-btn-reject-all" onclick="window.mmHandleCookie('rejected')">Reject All</button>
      </div>
    </div>
  `;
  document.body.appendChild(cookieBar);

  // Check Cookie Consent in LocalStorage (v3 key ensures immediate visibility)
  const consent = localStorage.getItem('mm_cookie_consent_v3');
  if (!consent) {
    setTimeout(() => {
      cookieBar.classList.add('active');
      document.body.classList.add('mm-cookie-visible');
    }, 500);
  }

  window.mmHandleCookie = function (choice) {
    localStorage.setItem('mm_cookie_consent_v3', choice);
    cookieBar.classList.remove('active');
    document.body.classList.remove('mm-cookie-visible');
  };

  // Allow reopening Cookie Preferences from footer anytime (Infosys Standard)
  window.mmShowCookieBar = function () {
    cookieBar.classList.add('active');
    document.body.classList.add('mm-cookie-visible');
  };

  // Auto-load Enterprise Mega-Menu & Side CTA Enhancer across all public pages
  if (!window.__mmEnterpriseNavLoaded && !document.getElementById('mm-enterprise-nav-script')) {
    const navScript = document.createElement('script');
    navScript.id = 'mm-enterprise-nav-script';
    navScript.src = 'enterprise-nav.js';
    document.body.appendChild(navScript);
  }

  // KNOWLEDGE BASE
  const knowledgeBase = [
    {
      keywords: ['ai', 'agentic', 'llm', 'machine learning', 'cognitive', 'rag', 'models'],
      response: `<strong>Mindmaps Autonomous AI Lab</strong> specializes in deterministic AI architectures:<br>
      • Multi-agent autonomous pods with self-correcting workflows<br>
      • Domain-specific LLM fine-tuning & RAG vector data pipelines<br>
      • Enterprise automated KYC, document OCR & predictive analytics<br>
      <a href="service-ai.html" style="color:#00A0F3; text-decoration:underline; font-weight:600; display:inline-block; margin-top:5px;">Explore AI Capabilities →</a>`
    },
    {
      keywords: ['cloud', 'sovereign', 'infrastructure', 'aws', 'azure', 'devops', 'security', 'hipaa', 'iso'],
      response: `<strong>Sovereign Cloud & DevSecOps:</strong><br>
      • Isolated private cloud clusters adhering to ISO/IEC 27001 & HIPAA<br>
      • Zero-Trust perimeter architectures & automated GitOps CI/CD<br>
      • Guaranteed 99.99% enterprise uptime with 24/7 dedicated Bengaluru SLA.<br>
      <a href="service-cloud.html" style="color:#00A0F3; text-decoration:underline; font-weight:600; display:inline-block; margin-top:5px;">View Cloud Engineering →</a>`
    },
    {
      keywords: ['career', 'job', 'hiring', 'role', 'apply', 'frontend', 'developer', 'fresh', 'experience'],
      response: `<strong>We are actively hiring for Bengaluru Engineering Pods! 🚀</strong><br>
      Current Openings:<br>
      • Senior AI/ML Pod Lead (PyTorch, Agentic AI)<br>
      • Sovereign Cloud & Platform Architect<br>
      • Front-End Product Engineer (UI/UX & Systems)<br>
      • IoT Telematics & Edge Computing Specialist<br>
      <a href="careers.html" style="color:#38BDF8; text-decoration:underline; font-weight:600; display:inline-block; margin-top:5px;">Apply via Careers Page →</a>`
    },
    {
      keywords: ['proposal', 'quote', 'price', 'pricing', 'cost', 'hire', 'contract', 'build'],
      response: `<strong>Let's Build Together! 🤝</strong><br>
      Our high-velocity engineering pods onboard within 5 business days with milestone-based delivery and transparent ROI.<br>
      <a href="contact.html" style="color:#00A0F3; text-decoration:underline; font-weight:600; display:inline-block; margin-top:5px;">Submit Proposal Request Form →</a>`
    },
    {
      keywords: ['about', 'founder', 'history', 'leadership', 'provenance', 'who', 'company'],
      response: `Mindmaps Technologies Pvt. Ltd. was founded in 2012 by Tier-1 enterprise leaders. With 75+ cumulative years of engineering leadership, we have delivered 180+ mission-critical platforms across North America, Europe, Middle East, and India.<br>
      <a href="about.html" style="color:#00A0F3; text-decoration:underline; font-weight:600; display:inline-block; margin-top:5px;">Read Corporate Provenance →</a>`
    },
    {
      keywords: ['iot', 'telematics', 'hardware', 'embedded', 'vehicles', 'fleet'],
      response: `<strong>Connected IoT & Edge Systems:</strong><br>
      We operate 25,000+ live connected telematics nodes with sub-second CAN-bus sensor telemetry and predictive fleet maintenance.<br>
      <a href="service-iot.html" style="color:#00A0F3; text-decoration:underline; font-weight:600; display:inline-block; margin-top:5px;">Explore IoT Solutions →</a>`
    },
    {
      keywords: ['admin', 'portal', 'dashboard', 'management'],
      response: `Mindmaps features an internal <strong>Dynamic Admin & Careers Portal</strong> for application reviewing, candidate shortlisting, and live proposals.<br>
      <a href="admin.html" style="color:#10B981; text-decoration:underline; font-weight:600; display:inline-block; margin-top:5px;">Access Admin Portal →</a>`
    },
    {
      keywords: ['contact', 'email', 'phone', 'location', 'bangalore', 'bengaluru', 'address'],
      response: `📍 <strong>Mindmaps Technologies Delivery Center:</strong><br>
      Bengaluru, Karnataka, India<br>
      ✉️ contact@mindmapstechnologies.com<br>
      📞 Enterprise Support: Available 24/7<br>
      <a href="contact.html" style="color:#00A0F3; text-decoration:underline; font-weight:600; display:inline-block; margin-top:5px;">Go to Contact Page →</a>`
    }
  ];

  function getBotResponse(userText) {
    const text = userText.toLowerCase().trim();
    for (const item of knowledgeBase) {
      if (item.keywords.some(k => text.includes(k))) {
        return item.response;
      }
    }
    return `Thank you for your inquiry! Our Bengaluru engineering team covers <strong>Autonomous AI, Sovereign Cloud, IoT, and Full-Stack Digital Engineering</strong>.<br><br>
    Would you like to <a href="contact.html" style="color:#00A0F3; text-decoration:underline; font-weight:600;">request a proposal</a> or <a href="careers.html" style="color:#38BDF8; text-decoration:underline; font-weight:600;">explore career openings</a>?`;
  }

  // DOM Elements
  const chatWindow = document.getElementById('mm-chat-window');
  const chatTrigger = document.getElementById('mm-chat-trigger');
  const chatClose = document.getElementById('mm-chat-close');
  const chatReset = document.getElementById('mm-chat-reset');
  const chatMessages = document.getElementById('mm-chat-messages');
  const chatInput = document.getElementById('mm-chat-input');
  const chatSend = document.getElementById('mm-chat-send');
  const chatIcon = document.getElementById('mm-chat-icon');

  function toggleChat() {
    const isActive = chatWindow.classList.toggle('active');
    if (isActive) {
      chatIcon.className = 'fa-solid fa-xmark mm-corp-icon';
      chatInput.focus();
    } else {
      chatIcon.className = 'fa-solid fa-headset mm-corp-icon';
    }
  }

  chatTrigger.addEventListener('click', toggleChat);
  chatClose.addEventListener('click', toggleChat);

  chatReset.addEventListener('click', () => {
    chatMessages.innerHTML = `
      <div class="mm-msg mm-msg-bot">
        <div style="font-weight: 700; color: #38BDF8; margin-bottom: 4px;">Chat Reset! 👋</div>
        How can our engineering team assist your technology roadmap today?
        <div class="mm-chips-container">
          <button class="mm-chip" onclick="window.mmSendChip('What AI solutions does Mindmaps build?')">⚡ Autonomous AI Labs</button>
          <button class="mm-chip" onclick="window.mmSendChip('Tell me about Sovereign Cloud & Security')">☁️ Sovereign Cloud</button>
          <button class="mm-chip" onclick="window.mmSendChip('Are there open engineering roles?')">💼 Career Openings</button>
        </div>
      </div>
    `;
  });

  function appendMessage(sender, text) {
    const msg = document.createElement('div');
    msg.className = `mm-msg ${sender === 'user' ? 'mm-msg-user' : 'mm-msg-bot'}`;
    msg.innerHTML = text;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleSend() {
    const text = chatInput.value.trim();
    if (!text) return;

    appendMessage('user', text);
    chatInput.value = '';

    const typingElem = document.createElement('div');
    typingElem.className = 'mm-msg mm-msg-bot mm-typing-dots';
    typingElem.id = 'mm-typing-indicator';
    typingElem.innerHTML = `<span class="mm-typing-dot"></span><span class="mm-typing-dot"></span><span class="mm-typing-dot"></span>`;
    chatMessages.appendChild(typingElem);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
      const indicator = document.getElementById('mm-typing-indicator');
      if (indicator) indicator.remove();
      const botReply = getBotResponse(text);
      appendMessage('bot', botReply);
    }, 450);
  }

  chatSend.addEventListener('click', handleSend);
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  window.mmSendChip = function (promptText) {
    chatInput.value = promptText;
    handleSend();
  };
})();
