/**
 * Mindmaps Technologies - Enterprise Cloud Database Service (v4.0)
 * Supports live PostgreSQL via Supabase REST API with automatic LocalStorage fallback.
 * To go 100% live globally across all devices, paste your Supabase URL & Anon Key below
 * OR configure them inside Admin Portal -> Cloud DB Setup.
 */
(function (window) {
  'use strict';

  // Production Supabase Cloud PostgreSQL Project
  const DEFAULT_CLOUD_CONFIG = {
    url: 'https://uwcsqxiasckqunlmudtm.supabase.co',
    anonKey: 'sb_publishable_GfgW3zGU_sQMX6c0IbUt1A_sIuE041e'
  };

  const STORAGE_KEYS = {
    candidates: 'mm_candidates',
    jobs: 'mm_jobs',
    inquiries: 'mm_inquiries',
    cloudConfig: 'mm_cloud_db_config'
  };

  const SEED_CANDIDATES = [
    { id: 1, name: "Arun Kumar", email: "arun.k@gmail.com", phone: "+91 98450 12345", role: "Front-End Developer", exp: "2.5 Years", date: "2026-11-28", status: "NEW", skills: "React, Tailwind, HTML5, JavaScript", linkedin: "https://linkedin.com/in/arunkumar-fe", notes: "" },
    { id: 2, name: "Pooja Hegde", email: "pooja.h@yahoo.com", phone: "+91 97401 56789", role: "Senior AI/ML Pod Lead", exp: "6 Years", date: "2026-11-28", status: "SHORTLISTED", skills: "PyTorch, Agentic AI, LLMs, Python", linkedin: "https://linkedin.com/in/poojahegde-ai", notes: "Strong multi-agent RAG architecture background." },
    { id: 3, name: "Vikramaditya Rao", email: "vikram.rao@outlook.com", phone: "+91 94480 33221", role: "Sovereign Cloud Architect", exp: "8 Years", date: "2026-11-27", status: "INTERVIEW", skills: "AWS, Kubernetes, Terraform, DevSecOps", linkedin: "https://linkedin.com/in/vikramadityarao", notes: "Scheduled round 2 technical panel." },
    { id: 4, name: "Deepa Narayan", email: "deepa.n@gmail.com", phone: "+91 96112 44556", role: "Front-End Developer", exp: "1.5 Years", date: "2026-11-27", status: "NEW", skills: "JavaScript, CSS3, Vue, Git", linkedin: "", notes: "" },
    { id: 5, name: "Suresh Gowda", email: "suresh.g@rediffmail.com", phone: "+91 99001 88990", role: "IoT Firmware Engineer", exp: "4 Years", date: "2026-11-26", status: "SHORTLISTED", skills: "C++, FreeRTOS, Telematics, CAN Bus", linkedin: "", notes: "" },
    { id: 6, name: "Ananya Sharma", email: "ananya.s@gmail.com", phone: "+91 98860 11223", role: "DevSecOps Lead", exp: "5 Years", date: "2026-11-25", status: "NEW", skills: "CI/CD, Vault, Docker, SonarQube", linkedin: "", notes: "" }
  ];

  const SEED_JOBS = [
    { id: 1, title: "Lead Agentic AI & LLM Systems Engineer", dept: "AI & Cognitive Engineering", exp: "5-8 Yrs", loc: "Bengaluru (Hybrid)", skills: ["PyTorch", "LangGraph", "RAG Pipelines"], active: true },
    { id: 2, title: "Principal Cloud Architect (AWS / Azure / GCP)", dept: "Sovereign Cloud", exp: "8-12 Yrs", loc: "Bengaluru", skills: ["Kubernetes", "Multi-Cloud", "Zero-Trust"], active: true },
    { id: 3, title: "Front-End Product Engineer (UI/UX Systems)", dept: "Frontend & Digital Products", exp: "2-5 Yrs", loc: "Bengaluru (Hybrid)", skills: ["React", "TailwindCSS", "Modern JS"], active: true },
    { id: 4, title: "Senior IoT Embedded Firmware Engineer", dept: "IoT & Edge Computing", exp: "4-7 Yrs", loc: "Bengaluru", skills: ["Embedded C++", "MQTT", "Telematics"], active: true },
    { id: 5, title: "DevSecOps & Platform Automation Lead", dept: "DevSecOps & Platform", exp: "4-8 Yrs", loc: "Bengaluru", skills: ["GitHub Actions", "Docker", "SOC-2"], active: true }
  ];

  const SEED_INQUIRIES = [
    { id: 1, name: "Ramesh Chandran", company: "Apex Logistics India", email: "ramesh@apexlogistics.in", phone: "+91 98450 55443", service: "IoT Telematics & Fleet Monitoring", budget: "₹25L - ₹50L", date: "2026-11-28", status: "NEW", msg: "Need automated fleet IoT sensor telemetry across 450 freight vehicles in South India." },
    { id: 2, name: "Dr. Sunita Kulkarni", company: "MedPulse Healthcare Systems", email: "sunita@medpulse.org", phone: "+91 99001 44332", service: "HIPAA-grade Sovereign Cloud", budget: "₹50L+", date: "2026-11-27", status: "CONTACTED", msg: "Migrating on-prem patient EHR workloads to ISO/IEC 27001 sovereign private cloud with 24/7 SLA." },
    { id: 3, name: "Nitin Bhasin", company: "FinSmart Technologies", email: "nitin@finsmart.io", phone: "+91 97400 22110", service: "Agentic AI Automated KYC Pod", budget: "₹15L - ₹30L", date: "2026-11-26", status: "PROPOSAL_SENT", msg: "Require OCR + agentic computer vision workflow for instant document fraud detection." }
  ];

  function getCloudConfig() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.cloudConfig) || 'null');
      if (saved && saved.url && saved.anonKey) return saved;
    } catch (e) {}
    return DEFAULT_CLOUD_CONFIG;
  }

  function setCloudConfig(url, anonKey) {
    const clean = { url: (url || '').trim().replace(/\/+$/, ''), anonKey: (anonKey || '').trim() };
    localStorage.setItem(STORAGE_KEYS.cloudConfig, JSON.stringify(clean));
    return clean;
  }

  function isCloudConfigured() {
    const cfg = getCloudConfig();
    return Boolean(cfg.url && cfg.anonKey);
  }

  function getLocal(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback.slice();
    } catch (e) {
      return fallback.slice();
    }
  }

  function setLocal(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  async function cloudFetch(path, options = {}) {
    const cfg = getCloudConfig();
    const baseHeaders = {
      'apikey': cfg.anonKey,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    };
    if (cfg.anonKey.startsWith('eyJ')) {
      baseHeaders['Authorization'] = `Bearer ${cfg.anonKey}`;
    }
    const headers = Object.assign(baseHeaders, options.headers || {});

    const res = await fetch(`${cfg.url}/rest/v1/${path}`, Object.assign({}, options, { headers }));
    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Cloud DB Error (${res.status}): ${errText}`);
    }
    const text = await res.text();
    return text ? JSON.parse(text) : [];
  }

  async function fetchCollection(table, storageKey, seedData) {
    if (isCloudConfigured()) {
      try {
        const rows = await cloudFetch(`${table}?select=*&order=id.desc`);
        setLocal(storageKey, rows);
        return { data: rows, source: 'cloud' };
      } catch (err) {
        console.warn(`[MindmapsDB] Cloud read failed for ${table}, falling back to local cache:`, err);
      }
    }
    return { data: getLocal(storageKey, seedData), source: 'local' };
  }

  async function insertRecord(table, storageKey, seedData, record) {
    const list = getLocal(storageKey, seedData);
    list.unshift(record);
    setLocal(storageKey, list);

    if (isCloudConfigured()) {
      const rows = await cloudFetch(table, {
        method: 'POST',
        body: JSON.stringify(record)
      });
      return { record: rows[0] || record, source: 'cloud' };
    }
    return { record, source: 'local' };
  }

  async function updateRecord(table, storageKey, seedData, id, patch) {
    const list = getLocal(storageKey, seedData);
    const idx = list.findIndex(item => item.id === id);
    if (idx !== -1) {
      list[idx] = Object.assign({}, list[idx], patch);
      setLocal(storageKey, list);
    }

    if (isCloudConfigured()) {
      await cloudFetch(`${table}?id=eq.${id}`, {
        method: 'PATCH',
        body: JSON.stringify(patch)
      });
      return { source: 'cloud' };
    }
    return { source: 'local' };
  }

  async function deleteRecord(table, storageKey, seedData, id) {
    const list = getLocal(storageKey, seedData).filter(item => item.id !== id);
    setLocal(storageKey, list);

    if (isCloudConfigured()) {
      await cloudFetch(`${table}?id=eq.${id}`, { method: 'DELETE' });
      return { source: 'cloud' };
    }
    return { source: 'local' };
  }

  async function testConnection() {
    if (!isCloudConfigured()) return { ok: false, message: 'Cloud DB URL and Anon Key not configured.' };
    try {
      await cloudFetch('candidates?select=id&limit=1');
      return { ok: true, message: 'Connected to live PostgreSQL Cloud DB!' };
    } catch (err) {
      return { ok: false, message: err.message };
    }
  }

  async function seedCloudDatabase() {
    if (!isCloudConfigured()) throw new Error('Configure Supabase URL & Key first.');
    const upsert = (table, rows) => cloudFetch(table, {
      method: 'POST',
      headers: { 'Prefer': 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify(rows)
    });
    await upsert('candidates', getLocal(STORAGE_KEYS.candidates, SEED_CANDIDATES));
    await upsert('jobs', getLocal(STORAGE_KEYS.jobs, SEED_JOBS));
    await upsert('inquiries', getLocal(STORAGE_KEYS.inquiries, SEED_INQUIRIES));
    return true;
  }

  window.MindmapsDB = {
    SEED_CANDIDATES,
    SEED_JOBS,
    SEED_INQUIRIES,
    getCloudConfig,
    setCloudConfig,
    isCloudConfigured,
    testConnection,
    seedCloudDatabase,
    getCandidates: () => fetchCollection('candidates', STORAGE_KEYS.candidates, SEED_CANDIDATES),
    addCandidate: (c) => insertRecord('candidates', STORAGE_KEYS.candidates, SEED_CANDIDATES, c),
    updateCandidate: (id, patch) => updateRecord('candidates', STORAGE_KEYS.candidates, SEED_CANDIDATES, id, patch),
    deleteCandidate: (id) => deleteRecord('candidates', STORAGE_KEYS.candidates, SEED_CANDIDATES, id),
    getJobs: () => fetchCollection('jobs', STORAGE_KEYS.jobs, SEED_JOBS),
    addJob: (j) => insertRecord('jobs', STORAGE_KEYS.jobs, SEED_JOBS, j),
    updateJob: (id, patch) => updateRecord('jobs', STORAGE_KEYS.jobs, SEED_JOBS, id, patch),
    getInquiries: () => fetchCollection('inquiries', STORAGE_KEYS.inquiries, SEED_INQUIRIES),
    addInquiry: (inq) => insertRecord('inquiries', STORAGE_KEYS.inquiries, SEED_INQUIRIES, inq),
    updateInquiry: (id, patch) => updateRecord('inquiries', STORAGE_KEYS.inquiries, SEED_INQUIRIES, id, patch),
    deleteInquiry: (id) => deleteRecord('inquiries', STORAGE_KEYS.inquiries, SEED_INQUIRIES, id)
  };
})(window);
