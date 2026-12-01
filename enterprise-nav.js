/**
 * Mindmaps Technologies - Enterprise Mega-Menu & Side CTA Suite (v4.1)
 * Provides a Happiest Minds / Cognizant style full-width 4-column mega-menu,
 * right-edge "Get in Touch" tab, and floating button clearance across all pages.
 */
(function () {
  if (window.__mmEnterpriseNavLoaded) return;
  window.__mmEnterpriseNavLoaded = true;

  const MEGA_MENUS = {
    services: {
      accent: '#00A0E3',
      columns: [
        {
          heading: 'AI & Cognitive Systems',
          items: [
            { label: 'Autonomous Agentic AI & LLMs', href: 'service-ai.html' },
            { label: 'RAG Knowledge & Vector Pipelines', href: 'service-ai.html#rag' },
            { label: 'Edge Computer Vision (60 fps)', href: 'service-vision.html' },
            { label: 'Enterprise AI Co-Pilots & KYC', href: 'service-ai.html#copilots' },
            { label: 'Automated Document OCR & NLP', href: 'service-ai.html#ocr' }
          ]
        },
        {
          heading: 'Sovereign Cloud & DevSecOps',
          items: [
            { label: 'Sovereign Cloud Architecture', href: 'service-cloud.html' },
            { label: 'AWS, Azure & GCP Migration', href: 'service-cloud.html#multicloud' },
            { label: 'Kubernetes & Microservices', href: 'service-cloud.html#microservices' },
            { label: 'DevSecOps & Zero-Trust Defense', href: 'service-devsecops.html' },
            { label: '24/7 Managed SRE & FinOps', href: 'service-cloud.html#sre' }
          ]
        },
        {
          heading: 'Digital Product Engineering',
          items: [
            { label: 'SaaS & Web App Engineering', href: 'service-product-engineering.html' },
            { label: 'Mobile Platforms (Flutter / Native)', href: 'service-product-engineering.html#mobile' },
            { label: 'Legacy Modernization & APIs', href: 'service-product-engineering.html#modernization' },
            { label: 'E-Commerce & Omnichannel Retail', href: 'success-speaks.html' },
            { label: 'Automated QA & Playwright Suite', href: 'solutions.html' }
          ]
        },
        {
          heading: 'IoT, Edge & Advisory',
          items: [
            { label: 'Connected IoT Fleet Telematics', href: 'service-iot.html' },
            { label: 'MQTT / Kafka Edge Telemetry', href: 'service-iot.html#telemetry' },
            { label: 'Embedded C++ & OTA Firmware', href: 'service-iot.html#firmware' },
            { label: 'Dedicated Engineering Pods', href: 'solutions.html#models' },
            { label: 'Explore All Services Overview →', href: 'services.html', highlight: true }
          ]
        }
      ]
    },
    industries: {
      accent: '#EF7F1A',
      columns: [
        {
          heading: 'Commerce & Finance',
          items: [
            { label: 'Retail & Omnichannel Commerce', href: 'industries.html#retail' },
            { label: 'Banking, FinTech & Payments', href: 'industries.html#fintech' },
            { label: 'Case Study: Amma\'s Pastries (+185%)', href: 'success-speaks.html' }
          ]
        },
        {
          heading: 'Mobility & Healthcare',
          items: [
            { label: 'Automotive & Fleet Telematics', href: 'industries.html#automotive' },
            { label: 'Healthcare & HIPAA Cloud EHR', href: 'industries.html#healthcare' },
            { label: 'Case Study: 25,000+ Live Vehicles', href: 'success-speaks.html' }
          ]
        },
        {
          heading: 'Industrial & Energy',
          items: [
            { label: 'Smart Manufacturing & Vision 4.0', href: 'industries.html#manufacturing' },
            { label: 'Energy, EV & Clean Tech', href: 'industries.html#energy' },
            { label: 'Case Study: R V Power Solutions', href: 'success-speaks.html' }
          ]
        },
        {
          heading: 'Industry Accelerators',
          items: [
            { label: 'All 6 Industry Verticals →', href: 'industries.html', highlight: true },
            { label: 'Technology Stack Matrix', href: 'solutions.html' },
            { label: 'Request Industry Demo', href: 'contact.html' }
          ]
        }
      ]
    },
    solutions: {
      accent: '#10B981',
      columns: [
        {
          heading: 'Engineering Stacks',
          items: [
            { label: 'Full-Stack Technology Matrix', href: 'solutions.html' },
            { label: 'AI, PyTorch & Vector Databases', href: 'service-ai.html' },
            { label: 'Cloud-Native Kubernetes & Terraform', href: 'service-cloud.html' }
          ]
        },
        {
          heading: 'Delivery Models',
          items: [
            { label: 'Dedicated Engineering Pods', href: 'solutions.html#models' },
            { label: 'Turnkey Fixed-Scope Delivery', href: 'solutions.html#models' },
            { label: '24/7 Managed SRE & Modernization', href: 'solutions.html#models' }
          ]
        },
        {
          heading: 'Proof & Outcomes',
          items: [
            { label: 'Success Speaks — Client Cases', href: 'success-speaks.html' },
            { label: 'Architecture Whitepapers', href: 'insights.html#whitepapers' },
            { label: 'Start Scoping Your Pod →', href: 'contact.html', highlight: true }
          ]
        }
      ]
    },
    insights: {
      accent: '#00A0E3',
      columns: [
        {
          heading: 'Client Impact & Stories',
          items: [
            { label: 'Success Speaks (Case Studies)', href: 'success-speaks.html' },
            { label: 'Client Testimonials', href: 'success-speaks.html#testimonials' }
          ]
        },
        {
          heading: 'Research & Publications',
          items: [
            { label: 'Agentic AI Architecture Papers', href: 'insights.html#whitepapers' },
            { label: 'Sovereign Cloud Migration Playbook', href: 'insights.html#whitepapers' }
          ]
        },
        {
          heading: 'Company Updates',
          items: [
            { label: 'Mindmaps Newsroom', href: 'insights.html#news' },
            { label: 'Upcoming Tech Events', href: 'insights.html#events' }
          ]
        }
      ]
    },
    about: {
      accent: '#EF7F1A',
      columns: [
        {
          heading: 'Company & Heritage',
          items: [
            { label: 'Corporate Overview (Since 2012)', href: 'about.html' },
            { label: '75+ Years Combined Leadership', href: 'about.html#leadership' },
            { label: 'Mission, Vision & Core Values', href: 'about.html#vision' }
          ]
        },
        {
          heading: 'Culture & Milestones',
          items: [
            { label: 'We Celebrate (2012–2026)', href: 'we-celebrate.html' },
            { label: 'Join Bengaluru Delivery Pods', href: 'careers.html' }
          ]
        },
        {
          heading: 'Governance & Contact',
          items: [
            { label: 'Privacy Notice & Terms', href: 'privacy-policy.html' },
            { label: 'Connect With Our Leadership →', href: 'contact.html', highlight: true }
          ]
        }
      ]
    }
  };

  function injectStyles() {
    if (document.getElementById('mm-enterprise-nav-styles')) return;
    const style = document.createElement('style');
    style.id = 'mm-enterprise-nav-styles';
    style.textContent = `
      .mm-mega-panel {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        width: 100%;
        background: rgba(255, 255, 255, 0.99);
        backdrop-filter: blur(16px);
        border-top: 1px solid #e2e8f0;
        border-bottom: 1px solid #cbd5e1;
        box-shadow: 0 24px 48px -12px rgba(15, 23, 42, 0.16);
        z-index: 60;
        opacity: 0;
        visibility: hidden;
        transform: translateY(-6px);
        transition: opacity 0.18s ease, transform 0.18s ease, visibility 0.18s ease;
      }
      .mm-mega-panel.open {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      }
      .mm-mega-trigger {
        position: relative;
      }
      .mm-mega-trigger::after {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        bottom: -14px;
        height: 3px;
        border-radius: 3px 3px 0 0;
        background: var(--mm-trigger-accent, #00A0E3);
        transform: scaleX(0);
        transition: transform 0.18s ease;
      }
      .mm-mega-trigger.is-active::after {
        transform: scaleX(1);
      }
      .mm-mega-link {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 9px 4px;
        font-size: 12.5px;
        font-weight: 500;
        color: #334155;
        border-bottom: 1px solid #f1f5f9;
        transition: all 0.15s ease;
      }
      .mm-mega-link:hover {
        color: #00A0E3;
        padding-left: 8px;
        border-bottom-color: #bae6fd;
      }
      .mm-mega-link.is-highlight {
        color: #00A0E3;
        font-weight: 700;
      }
      /* Right-edge vertical Get in Touch tab (Happiest Minds style) */
      .mm-side-touch-tab {
        position: fixed;
        right: 0;
        top: 52%;
        transform: translateY(-50%);
        z-index: 45;
        writing-mode: vertical-rl;
        text-orientation: mixed;
        background: linear-gradient(180deg, #000033 0%, #0066AA 100%);
        color: #ffffff;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        padding: 16px 9px;
        border-radius: 10px 0 0 10px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        border-right: none;
        box-shadow: -4px 8px 24px rgba(0, 0, 51, 0.25);
        transition: all 0.2s ease;
      }
      .mm-side-touch-tab:hover {
        background: linear-gradient(180deg, #EF7F1A 0%, #E24A24 100%);
        padding-right: 13px;
      }
      body.mm-cookie-visible #floatingBackToTop {
        bottom: 180px !important;
      }
      @media (max-width: 767px) {
        .mm-side-touch-tab {
          display: none;
        }
        body.mm-cookie-visible #floatingBackToTop {
          bottom: 224px !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function detectMenuKey(href, text) {
    const t = (text || '').toLowerCase();
    const h = (href || '').toLowerCase();
    if (h.includes('service') || t.includes('service')) return 'services';
    if (h.includes('industr') || t.includes('industr')) return 'industries';
    if (h.includes('solution') || t.includes('solution')) return 'solutions';
    if (h.includes('insight') || t.includes('insight')) return 'insights';
    if (h.includes('about') || t.includes('about')) return 'about';
    return null;
  }

  function renderPanel(panel, key) {
    const data = MEGA_MENUS[key];
    if (!data) return;
    const colsCount = data.columns.length;
    const gridClass = colsCount === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3';

    panel.innerHTML = `
      <div class="max-w-[1536px] mx-auto px-6 sm:px-10 py-8">
        <div class="grid grid-cols-1 sm:grid-cols-2 ${gridClass} gap-8">
          ${data.columns.map(col => `
            <div>
              <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                <span class="w-1.5 h-1.5 rounded-full" style="background:${data.accent}"></span>
                <span>${col.heading}</span>
              </div>
              <div>
                ${col.items.map(item => `
                  <a href="${item.href}" class="mm-mega-link ${item.highlight ? 'is-highlight' : ''}">
                    <span>${item.label}</span>
                    <i class="fas fa-chevron-right text-[9px] opacity-40"></i>
                  </a>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function initMegaMenu() {
    const header = document.querySelector('header');
    if (!header) return;
    const nav = header.querySelector('nav');
    if (!nav) return;

    // Ensure header supports full-width positioned child
    if (getComputedStyle(header).position === 'static') {
      header.style.position = 'sticky';
    }

    // Create full-width panel directly inside <header>
    const panel = document.createElement('div');
    panel.id = 'mm-mega-menu-panel';
    panel.className = 'mm-mega-panel hidden lg:block';
    header.appendChild(panel);

    let closeTimer = null;
    let activeTrigger = null;

    function openMenu(key, triggerEl) {
      clearTimeout(closeTimer);
      if (activeTrigger && activeTrigger !== triggerEl) {
        activeTrigger.classList.remove('is-active');
      }
      activeTrigger = triggerEl;
      if (triggerEl) {
        triggerEl.style.setProperty('--mm-trigger-accent', MEGA_MENUS[key].accent);
        triggerEl.classList.add('is-active');
      }
      renderPanel(panel, key);
      panel.classList.add('open');
    }

    function scheduleClose() {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        panel.classList.remove('open');
        if (activeTrigger) {
          activeTrigger.classList.remove('is-active');
          activeTrigger = null;
        }
      }, 150);
    }

    // Remove legacy narrow single-column dropdown divs inside nav and attach full-width mega-menu listeners
    Array.from(nav.children).forEach(child => {
      const anchor = child.tagName === 'A' ? child : child.querySelector(':scope > a');
      if (!anchor) return;
      const key = detectMenuKey(anchor.getAttribute('href'), anchor.textContent);
      if (!key || !MEGA_MENUS[key]) return;

      // Remove old small inline dropdown popup if present
      if (child !== anchor) {
        const legacyMenu = child.querySelector(':scope > div');
        if (legacyMenu) legacyMenu.remove();
      }

      const targetBox = child;
      targetBox.classList.add('mm-mega-trigger');

      targetBox.addEventListener('mouseenter', () => openMenu(key, targetBox));
      targetBox.addEventListener('mouseleave', scheduleClose);
    });

    panel.addEventListener('mouseenter', () => clearTimeout(closeTimer));
    panel.addEventListener('mouseleave', scheduleClose);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') scheduleClose();
    });
  }

  function injectSideTouchTab() {
    if (document.querySelector('.mm-side-touch-tab')) return;
    // Don't show on contact page itself
    if (window.location.pathname.toLowerCase().includes('contact.html')) return;
    const tab = document.createElement('a');
    tab.href = 'contact.html';
    tab.className = 'mm-side-touch-tab';
    tab.title = 'Get in Touch with Mindmaps Bengaluru';
    tab.innerHTML = '<i class="fas fa-comments mr-1" style="writing-mode:horizontal-tb;"></i> Get in Touch';
    document.body.appendChild(tab);
  }

  injectStyles();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initMegaMenu();
      injectSideTouchTab();
    });
  } else {
    initMegaMenu();
    injectSideTouchTab();
  }
})();
