(function () {
  'use strict';

  const CONFIG = window.AKSESCEPAT_CONFIG || {};
  const GAS_URL = String(CONFIG.GAS_URL || '').trim();
  const SPREADSHEET_ID = CONFIG.SPREADSHEET_ID || '1g_9YEq2U9_zZg4SHMPC1JdtnUXumEsj3z_qBFw0QfEg';
  const CACHE_KEY = 'tegalsari_aksescepat_cloud_cache_v2';
  const AUTH_TOKEN_KEY = 'tegalsari_aksescepat_auth_token_v2';
  const MOBILE_LAYOUT_KEY = 'tegalsari_aksescepat_mobile_layout_v2';
  const THEME_KEY = 'tegalsari_theme_v3';
  const IN_APP_MODE_KEY = 'tegalsari_inapp_mode_v3';
  const MAX_OPEN_APPS = 6;

  // Ikon SVG ringan
  const ICONS = {
    'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    'landmark': '<line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/>',
    'clipboard': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 14l2 2 4-4"/>',
    'sprout': '<path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8Z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2Z"/>',
    'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    'folder-check': '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/><path d="m9 13 2 2 4-4"/>',
    'credit-card': '<rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/>',
    'building': '<rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
    'file-check': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="m9 15 2 2 4-4"/>',
    'receipt': '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
    'scale': '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1Z"/><path d="m9 12 2 2 4-4"/>',
    'key': '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'log-in': '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/>',
    'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>',
    'eye': '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    'eye-off': '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'edit': '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
    'trash': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
    'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
    'x': '<path d="M18 6 6 18M6 6l12 12"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
    'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
    'external': '<path d="M7 17 17 7"/><path d="M7 7h10v10"/>',
    'link': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    'settings': '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
    'more': '<circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/>',
    'database': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    'refresh': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
    'layout-grid': '<rect width="7" height="7" x="3" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="3" rx="1.5"/><rect width="7" height="7" x="14" y="14" rx="1.5"/><rect width="7" height="7" x="3" y="14" rx="1.5"/>',
    'layout-list': '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
    'zap': '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'
  };

  const LINK_TONES = [
    { key: 'teal', hex: '#0d9488', label: 'Teal' },
    { key: 'emerald', hex: '#059669', label: 'Hijau' },
    { key: 'blue', hex: '#2563eb', label: 'Biru' },
    { key: 'indigo', hex: '#4f46e5', label: 'Indigo' },
    { key: 'violet', hex: '#7c3aed', label: 'Ungu' },
    { key: 'amber', hex: '#d97706', label: 'Kuning' },
    { key: 'rose', hex: '#e11d48', label: 'Merah' },
    { key: 'sky', hex: '#0284c7', label: 'Biru Muda' },
    { key: 'orange', hex: '#ea580c', label: 'Oranye' },
    { key: 'cyan', hex: '#0891b2', label: 'Cyan' }
  ];

  const LINK_ICON_CHOICES = [
    'globe', 'link', 'file-text', 'landmark', 'clipboard', 'folder-check',
    'credit-card', 'building', 'file-check', 'receipt', 'scale', 'shield-check',
    'settings', 'sprout', 'trending-up'
  ];

  // =========================================
  // State
  // =========================================
  let APPS = [];
  let accountsMap = {};
  let accountCounts = {};
  let favorites = [];
  let authToken = loadAuthToken();
  let currentUser = null;
  let lastSyncedAt = '';
  let syncState = 'syncing'; // 'online' | 'syncing' | 'error'
  let lastSyncError = '';
  let isInitialLoading = true;

  let activeFilter = 'all';
  let searchQuery = '';
  let manageMode = false;
  let toastTimer = null;
  let openMenuCardEl = null;

  // Super-App v3.0 State (In-App Multi-App Workspace + Switcher + PWA)
  let inAppMode = true;
  try {
    const savedMode = localStorage.getItem(IN_APP_MODE_KEY);
    if (savedMode === '0' || savedMode === 'false') inAppMode = false;
  } catch (e) {}
  let openWorkspaces = []; // [{ key, appId, appName, icon, tone, url, label, iframeEl, loaded }]
  let activeWorkspaceKey = null;
  let isWorkspaceVisible = false;
  let deferredInstallPrompt = null;

  // Super-App DOM Elements
  const topbarRunningBtn = document.getElementById('topbarRunningBtn');
  const topbarRunningLabel = document.getElementById('topbarRunningLabel');
  const inAppModeToggle = document.getElementById('inAppModeToggle');
  const inAppModeLabel = document.getElementById('inAppModeLabel');
  const pwaInstallBtn = document.getElementById('pwaInstallBtn');
  const heroCountDesa = document.getElementById('heroCountDesa');
  const heroCountKab = document.getElementById('heroCountKab');
  const heroCountOpen = document.getElementById('heroCountOpen');
  const heroOpenAppsBtn = document.getElementById('heroOpenAppsBtn');
  const runningAppsBar = document.getElementById('runningAppsBar');
  const runningAppsChips = document.getElementById('runningAppsChips');
  const closeAllRunningBtn = document.getElementById('closeAllRunningBtn');
  const mnavRunningBadge = document.getElementById('mnavRunningBadge');
  const superAppWorkspace = document.getElementById('superAppWorkspace');
  const saBackHomeBtn = document.getElementById('saBackHomeBtn');
  const saSwitcherTrigger = document.getElementById('saSwitcherTrigger');
  const saCurrentIcon = document.getElementById('saCurrentIcon');
  const saCurrentTitle = document.getElementById('saCurrentTitle');
  const saCurrentSub = document.getElementById('saCurrentSub');
  const saOpenCountPill = document.getElementById('saOpenCountPill');
  const saWsAccountBtn = document.getElementById('saWsAccountBtn');
  const saWsReloadBtn = document.getElementById('saWsReloadBtn');
  const saWsExternalBtn = document.getElementById('saWsExternalBtn');
  const saWsCloseTabBtn = document.getElementById('saWsCloseTabBtn');
  const saTabStrip = document.getElementById('saTabStrip');
  const saFrameProgress = document.getElementById('saFrameProgress');
  const saFrameStage = document.getElementById('saFrameStage');
  const saSwitcherDrawer = document.getElementById('saSwitcherDrawer');
  const saSwitcherCloseBtn = document.getElementById('saSwitcherCloseBtn');
  const saSwitcherBody = document.getElementById('saSwitcherBody');

  // DOM Elements
  const syncProgressBar = document.getElementById('syncProgressBar');
  const syncStatusBtn = document.getElementById('syncStatusBtn');
  const syncStatusLabel = document.getElementById('syncStatusLabel');
  const manageModeBtn = document.getElementById('manageModeBtn');
  const manageBanner = document.getElementById('manageBanner');
  const manageBannerAddBtn = document.getElementById('manageBannerAddBtn');
  const manageBannerDoneBtn = document.getElementById('manageBannerDoneBtn');

  const authBtn = document.getElementById('authBtn');
  const authBtnIcon = document.getElementById('authBtnIcon');
  const authBtnLabel = document.getElementById('authBtnLabel');

  const mobileLayoutToggle = document.getElementById('mobileLayoutToggle');
  const mobileLayoutIcon = document.getElementById('mobileLayoutIcon');
  const mobileBottomNav = document.getElementById('mobileBottomNav');
  const mnavAccBadge = document.getElementById('mnavAccBadge');
  const mnavManageBtn = document.getElementById('mnavManageBtn');
  const mnavAuthBtn = document.getElementById('mnavAuthBtn');
  const mnavAuthIcon = document.getElementById('mnavAuthIcon');
  const mnavAuthLabel = document.getElementById('mnavAuthLabel');

  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const favoritesSection = document.getElementById('favoritesSection');
  const desaSection = document.getElementById('desaSection');
  const kabupatenSection = document.getElementById('kabupatenSection');
  const favoritesGrid = document.getElementById('favoritesGrid');
  const desaGrid = document.getElementById('desaGrid');
  const kabupatenGrid = document.getElementById('kabupatenGrid');
  const emptyState = document.getElementById('emptyState');
  const emptyTitle = document.getElementById('emptyTitle');
  const emptyMessage = document.getElementById('emptyMessage');
  const emptyAddLinkBtn = document.getElementById('emptyAddLinkBtn');
  const resetFilterBtn = document.getElementById('resetFilterBtn');
  const themeToggle = document.getElementById('themeToggle');
  const quickCopyDock = document.getElementById('quickCopyDock');
  const toastEl = document.getElementById('toast');

  const vaultBtn = document.getElementById('vaultBtn');
  const vaultBtnIcon = document.getElementById('vaultBtnIcon');
  const vaultBtnLabel = document.getElementById('vaultBtnLabel');
  const addLinkBtn = document.getElementById('addLinkBtn');
  const resetAppsBtn = document.getElementById('resetAppsBtn');
  const footerDbBtn = document.getElementById('footerDbBtn');

  const vaultModal = document.getElementById('vaultModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalHeaderIcon = document.getElementById('modalHeaderIcon');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const importBackupInput = document.getElementById('importBackupInput');

  const countAllEl = document.getElementById('countAll');
  const countDesaEl = document.getElementById('countDesa');
  const countKabupatenEl = document.getElementById('countKabupaten');
  const countFavoritesEl = document.getElementById('countFavorites');
  const favoritesSectionCount = document.getElementById('favoritesSectionCount');
  const desaSectionCount = document.getElementById('desaSectionCount');
  const kabupatenSectionCount = document.getElementById('kabupatenSectionCount');

  // =========================================
  // Helpers
  // =========================================
  function isLoggedIn() {
    return !!(authToken && currentUser);
  }

  function isAdmin() {
    return isLoggedIn() && currentUser.role === 'admin';
  }

  function loadAuthToken() {
    try {
      return String(localStorage.getItem(AUTH_TOKEN_KEY) || '').trim();
    } catch (e) {
      return '';
    }
  }

  function saveAuthToken(token) {
    authToken = String(token || '').trim();
    try {
      if (authToken) localStorage.setItem(AUTH_TOKEN_KEY, authToken);
      else localStorage.removeItem(AUTH_TOKEN_KEY);
    } catch (e) {}
  }

  function clearAuthSession(showMessage) {
    saveAuthToken('');
    currentUser = null;
    accountsMap = {};
    hideQuickCopyDock();
    if (manageMode) {
      manageMode = false;
      document.body.classList.remove('is-manage-mode');
      manageModeBtn.classList.remove('is-active');
      manageModeBtn.setAttribute('aria-pressed', 'false');
      manageBanner.hidden = true;
    }
    saveLocalCache();
    updateAuthAndVaultUI();
    render();
    if (showMessage) showToast(showMessage);
  }

  function svgIcon(name, attrs) {
    const path = ICONS[name] || ICONS['globe'];
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ' + (attrs || 'aria-hidden="true"') + '>' + path + '</svg>';
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDomain(url) {
    try {
      return new URL(url).hostname;
    } catch (e) {
      return String(url || '').replace(/^https?:\/\//, '').split('/')[0];
    }
  }

  function normalizeUserUrl(rawUrl) {
    const trimmed = String(rawUrl || '').trim();
    if (!trimmed) return '';
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    return 'https://' + trimmed;
  }

  function getAppLinks(app) {
    if (!app) return [];
    if (Array.isArray(app.links) && app.links.length > 0) {
      const cleaned = app.links
        .filter(function (l) { return l && l.url; })
        .map(function (l, idx) {
          return {
            label: String(l.label || '').trim() || (idx === 0 ? 'Link Utama' : 'Link ' + (idx + 1)),
            url: String(l.url).trim()
          };
        });
      if (cleaned.length > 0) return cleaned;
    }
    if (app.url) {
      return [{ label: 'Link Utama', url: String(app.url).trim() }];
    }
    return [];
  }

  function getAppById(appId) {
    return APPS.find(function (a) { return a.id === appId; }) || null;
  }

  function normalizeLinkKey(url) {
    return String(url || '').trim().toLowerCase().replace(/\/+$/, '');
  }

  function getAccountsForLink(app, linkUrl) {
    const all = getAccountsForApp(app.id);
    if (!linkUrl) return all;
    const key = normalizeLinkKey(linkUrl);
    return all.filter(function (acc) {
      return acc.link_url && normalizeLinkKey(acc.link_url) === key;
    });
  }

  function findBestAccountForLink(app, linkUrl) {
    const exact = getAccountsForLink(app, linkUrl);
    if (exact.length > 0) return exact[0];
    const all = getAccountsForApp(app.id);
    const general = all.find(function (acc) { return !acc.link_url; });
    return general || all[0] || null;
  }

  function getLinkLabelForUrl(app, linkUrl) {
    if (!linkUrl) return '';
    const key = normalizeLinkKey(linkUrl);
    const match = getAppLinks(app).find(function (l) {
      return normalizeLinkKey(l.url) === key;
    });
    return match ? match.label : formatDomain(linkUrl);
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(label + ' disalin');
      }).catch(function () {
        fallbackCopy(text, label);
      });
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(label + ' disalin');
    } catch (e) {
      showToast('Gagal menyalin');
    }
    document.body.removeChild(textarea);
  }

  function downloadJsonFile(dataObj, filename) {
    const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // =========================================
  // Cache & Google Sheets API Client
  // (Catatan keamanan: password aplikasi TIDAK pernah disimpan ke localStorage!)
  // =========================================
  function loadLocalCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.apps)) {
        APPS = parsed.apps;
        favorites = Array.isArray(parsed.favorites) ? parsed.favorites : [];
        accountCounts = (parsed.accountCounts && typeof parsed.accountCounts === 'object') ? parsed.accountCounts : {};
        lastSyncedAt = parsed.syncedAt || '';
      }
    } catch (e) {}
  }

  function saveLocalCache() {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        apps: APPS,
        favorites: favorites,
        accountCounts: accountCounts,
        syncedAt: lastSyncedAt
      }));
    } catch (e) {}
  }

  function applyServerData(data) {
    if (!data || typeof data !== 'object') return;
    APPS = Array.isArray(data.apps) ? data.apps : [];
    favorites = Array.isArray(data.favorites) ? data.favorites : [];
    accountCounts = (data.accountCounts && typeof data.accountCounts === 'object') ? data.accountCounts : {};

    if (data.authenticated === true && data.user) {
      currentUser = data.user;
      accountsMap = (data.accounts && typeof data.accounts === 'object') ? data.accounts : {};
    } else {
      // Belum login / token kadaluarsa -> kosongkan seluruh data akun di memori
      if (authToken && data.authenticated === false) {
        saveAuthToken('');
      }
      currentUser = null;
      accountsMap = {};
    }

    lastSyncedAt = data.syncedAt || new Date().toISOString();
    saveLocalCache();
    updateAuthAndVaultUI();
    render();
  }

  function setSyncUI(state, errMsg) {
    syncState = state;
    lastSyncError = errMsg || '';

    syncProgressBar.classList.toggle('is-loading', state === 'syncing');
    syncStatusBtn.classList.remove('is-online', 'is-syncing', 'is-error');

    if (state === 'syncing') {
      syncStatusBtn.classList.add('is-syncing');
      syncStatusLabel.textContent = 'Menyinkronkan...';
      syncStatusBtn.title = 'Sedang menyinkronkan dengan Google Sheets...';
    } else if (state === 'online') {
      syncStatusBtn.classList.add('is-online');
      syncStatusLabel.textContent = 'Google Sheets';
      syncStatusBtn.title = 'Terhubung ke Google Sheets — klik untuk sinkronisasi';
    } else {
      syncStatusBtn.classList.add('is-error');
      syncStatusLabel.textContent = 'Gagal Sync';
      syncStatusBtn.title = 'Gagal terhubung ke Google Sheets: ' + (errMsg || 'Cek config.js / koneksi');
    }
  }

  async function apiGet(action) {
    if (!GAS_URL) throw new Error('GAS_URL di config.js belum diisi.');
    const sep = GAS_URL.indexOf('?') === -1 ? '?' : '&';
    let url = GAS_URL + sep + 'action=' + encodeURIComponent(action) + '&_t=' + Date.now();
    if (authToken) url += '&token=' + encodeURIComponent(authToken);

    const resp = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      cache: 'no-store'
    });
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const json = await resp.json();
    if (!json || json.ok !== true) {
      const err = new Error((json && json.error) || 'Respons server tidak valid.');
      err.code = json && json.code;
      throw err;
    }
    return json;
  }

  async function apiPost(action, payload) {
    if (!GAS_URL) throw new Error('GAS_URL di config.js belum diisi.');

    const resp = await fetch(GAS_URL, {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify({
        action: action,
        token: authToken || '',
        payload: payload || {}
      })
    });
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const json = await resp.json();
    if (!json || json.ok !== true) {
      const err = new Error((json && json.error) || 'Gagal memproses permintaan.');
      err.code = json && json.code;
      throw err;
    }
    return json;
  }

  async function syncFromCloud(silent) {
    setSyncUI('syncing');
    try {
      const res = await apiGet('getAllData');
      isInitialLoading = false;
      applyServerData(res.data);
      setSyncUI('online');
      if (!silent) showToast('Data tersinkron dengan Google Sheets');
      return true;
    } catch (err) {
      isInitialLoading = false;
      const msg = err && err.message ? err.message : 'Tidak dapat menghubungi backend';
      setSyncUI('error', msg);
      render();
      if (!silent) showToast('Gagal sinkron: ' + msg);
      return false;
    }
  }

  async function mutateCloud(action, payload, successToast) {
    setSyncUI('syncing');
    try {
      const res = await apiPost(action, payload);
      if (res.data) applyServerData(res.data);
      setSyncUI('online');
      if (successToast) showToast(successToast);
      return res;
    } catch (err) {
      if (err && err.code === 'UNAUTHORIZED') {
        clearAuthSession('Sesi login berakhir. Silakan login kembali.');
        openLoginModal();
        setSyncUI('online');
        return null;
      }
      const msg = err && err.message ? err.message : 'Gagal menyimpan ke Google Sheets';
      setSyncUI('error', msg);
      showToast('Gagal: ' + msg);
      return null;
    }
  }

  // =========================================
  // Manage Mode (Hapus & Edit Cepat)
  // =========================================
  function setManageMode(enabled) {
    if (enabled && !isLoggedIn()) {
      openLoginModal(function () { setManageMode(true); });
      return;
    }
    manageMode = !!enabled;
    closeOpenCardMenu();
    document.body.classList.toggle('is-manage-mode', manageMode);
    manageModeBtn.classList.toggle('is-active', manageMode);
    manageModeBtn.setAttribute('aria-pressed', String(manageMode));
    if (mnavManageBtn) mnavManageBtn.classList.toggle('is-active', manageMode);
    manageBanner.hidden = !manageMode;
    render();
  }

  function applyMobileLayout(mode) {
    const isList = mode === 'list';
    document.body.classList.toggle('mobile-list-view', isList);
    if (mobileLayoutToggle) {
      mobileLayoutToggle.classList.toggle('is-list-mode', isList);
      mobileLayoutToggle.title = isList ? 'Ganti ke tampilan Grid 2 Kolom' : 'Ganti ke tampilan Daftar';
    }
    if (mobileLayoutIcon) {
      mobileLayoutIcon.innerHTML = ICONS[isList ? 'layout-grid' : 'layout-list'];
    }
  }

  function syncMobileNavActive() {
    if (!mobileBottomNav) return;
    mobileBottomNav.querySelectorAll('.mnav-item[data-mnav]').forEach(function (btn) {
      const key = btn.getAttribute('data-mnav');
      if (key === 'all' || key === 'desa' || key === 'kabupaten') {
        btn.classList.toggle('is-active', !manageMode && activeFilter === key);
      } else if (key === 'manage') {
        btn.classList.toggle('is-active', manageMode);
      }
    });
  }

  function closeOpenCardMenu() {
    if (!openMenuCardEl) return;
    const menu = openMenuCardEl.querySelector('.card-menu');
    if (menu) menu.hidden = true;
    openMenuCardEl.classList.remove('is-menu-open');
    openMenuCardEl = null;
  }

  function getTotalSavedAccounts() {
    if (!isLoggedIn()) {
      return Object.keys(accountCounts).reduce(function (sum, appId) {
        return sum + (Number(accountCounts[appId]) || 0);
      }, 0);
    }
    return Object.keys(accountsMap).reduce(function (sum, appId) {
      const list = accountsMap[appId];
      return sum + (Array.isArray(list) ? list.length : 0);
    }, 0);
  }

  function getAccountsForApp(appId) {
    if (!isLoggedIn()) return [];
    const list = accountsMap[appId];
    return Array.isArray(list) ? list : [];
  }

  function updateAuthAndVaultUI() {
    const loggedIn = isLoggedIn();
    const total = getTotalSavedAccounts();

    document.body.classList.toggle('is-authenticated', loggedIn);
    if (!loggedIn && manageMode) {
      manageMode = false;
      document.body.classList.remove('is-manage-mode');
      manageModeBtn.classList.remove('is-active');
      manageModeBtn.setAttribute('aria-pressed', 'false');
      manageBanner.hidden = true;
    }

    vaultBtn.classList.toggle('has-data', loggedIn && total > 0);
    vaultBtnIcon.innerHTML = ICONS[loggedIn ? 'key' : 'lock'];
    vaultBtnLabel.textContent = loggedIn
      ? (total > 0 ? 'Akun (' + total + ')' : 'Akun')
      : 'Akun';
    vaultBtn.title = loggedIn
      ? (total + ' catatan akun tersimpan — Klik untuk membuka')
      : 'Terkunci — Login terlebih dahulu untuk melihat username & password aplikasi';

    authBtn.classList.toggle('is-logged-in', loggedIn);
    authBtnIcon.innerHTML = ICONS[loggedIn ? 'user' : 'log-in'];
    authBtnLabel.textContent = loggedIn ? (currentUser.username || 'Profil') : 'Masuk';
    authBtn.title = loggedIn
      ? ('Masuk sebagai ' + currentUser.name + ' (' + currentUser.username + ') — Klik untuk kelola sesi / keluar')
      : 'Masuk untuk mengelola tombol & melihat akun aplikasi';

    if (mnavAccBadge) {
      mnavAccBadge.textContent = String(total);
      mnavAccBadge.hidden = !loggedIn || total <= 0;
    }
    if (mnavAuthIcon && mnavAuthLabel && mnavAuthBtn) {
      mnavAuthIcon.innerHTML = ICONS[loggedIn ? 'user' : 'log-in'];
      mnavAuthLabel.textContent = loggedIn ? 'Profil' : 'Masuk';
      mnavAuthBtn.classList.toggle('is-active', false);
    }
    syncMobileNavActive();
  }

  // =========================================
  // Floating Quick-Copy Bar (Khusus Mode Admin)
  // =========================================
  function hideQuickCopyDock() {
    if (!quickCopyDock) return;
    quickCopyDock.hidden = true;
    quickCopyDock.innerHTML = '';
  }

  function showQuickCopyDock(app, selectedAccId, targetUrl, autoCopyUsername) {
    if (!quickCopyDock || !isAdmin() || !app) return;
    const allAccs = getAccountsForApp(app.id);
    if (allAccs.length === 0) return;

    const exactForUrl = targetUrl ? getAccountsForLink(app, targetUrl) : [];
    const accList = exactForUrl.length > 0 ? exactForUrl : allAccs;
    const activeAcc =
      allAccs.find(function (a) { return a.id === selectedAccId; }) ||
      accList[0];

    const links = getAppLinks(app);
    const openUrl = targetUrl || activeAcc.link_url || (links.length > 0 ? links[0].url : app.url);
    const linkLabel = (links.length > 1 && openUrl) ? getLinkLabelForUrl(app, openUrl) : '';
    const labelText = activeAcc.label && activeAcc.label.trim() ? activeAcc.label.trim() : 'Akun Utama';
    const headerTitle = app.name + (linkLabel ? (' — ' + linkLabel) : '') + ' • ' + labelText;

    if (autoCopyUsername && activeAcc.username) {
      copyText(activeAcc.username, '⚡ Username ' + (linkLabel || app.name));
    }

    const chipPool = allAccs.length > 1 ? allAccs : [];
    const accChipsHtml = chipPool.length > 1
      ? '<div class="qcd-account-tabs">' +
          chipPool.map(function (a, i) {
            const lbl = (a.label && a.label.trim()) ? a.label.trim() : ('Akun ' + (i + 1));
            const lName = (links.length > 1 && a.link_url) ? (getLinkLabelForUrl(app, a.link_url) + ': ') : '';
            return '<button type="button" class="qcd-acc-chip ' + (a.id === activeAcc.id ? 'is-active' : '') + '" data-qcd-acc="' + escapeHtml(a.id) + '">' + escapeHtml(lName + lbl) + '</button>';
          }).join('') +
        '</div>'
      : '';

    quickCopyDock.innerHTML =
      '<div class="qcd-header">' +
        '<div class="qcd-title-group">' +
          '<span class="qcd-bolt" aria-hidden="true">' + svgIcon('zap') + '</span>' +
          '<div class="qcd-meta">' +
            '<span class="qcd-app">' + escapeHtml(headerTitle) + '</span>' +
            '<span class="qcd-sub" id="qcdSubHint">' + (autoCopyUsername ? 'Username otomatis disalin — tinggal Tempel (Ctrl+V), lalu salin Password' : ('User: ' + escapeHtml(activeAcc.username))) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="cred-card-tools">' +
          '<a class="mini-icon-btn" href="' + escapeHtml(openUrl) + '" target="_blank" rel="noopener noreferrer" title="Buka halaman login lagi" aria-label="Buka lagi">' + svgIcon('external') + '</a>' +
          '<button type="button" id="qcdCloseBtn" class="mini-icon-btn" title="Tutup panel salin cepat" aria-label="Tutup">' + svgIcon('x') + '</button>' +
        '</div>' +
      '</div>' +
      accChipsHtml +
      '<div class="qcd-actions">' +
        '<button type="button" id="qcdCopyUserBtn" class="btn-secondary ' + (autoCopyUsername ? 'qcd-btn-done' : '') + '">' + svgIcon('copy') + (autoCopyUsername ? ' ✓ Username Disalin' : ' Salin Username') + '</button>' +
        '<button type="button" id="qcdCopyPwdBtn" class="btn-primary">' + svgIcon('key') + ' Salin Password</button>' +
      '</div>';

    quickCopyDock.hidden = false;

    const userBtn = quickCopyDock.querySelector('#qcdCopyUserBtn');
    const pwdBtn = quickCopyDock.querySelector('#qcdCopyPwdBtn');
    const subHint = quickCopyDock.querySelector('#qcdSubHint');

    userBtn.addEventListener('click', function () {
      copyText(activeAcc.username, 'Username ' + (linkLabel || app.name));
      userBtn.classList.add('qcd-btn-done');
      userBtn.innerHTML = svgIcon('copy') + ' ✓ Username Disalin';
      if (subHint) subHint.textContent = 'Username tersalin — tekan Ctrl+V di kolom Username';
    });

    pwdBtn.addEventListener('click', function () {
      copyText(activeAcc.password, 'Password ' + (linkLabel || app.name));
      pwdBtn.classList.add('qcd-btn-done');
      pwdBtn.innerHTML = svgIcon('key') + ' ✓ Password Disalin';
      if (subHint) subHint.textContent = 'Password tersalin — tekan Ctrl+V di kolom Password';
    });

    quickCopyDock.querySelector('#qcdCloseBtn').addEventListener('click', hideQuickCopyDock);

    quickCopyDock.querySelectorAll('.qcd-acc-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        const pickedId = chip.getAttribute('data-qcd-acc');
        const picked = allAccs.find(function (a) { return a.id === pickedId; });
        const nextUrl = (picked && picked.link_url) ? picked.link_url : openUrl;
        showQuickCopyDock(app, pickedId, nextUrl, true);
      });
    });
  }

  // =========================================
  // Super-App v3.0: In-App Workspace & Multi-App Switcher
  // =========================================
  function canEmbedUrl(url) {
    try {
      const u = new URL(url, window.location.href);
      const host = u.hostname.toLowerCase();
      if (host === window.location.hostname.toLowerCase()) return true;
      if (host === 'tegalsari.id' || host.endsWith('.tegalsari.id')) return true;
      if (host.endsWith('.workers.dev') || host.endsWith('.pages.dev')) return true;
      if (host === 'localhost' || host === '127.0.0.1') return true;
      return false;
    } catch (_) {
      return false;
    }
  }

  function isAppRunning(appId) {
    return openWorkspaces.some(function (w) { return w.appId === appId; });
  }

  function syncInAppModeUI() {
    if (!inAppModeToggle || !inAppModeLabel) return;
    inAppModeToggle.classList.toggle('is-on', inAppMode);
    inAppModeToggle.setAttribute('aria-pressed', String(inAppMode));
    inAppModeLabel.textContent = inAppMode ? '1 Genggaman: ON' : '1 Genggaman: OFF';
  }

  function syncRunningAppsUI() {
    const count = openWorkspaces.length;
    if (heroCountOpen) heroCountOpen.textContent = String(count);
    if (topbarRunningBtn && topbarRunningLabel) {
      topbarRunningBtn.hidden = count === 0;
      topbarRunningLabel.textContent = count + ' Aktif';
    }
    if (mnavRunningBadge) {
      mnavRunningBadge.hidden = count === 0;
      mnavRunningBadge.textContent = String(count);
    }
    if (saOpenCountPill) saOpenCountPill.textContent = String(count);

    // Strip "Aplikasi Sedang Terbuka" di Beranda
    if (runningAppsBar && runningAppsChips) {
      runningAppsBar.hidden = count === 0;
      runningAppsChips.innerHTML = '';
      openWorkspaces.forEach(function (ws) {
        const chip = document.createElement('div');
        chip.className = 'sa-running-chip' + (ws.key === activeWorkspaceKey ? ' is-current' : '');
        chip.innerHTML =
          '<button type="button" class="sa-running-chip-main" title="Lanjutkan ' + escapeHtml(ws.appName) + '">' +
            '<span class="sa-running-chip-icon tone-' + escapeHtml(ws.tone || 'teal') + '">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                (ICONS[ws.icon] || ICONS['globe']) +
              '</svg>' +
            '</span>' +
            '<span class="sa-running-chip-name">' + escapeHtml(ws.appName) + '</span>' +
          '</button>' +
          '<button type="button" class="sa-running-chip-close" title="Tutup ' + escapeHtml(ws.appName) + '" aria-label="Tutup">' + svgIcon('x') + '</button>';
        chip.querySelector('.sa-running-chip-main').addEventListener('click', function () {
          activateWorkspace(ws.key);
        });
        chip.querySelector('.sa-running-chip-close').addEventListener('click', function (e) {
          e.stopPropagation();
          closeWorkspaceTab(ws.key);
        });
        runningAppsChips.appendChild(chip);
      });
    }

    // Strip Tab di dalam Workspace (saat >= 2 app aktif)
    if (saTabStrip) {
      saTabStrip.hidden = count < 2;
      saTabStrip.innerHTML = '';
      if (count >= 2) {
        openWorkspaces.forEach(function (ws) {
          const tab = document.createElement('div');
          tab.className = 'sa-ws-tab' + (ws.key === activeWorkspaceKey ? ' is-active' : '');
          tab.innerHTML =
            '<button type="button" class="sa-ws-tab-btn">' +
              '<span class="sa-ws-tab-dot tone-' + escapeHtml(ws.tone || 'teal') + '"></span>' +
              '<span>' + escapeHtml(ws.appName) + '</span>' +
            '</button>' +
            '<button type="button" class="sa-ws-tab-x" aria-label="Tutup">' + svgIcon('x') + '</button>';
          tab.querySelector('.sa-ws-tab-btn').addEventListener('click', function () {
            activateWorkspace(ws.key);
          });
          tab.querySelector('.sa-ws-tab-x').addEventListener('click', function (e) {
            e.stopPropagation();
            closeWorkspaceTab(ws.key);
          });
          saTabStrip.appendChild(tab);
        });
        const plusBtn = document.createElement('button');
        plusBtn.type = 'button';
        plusBtn.className = 'sa-ws-tab-add';
        plusBtn.innerHTML = svgIcon('plus') + '<span>Buka Lainnya</span>';
        plusBtn.addEventListener('click', openSwitcherDrawer);
        saTabStrip.appendChild(plusBtn);
      }
    }

    // Update indikator hijau di kartu Beranda tanpa render ulang penuh
    document.querySelectorAll('.app-card[data-app-id]').forEach(function (el) {
      el.classList.toggle('is-running', isAppRunning(el.getAttribute('data-app-id')));
    });
  }

  function showWorkspaceShell() {
    if (!superAppWorkspace) return;
    isWorkspaceVisible = true;
    superAppWorkspace.hidden = false;
    document.body.classList.add('sa-workspace-open');
  }

  function minimizeWorkspaceToHome() {
    if (!superAppWorkspace) return;
    isWorkspaceVisible = false;
    if (saSwitcherDrawer) saSwitcherDrawer.hidden = true;
    superAppWorkspace.hidden = true;
    document.body.classList.remove('sa-workspace-open');
    syncRunningAppsUI();
  }

  function activateWorkspace(key) {
    const ws = openWorkspaces.find(function (item) { return item.key === key; });
    if (!ws) return;
    activeWorkspaceKey = key;

    openWorkspaces.forEach(function (item) {
      if (item.iframeEl) {
        item.iframeEl.classList.toggle('is-active', item.key === key);
      }
    });

    if (saCurrentIcon) {
      saCurrentIcon.className = 'sa-ws-current-icon tone-' + (ws.tone || 'teal');
      saCurrentIcon.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
          (ICONS[ws.icon] || ICONS['globe']) +
        '</svg>';
    }
    if (saCurrentTitle) saCurrentTitle.textContent = ws.appName;
    if (saCurrentSub) saCurrentSub.textContent = ws.label && ws.label !== 'Link Utama' ? ws.label : formatDomain(ws.url);
    if (saWsExternalBtn) saWsExternalBtn.href = ws.url;

    const appObj = getAppById(ws.appId);
    const hasAcc = isLoggedIn() && appObj && getAccountsForApp(appObj.id).length > 0;
    if (saWsAccountBtn) saWsAccountBtn.hidden = !hasAcc;
    if (saFrameProgress) saFrameProgress.hidden = !!ws.loaded;
    if (saSwitcherDrawer) saSwitcherDrawer.hidden = true;

    showWorkspaceShell();
    syncRunningAppsUI();
  }

  function openInSuperApp(app, targetUrl, linkLabel, forceEmbed) {
    if (!app) return;
    const links = getAppLinks(app);
    const url = targetUrl || (links.length > 0 ? links[0].url : app.url);
    if (!url) return;

    // Jika domain eksternal (bank/pemerintah pusat) & tidak dipaksa embed, buka tab baru dengan mulus
    if (!forceEmbed && (!inAppMode || !canEmbedUrl(url))) {
      window.open(url, '_blank', 'noopener,noreferrer');
      if (isAdmin() && getAccountsForApp(app.id).length > 0) {
        const matchedAcc = findBestAccountForLink(app, url);
        triggerAdminQuickLaunch(app, matchedAcc, url, false);
      }
      return;
    }

    const key = app.id + '::' + normalizeLinkKey(url);
    const existing = openWorkspaces.find(function (w) { return w.key === key; });
    if (existing) {
      activateWorkspace(existing.key);
      return;
    }

    // Batasi maksimum 6 iframe aktif agar RAM HP tetap ringan
    if (openWorkspaces.length >= MAX_OPEN_APPS) {
      const oldest = openWorkspaces.shift();
      if (oldest && oldest.iframeEl && oldest.iframeEl.parentNode) {
        oldest.iframeEl.parentNode.removeChild(oldest.iframeEl);
      }
    }

    const iframe = document.createElement('iframe');
    iframe.className = 'sa-app-iframe';
    iframe.src = url;
    iframe.title = app.name;
    iframe.setAttribute('allow', 'clipboard-read; clipboard-write; fullscreen; geolocation; camera; microphone');
    iframe.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');

    const wsObj = {
      key: key,
      appId: app.id,
      appName: app.name,
      icon: app.icon || 'globe',
      tone: app.tone || 'teal',
      url: url,
      label: linkLabel || getLinkLabelForUrl(app, url) || 'Link Utama',
      iframeEl: iframe,
      loaded: false
    };

    iframe.addEventListener('load', function () {
      wsObj.loaded = true;
      if (activeWorkspaceKey === wsObj.key && saFrameProgress) {
        saFrameProgress.hidden = true;
      }
    });

    if (saFrameStage) saFrameStage.appendChild(iframe);
    openWorkspaces.push(wsObj);
    activateWorkspace(wsObj.key);

    if (isAdmin() && getAccountsForApp(app.id).length > 0) {
      const matchedAcc = findBestAccountForLink(app, url);
      if (matchedAcc) showQuickCopyDock(app, matchedAcc.id, url, false);
    }
  }

  function closeWorkspaceTab(key) {
    const idx = openWorkspaces.findIndex(function (w) { return w.key === key; });
    if (idx === -1) return;
    const removed = openWorkspaces.splice(idx, 1)[0];
    if (removed && removed.iframeEl && removed.iframeEl.parentNode) {
      removed.iframeEl.parentNode.removeChild(removed.iframeEl);
    }

    if (openWorkspaces.length === 0) {
      activeWorkspaceKey = null;
      minimizeWorkspaceToHome();
      showToast('Semua aplikasi ditutup');
      return;
    }

    if (activeWorkspaceKey === key) {
      const nextWs = openWorkspaces[Math.max(0, idx - 1)];
      if (isWorkspaceVisible) activateWorkspace(nextWs.key);
      else activeWorkspaceKey = nextWs.key;
    }
    syncRunningAppsUI();
    if (saSwitcherDrawer && !saSwitcherDrawer.hidden) renderSwitcherDrawer();
  }

  function closeAllWorkspaces() {
    openWorkspaces.forEach(function (w) {
      if (w.iframeEl && w.iframeEl.parentNode) w.iframeEl.parentNode.removeChild(w.iframeEl);
    });
    openWorkspaces = [];
    activeWorkspaceKey = null;
    minimizeWorkspaceToHome();
    showToast('Semua aplikasi aktif ditutup');
  }

  function renderSwitcherDrawer() {
    if (!saSwitcherBody) return;
    saSwitcherBody.innerHTML = '';

    // 1. Daftar aplikasi yang sedang aktif di memori
    const runningWrap = document.createElement('div');
    runningWrap.className = 'sa-sw-section';
    runningWrap.innerHTML = '<div class="sa-sw-title">Sedang Dibuka (' + openWorkspaces.length + ')</div>';
    if (openWorkspaces.length === 0) {
      runningWrap.innerHTML += '<p class="sa-sw-empty">Belum ada aplikasi yang dibuka. Pilih aplikasi desa di bawah untuk membuka langsung dalam 1 layar.</p>';
    } else {
      const list = document.createElement('div');
      list.className = 'sa-sw-running-list';
      openWorkspaces.forEach(function (ws) {
        const row = document.createElement('div');
        row.className = 'sa-sw-row' + (ws.key === activeWorkspaceKey ? ' is-active' : '');
        row.innerHTML =
          '<button type="button" class="sa-sw-row-main">' +
            '<span class="sa-running-chip-icon tone-' + escapeHtml(ws.tone) + '">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
                (ICONS[ws.icon] || ICONS['globe']) +
              '</svg>' +
            '</span>' +
            '<span class="sa-sw-row-text">' +
              '<strong>' + escapeHtml(ws.appName) + '</strong>' +
              '<small>' + escapeHtml(formatDomain(ws.url)) + '</small>' +
            '</span>' +
            (ws.key === activeWorkspaceKey ? '<span class="sa-sw-pill">Aktif</span>' : '') +
          '</button>' +
          '<button type="button" class="sa-sw-row-close" title="Tutup">' + svgIcon('x') + '</button>';
        row.querySelector('.sa-sw-row-main').addEventListener('click', function () {
          activateWorkspace(ws.key);
        });
        row.querySelector('.sa-sw-row-close').addEventListener('click', function (e) {
          e.stopPropagation();
          closeWorkspaceTab(ws.key);
        });
        list.appendChild(row);
      });
      runningWrap.appendChild(list);
    }
    saSwitcherBody.appendChild(runningWrap);

    // 2. Peluncur cepat semua Aplikasi Desa (langsung buka in-app!)
    const quickWrap = document.createElement('div');
    quickWrap.className = 'sa-sw-section';
    quickWrap.innerHTML = '<div class="sa-sw-title">Buka Cepat Aplikasi Desa</div>';
    const quickGrid = document.createElement('div');
    quickGrid.className = 'sa-sw-quick-grid';
    const desaApps = APPS.filter(function (a) {
      const links = getAppLinks(a);
      const u = links.length > 0 ? links[0].url : a.url;
      return a.category === 'desa' || canEmbedUrl(u);
    });
    desaApps.forEach(function (app) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sa-sw-tile' + (isAppRunning(app.id) ? ' is-running' : '');
      btn.innerHTML =
        '<span class="sa-sw-tile-icon tone-' + escapeHtml(app.tone || 'teal') + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
            (ICONS[app.icon] || ICONS['globe']) +
          '</svg>' +
        '</span>' +
        '<span class="sa-sw-tile-label">' + escapeHtml(app.name) + '</span>';
      btn.addEventListener('click', function () {
        const links = getAppLinks(app);
        const u = links.length > 0 ? links[0].url : app.url;
        openInSuperApp(app, u, links.length > 0 ? links[0].label : 'Link Utama', false);
      });
      quickGrid.appendChild(btn);
    });
    quickWrap.appendChild(quickGrid);
    saSwitcherBody.appendChild(quickWrap);
  }

  function openSwitcherDrawer() {
    if (!saSwitcherDrawer || !superAppWorkspace) return;
    if (superAppWorkspace.hidden) {
      showWorkspaceShell();
      if (openWorkspaces.length === 0) {
        if (saCurrentTitle) saCurrentTitle.textContent = 'Pilih Aplikasi';
        if (saCurrentSub) saCurrentSub.textContent = 'Mode 1 Genggaman';
      }
    }
    renderSwitcherDrawer();
    saSwitcherDrawer.hidden = false;
  }

  function triggerAdminQuickLaunch(app, account, targetUrl, openNewTab) {
    if (!isAdmin() || !app) return;
    const accList = getAccountsForApp(app.id);
    if (accList.length === 0) return;

    const links = getAppLinks(app);
    const url = targetUrl || (account && account.link_url) || (links.length > 0 ? links[0].url : app.url);
    const chosenAcc = account || findBestAccountForLink(app, url) || accList[0];

    if (openNewTab && url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
    showQuickCopyDock(app, chosenAcc.id, url, true);
  }

  // =========================================
  // Modal Helpers
  // =========================================
  function openModal() {
    vaultModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    vaultModal.hidden = true;
    document.body.style.overflow = '';
  }

  function setModalHeader(title, subtitle, iconName, tone) {
    modalTitle.textContent = title;
    modalSubtitle.textContent = subtitle || '';
    modalHeaderIcon.className = 'modal-header-icon' + (tone ? ' tone-' + tone : '');
    modalHeaderIcon.innerHTML = svgIcon(iconName || 'key');
  }

  function bindPasswordToggle(inputEl, toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const isPassword = inputEl.type === 'password';
      inputEl.type = isPassword ? 'text' : 'password';
      toggleBtn.innerHTML = svgIcon(isPassword ? 'eye-off' : 'eye');
      toggleBtn.title = isPassword ? 'Sembunyikan' : 'Tampilkan';
    });
  }

  // =========================================
  // Login Modal & Auth Guard
  // =========================================
  function openLoginModal(onSuccessCallback) {
    closeOpenCardMenu();
    setModalHeader(
      'Login Catatan Akun',
      'Masuk dengan username & password untuk melihat data login aplikasi',
      'lock',
      'teal'
    );

    modalBody.innerHTML =
      '<div class="login-lock-box">' +
        svgIcon('shield-check') +
        '<div>Masuk dengan akun perangkat desa untuk <strong>mengelola tombol akses cepat</strong> serta <strong>melihat username &amp; password aplikasi</strong>.</div>' +
      '</div>' +
      '<form id="loginForm" class="vault-form">' +
        '<div class="form-group">' +
          '<label for="loginUsername">Username</label>' +
          '<input id="loginUsername" class="form-input" type="text" autocomplete="username" placeholder="Masukkan username" required>' +
        '</div>' +
        '<div class="form-group">' +
          '<label for="loginPassword">Password</label>' +
          '<div class="input-wrap">' +
            '<input id="loginPassword" class="form-input" type="password" autocomplete="current-password" placeholder="Masukkan password" required>' +
            '<button type="button" class="input-eye-btn" id="toggleLoginPwd" title="Tampilkan">' + svgIcon('eye') + '</button>' +
          '</div>' +
        '</div>' +
        '<p id="loginError" class="form-error" hidden></p>' +
        '<div class="btn-row is-between">' +
          '<button type="button" id="cancelLoginBtn" class="btn-secondary">Batal</button>' +
          '<button type="submit" id="submitLoginBtn" class="btn-primary">' + svgIcon('log-in') + ' Masuk</button>' +
        '</div>' +
      '</form>';

    const form = document.getElementById('loginForm');
    const userInput = document.getElementById('loginUsername');
    const pwdInput = document.getElementById('loginPassword');
    const errEl = document.getElementById('loginError');
    const submitBtn = document.getElementById('submitLoginBtn');

    bindPasswordToggle(pwdInput, document.getElementById('toggleLoginPwd'));
    document.getElementById('cancelLoginBtn').addEventListener('click', closeModal);

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      errEl.hidden = true;
      const username = userInput.value.trim();
      const password = pwdInput.value;
      if (!username || !password) return;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Memeriksa...';
      setSyncUI('syncing');

      try {
        const res = await apiPost('login', { username: username, password: password });
        const loginResult = res.result || {};
        if (!loginResult.token || !loginResult.user) {
          throw new Error('Respons login tidak valid.');
        }
        saveAuthToken(loginResult.token);
        currentUser = loginResult.user;
        if (res.data) applyServerData(res.data);
        setSyncUI('online');
        showToast('Selamat datang, ' + currentUser.name);

        if (typeof onSuccessCallback === 'function') {
          onSuccessCallback();
        } else {
          closeModal();
        }
      } catch (err) {
        setSyncUI('online');
        errEl.textContent = err && err.message ? err.message : 'Login gagal. Periksa username & password.';
        errEl.hidden = false;
        submitBtn.disabled = false;
        submitBtn.innerHTML = svgIcon('log-in') + ' Masuk';
        pwdInput.focus();
      }
    });

    openModal();
    setTimeout(function () { userInput.focus(); }, 40);
  }

  // =========================================
  // Modal Multi-Link Chooser (saat 1 tombol punya >= 2 URL)
  // =========================================
  function openMultiLinkChooserModal(app) {
    closeOpenCardMenu();
    const links = getAppLinks(app);
    setModalHeader(
      app.name,
      links.length + ' tautan tersimpan — pilih link yang ingin dibuka',
      app.icon,
      app.tone
    );

    modalBody.innerHTML = '';

    const listEl = document.createElement('div');
    listEl.className = 'chooser-list';

    const loggedInChooser = isLoggedIn();
    links.forEach(function (linkObj, idx) {
      const linkAccs = loggedInChooser ? getAccountsForLink(app, linkObj.url) : [];
      const item = document.createElement('div');
      item.className = 'chooser-item';
      const isEmbed = canEmbedUrl(linkObj.url);
      item.innerHTML =
        '<a class="chooser-item-main" href="' + escapeHtml(linkObj.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span class="chooser-item-label">' +
            '<span class="chooser-item-num">' + (idx + 1) + '</span>' +
            escapeHtml(linkObj.label) +
            (linkAccs.length > 0 ? '<span class="chooser-acc-pill">' + linkAccs.length + ' Akun</span>' : '') +
          '</span>' +
          '<span class="chooser-item-url">' + escapeHtml(linkObj.url) + '</span>' +
        '</a>' +
        '<div class="chooser-item-actions">' +
          (loggedInChooser ? '<button type="button" class="mini-icon-btn btn-link-acc" title="' + (linkAccs.length > 0 ? 'Lihat / edit akun untuk link ini' : 'Tambah akun khusus link ini') + '" aria-label="Akun link ini">' + svgIcon('key') + '</button>' : '') +
          '<button type="button" class="mini-icon-btn btn-copy-single" title="Salin URL" aria-label="Salin URL">' + svgIcon('copy') + '</button>' +
          '<a class="btn-primary btn-sm" href="' + escapeHtml(linkObj.url) + '" target="_blank" rel="noopener noreferrer">' + (isEmbed && inAppMode ? 'Buka' : 'Buka ' + svgIcon('external')) + '</a>' +
        '</div>';

      const linkAccBtn = item.querySelector('.btn-link-acc');
      if (linkAccBtn) {
        linkAccBtn.addEventListener('click', function () {
          if (linkAccs.length > 0) renderAppAccountsView(app.id);
          else renderAppAccountFormView(app.id, null, false, linkObj.url);
        });
      }

      item.querySelector('.btn-copy-single').addEventListener('click', function () {
        copyText(linkObj.url, linkObj.label);
      });

      const openChosenLink = function (e) {
        if (inAppMode && isEmbed) {
          e.preventDefault();
          closeModal();
          openInSuperApp(app, linkObj.url, linkObj.label, false);
          return;
        }
        if (isAdmin() && getAccountsForApp(app.id).length > 0) {
          const matchedAcc = findBestAccountForLink(app, linkObj.url);
          triggerAdminQuickLaunch(app, matchedAcc, linkObj.url, false);
          closeModal();
        }
      };
      item.querySelector('.chooser-item-main').addEventListener('click', openChosenLink);
      item.querySelector('a.btn-primary').addEventListener('click', openChosenLink);

      listEl.appendChild(item);
    });
    modalBody.appendChild(listEl);

    const divider = document.createElement('div');
    divider.className = 'vault-divider';
    modalBody.appendChild(divider);

    const loggedIn = isLoggedIn();
    const footerRow = document.createElement('div');
    footerRow.className = 'btn-row is-between';
    footerRow.innerHTML =
      '<div class="btn-row">' +
        '<button type="button" id="chooserOpenAllBtn" class="btn-secondary btn-sm">' + svgIcon('external') + ' Buka Semua (' + links.length + ')</button>' +
        (loggedIn ? '<button type="button" id="chooserEditBtn" class="btn-secondary btn-sm">' + svgIcon('edit') + ' Edit Link</button>' : '') +
      '</div>' +
      (loggedIn
        ? '<button type="button" id="chooserAccountBtn" class="btn-secondary btn-sm">' + svgIcon('key') + ' Akun</button>'
        : '<button type="button" id="chooserCloseBtn" class="btn-secondary btn-sm">Tutup</button>');

    footerRow.querySelector('#chooserOpenAllBtn').addEventListener('click', function () {
      links.forEach(function (l) {
        window.open(l.url, '_blank', 'noopener,noreferrer');
      });
    });
    if (loggedIn) {
      footerRow.querySelector('#chooserEditBtn').addEventListener('click', function () {
        openLinkFormModal(app);
      });
      footerRow.querySelector('#chooserAccountBtn').addEventListener('click', function () {
        openAppAccountsModal(app.id);
      });
    } else {
      footerRow.querySelector('#chooserCloseBtn').addEventListener('click', closeModal);
    }
    modalBody.appendChild(footerRow);

    openModal();
  }

  // =========================================
  // Modal Status Database Google Sheets
  // =========================================
  function openDatabaseModal() {
    closeOpenCardMenu();
    if (!isLoggedIn()) {
      openLoginModal(openDatabaseModal);
      return;
    }
    setModalHeader(
      'Database Google Sheets',
      'Sinkronisasi cloud untuk semua perangkat (PC & Smartphone)',
      'database',
      'teal'
    );

    const sheetUrl = 'https://docs.google.com/spreadsheets/d/' + encodeURIComponent(SPREADSHEET_ID) + '/edit';
    let statusText = 'Terhubung ke Google Sheets';
    if (syncState === 'syncing') statusText = 'Sedang menyinkronkan...';
    else if (syncState === 'error') statusText = 'Gagal terhubung: ' + (lastSyncError || 'Cek config.js / jaringan');

    const lastSyncText = lastSyncedAt
      ? new Date(lastSyncedAt).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })
      : '-';

    modalBody.innerHTML =
      '<div class="db-status-card">' +
        '<div class="db-status-row"><span>Status Koneksi</span><strong>' + escapeHtml(statusText) + '</strong></div>' +
        '<div class="db-status-row"><span>Status Sesi</span><strong>' + (isLoggedIn() ? ('Login: ' + escapeHtml(currentUser.username)) : 'Belum Login (Akun Terkunci)') + '</strong></div>' +
        '<div class="db-status-row"><span>Spreadsheet ID</span><code>' + escapeHtml(SPREADSHEET_ID) + '</code></div>' +
        '<div class="db-status-row"><span>Total Tombol / Akun</span><strong>' + APPS.length + ' tombol &bull; ' + getTotalSavedAccounts() + ' akun</strong></div>' +
        '<div class="db-status-row"><span>Sinkron Terakhir</span><span>' + escapeHtml(lastSyncText) + '</span></div>' +
        '<div class="btn-row" style="margin-top:8px;">' +
          '<button type="button" id="dbSyncNowBtn" class="btn-primary btn-sm">' + svgIcon('refresh') + ' Sinkronkan Sekarang</button>' +
          '<button type="button" id="dbPingBtn" class="btn-secondary btn-sm">Uji Koneksi</button>' +
          '<a class="btn-secondary btn-sm" href="' + sheetUrl + '" target="_blank" rel="noopener noreferrer">Buka Spreadsheet ' + svgIcon('external') + '</a>' +
        '</div>' +
      '</div>';

    document.getElementById('dbSyncNowBtn').addEventListener('click', async function () {
      this.disabled = true;
      await syncFromCloud(false);
      openDatabaseModal();
    });

    document.getElementById('dbPingBtn').addEventListener('click', async function () {
      const btn = this;
      btn.disabled = true;
      try {
        const res = await apiGet('ping');
        showToast('Koneksi OK: ' + (res.spreadsheet || 'Google Sheets') + ' (v' + (res.version || '?') + ')');
        setSyncUI('online');
      } catch (err) {
        showToast('Ping gagal: ' + (err.message || 'Cek koneksi'));
        setSyncUI('error', err.message);
      } finally {
        btn.disabled = false;
      }
    });

    openModal();
  }

  // =========================================
  // Manajemen Tombol Akses Cepat (Multi-Link Tambah / Edit / Hapus)
  // =========================================
  function openLinkFormModal(existingApp) {
    closeOpenCardMenu();
    if (!isLoggedIn()) {
      openLoginModal(function () { openLinkFormModal(existingApp); });
      return;
    }
    const isEdit = !!existingApp;
    let selectedTone = isEdit ? (existingApp.tone || 'teal') : 'teal';
    let selectedIcon = isEdit ? (existingApp.icon || 'globe') : 'globe';
    const initialLinks = isEdit
      ? getAppLinks(existingApp)
      : [{ label: 'Link Utama', url: '' }];

    setModalHeader(
      isEdit ? 'Edit Tombol Akses Cepat' : 'Tambah Tombol Akses Cepat',
      'Satu tombol dapat menyimpan 1, 2, atau lebih link/URL sekaligus',
      isEdit ? selectedIcon : 'plus',
      isEdit ? selectedTone : ''
    );

    const colorSwatchesHtml = LINK_TONES.map(function (t) {
      return '<button type="button" class="color-swatch ' + (t.key === selectedTone ? 'is-selected' : '') + '" data-tone="' + t.key + '" style="background:' + t.hex + '" title="' + t.label + '" aria-label="Warna ' + t.label + '"></button>';
    }).join('');

    const iconChoicesHtml = LINK_ICON_CHOICES.map(function (ic) {
      return '<button type="button" class="icon-choice ' + (ic === selectedIcon ? 'is-selected' : '') + '" data-icon="' + ic + '" title="' + ic + '" aria-label="Ikon ' + ic + '">' + svgIcon(ic) + '</button>';
    }).join('');

    modalBody.innerHTML =
      '<form id="linkForm" class="vault-form">' +
        '<div class="form-group">' +
          '<label for="linkName">Nama Tombol Akses Cepat</label>' +
          '<input id="linkName" class="form-input" type="text" placeholder="Contoh: Siskeudes, Website Desa, SPJ" required value="' + escapeHtml(isEdit ? existingApp.name : '') + '">' +
        '</div>' +
        '<div class="form-group">' +
          '<div class="link-rows-header">' +
            '<label>Daftar Link / URL <span class="form-hint">(bisa lebih dari 1)</span></label>' +
            '<button type="button" id="addMoreUrlRowBtn" class="btn-secondary btn-sm">' + svgIcon('plus') + ' Tambah Link</button>' +
          '</div>' +
          '<div id="linkRowsList" class="link-rows-list"></div>' +
        '</div>' +
        '<div class="form-group">' +
          '<label for="linkCategory">Kategori</label>' +
          '<select id="linkCategory" class="form-input">' +
            '<option value="desa"' + (isEdit && existingApp.category === 'kabupaten' ? '' : ' selected') + '>Aplikasi Desa</option>' +
            '<option value="kabupaten"' + (isEdit && existingApp.category === 'kabupaten' ? ' selected' : '') + '>Aplikasi Kabupaten</option>' +
          '</select>' +
        '</div>' +
        '<div class="form-group">' +
          '<label for="linkDesc">Keterangan Singkat <span class="form-hint">(opsional)</span></label>' +
          '<input id="linkDesc" class="form-input" type="text" placeholder="Contoh: Portal pelaporan bulanan" value="' + escapeHtml(isEdit ? existingApp.description : '') + '">' +
        '</div>' +
        '<div class="form-group">' +
          '<label>Warna Ikon</label>' +
          '<div class="picker-grid-colors" id="tonePicker">' + colorSwatchesHtml + '</div>' +
        '</div>' +
        '<div class="form-group">' +
          '<label>Pilih Ikon</label>' +
          '<div class="picker-grid-icons" id="iconPicker">' + iconChoicesHtml + '</div>' +
        '</div>' +
        '<p id="linkFormError" class="form-error" hidden></p>' +
        '<div class="btn-row is-between">' +
          (isEdit
            ? '<button type="button" id="deleteLinkBtn" class="btn-danger-ghost">' + svgIcon('trash') + ' Hapus Tombol</button>'
            : '<button type="button" id="cancelLinkBtn" class="btn-secondary">Batal</button>') +
          '<div class="btn-row">' +
            (isEdit ? '<button type="button" id="cancelLinkBtn" class="btn-secondary">Batal</button>' : '') +
            '<button type="submit" id="submitLinkBtn" class="btn-primary">' + (isEdit ? 'Simpan Perubahan' : 'Tambahkan') + '</button>' +
          '</div>' +
        '</div>' +
      '</form>';

    const form = document.getElementById('linkForm');
    const nameInput = document.getElementById('linkName');
    const rowsList = document.getElementById('linkRowsList');
    const catInput = document.getElementById('linkCategory');
    const descInput = document.getElementById('linkDesc');
    const errorEl = document.getElementById('linkFormError');
    const submitBtn = document.getElementById('submitLinkBtn');

    function updateRemoveButtonsState() {
      const items = rowsList.querySelectorAll('.link-row-item');
      items.forEach(function (row) {
        const rmBtn = row.querySelector('.link-row-remove');
        if (rmBtn) rmBtn.disabled = items.length <= 1;
      });
    }

    function addLinkRow(labelVal, urlVal, focusUrl) {
      const idx = rowsList.querySelectorAll('.link-row-item').length + 1;
      const row = document.createElement('div');
      row.className = 'link-row-item';
      row.innerHTML =
        '<input type="text" class="form-input link-row-label" placeholder="Label (mis. Server ' + idx + ')" value="' + escapeHtml(labelVal || '') + '">' +
        '<input type="text" class="form-input link-row-url" placeholder="https://contoh.tegalsari.id/" value="' + escapeHtml(urlVal || '') + '" required>' +
        '<button type="button" class="link-row-remove" title="Hapus baris link ini" aria-label="Hapus link">' + svgIcon('x') + '</button>';

      row.querySelector('.link-row-remove').addEventListener('click', function () {
        if (rowsList.querySelectorAll('.link-row-item').length <= 1) return;
        row.remove();
        updateRemoveButtonsState();
      });

      rowsList.appendChild(row);
      updateRemoveButtonsState();
      if (focusUrl) row.querySelector('.link-row-url').focus();
    }

    initialLinks.forEach(function (l) {
      addLinkRow(l.label, l.url, false);
    });

    document.getElementById('addMoreUrlRowBtn').addEventListener('click', function () {
      const nextNum = rowsList.querySelectorAll('.link-row-item').length + 1;
      addLinkRow('Link ' + nextNum, '', true);
    });

    document.querySelectorAll('#tonePicker .color-swatch').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedTone = btn.getAttribute('data-tone');
        document.querySelectorAll('#tonePicker .color-swatch').forEach(function (b) {
          b.classList.toggle('is-selected', b === btn);
        });
      });
    });

    document.querySelectorAll('#iconPicker .icon-choice').forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedIcon = btn.getAttribute('data-icon');
        document.querySelectorAll('#iconPicker .icon-choice').forEach(function (b) {
          b.classList.toggle('is-selected', b === btn);
        });
      });
    });

    document.getElementById('cancelLinkBtn').addEventListener('click', closeModal);

    if (isEdit) {
      document.getElementById('deleteLinkBtn').addEventListener('click', async function () {
        const deleted = await deleteAppLink(existingApp);
        if (deleted) closeModal();
      });
    }

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      errorEl.hidden = true;

      const name = nameInput.value.trim();
      const category = catInput.value === 'kabupaten' ? 'kabupaten' : 'desa';
      const description = descInput.value.trim() || ('Akses cepat ' + name);

      if (!name) {
        errorEl.textContent = 'Nama tombol akses cepat wajib diisi.';
        errorEl.hidden = false;
        return;
      }

      const collectedLinks = [];
      const rowEls = rowsList.querySelectorAll('.link-row-item');
      for (let i = 0; i < rowEls.length; i++) {
        const lbl = rowEls[i].querySelector('.link-row-label').value.trim();
        const rawUrl = rowEls[i].querySelector('.link-row-url').value.trim();
        if (!rawUrl) continue;
        const normUrl = normalizeUserUrl(rawUrl);
        try {
          new URL(normUrl);
        } catch (err) {
          errorEl.textContent = 'URL pada baris ke-' + (i + 1) + ' tidak valid. Contoh: https://contoh.tegalsari.id/';
          errorEl.hidden = false;
          rowEls[i].querySelector('.link-row-url').focus();
          return;
        }
        collectedLinks.push({
          label: lbl || (collectedLinks.length === 0 ? 'Link Utama' : 'Link ' + (collectedLinks.length + 1)),
          url: normUrl
        });
      }

      if (collectedLinks.length === 0) {
        errorEl.textContent = 'Minimal 1 alamat link (URL) wajib diisi.';
        errorEl.hidden = false;
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Menyimpan...';

      const keywords = [name.toLowerCase()];
      collectedLinks.forEach(function (l) {
        const dom = formatDomain(l.url).toLowerCase();
        if (keywords.indexOf(dom) === -1) keywords.push(dom);
        if (l.label && keywords.indexOf(l.label.toLowerCase()) === -1) keywords.push(l.label.toLowerCase());
      });

      if (isEdit) {
        const ok = await mutateCloud(
          'updateApp',
          {
            id: existingApp.id,
            name: name,
            url: collectedLinks[0].url,
            links: collectedLinks,
            category: category,
            description: description,
            keywords: keywords,
            tone: selectedTone,
            icon: selectedIcon
          },
          'Tombol "' + name + '" diperbarui (' + collectedLinks.length + ' link)'
        );
        if (ok) closeModal();
        else {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Simpan Perubahan';
        }
      } else {
        const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'link';
        const ok = await mutateCloud(
          'addApp',
          {
            id: slug + '-' + Date.now().toString(36),
            name: name,
            url: collectedLinks[0].url,
            links: collectedLinks,
            category: category,
            description: description,
            keywords: keywords,
            tone: selectedTone,
            icon: selectedIcon
          },
          'Tombol "' + name + '" ditambahkan (' + collectedLinks.length + ' link)'
        );
        if (ok) closeModal();
        else {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Tambahkan';
        }
      }
    });

    openModal();
    setTimeout(function () { nameInput.focus(); }, 40);
  }

  async function deleteAppLink(app) {
    closeOpenCardMenu();
    if (!isLoggedIn()) {
      openLoginModal();
      return false;
    }
    const okConfirm = window.confirm('Hapus tombol akses cepat "' + app.name + '"?\n\nTombol akan dihapus permanen dari database Google Sheets.');
    if (!okConfirm) return false;

    const res = await mutateCloud(
      'deleteApp',
      { id: app.id, deleteAccounts: false },
      '"' + app.name + '" dihapus'
    );
    return !!res;
  }

  async function resetDefaultApps() {
    if (!isLoggedIn()) {
      openLoginModal();
      return;
    }
    const okConfirm = window.confirm('Kembalikan daftar tombol akses cepat ke 14 tombol bawaan Desa & Kabupaten di Google Sheets?\n\n(Catatan username & password akun tidak akan dihapus)');
    if (!okConfirm) return;

    await mutateCloud('resetDefaultApps', {}, 'Daftar tombol dikembalikan ke bawaan');
  }

  async function toggleFavorite(appId, appName) {
    if (!isLoggedIn()) {
      openLoginModal();
      return;
    }
    const nextFav = favorites.indexOf(appId) === -1;

    if (nextFav) favorites.push(appId);
    else favorites = favorites.filter(function (f) { return f !== appId; });
    render();

    await mutateCloud(
      'toggleFavorite',
      { id: appId, is_favorite: nextFav },
      nextFav ? (appName + ' ditambahkan ke Favorit') : (appName + ' dihapus dari Favorit')
    );
  }

  // =========================================
  // Catatan Akun Login & Manajemen Pengguna (WAJIB LOGIN)
  // =========================================
  function openAppAccountsModal(appId) {
    closeOpenCardMenu();
    if (!isLoggedIn()) {
      openLoginModal(function () {
        if (appId) renderAppAccountsView(appId);
        else renderAccountsHubView('accounts');
      });
      return;
    }

    if (appId) renderAppAccountsView(appId);
    else renderAccountsHubView('accounts');
    openModal();
  }

  function createCredentialCardElement(app, account, options) {
    const opts = options || {};
    const card = document.createElement('div');
    card.className = 'cred-card';

    const labelText = account.label && account.label.trim() ? account.label.trim() : 'Akun Utama';
    const maskedDots = '••••••••••';

    const canAdminLaunch = isAdmin();
    const appLinks = getAppLinks(app);
    const linkBadgeLabel = (appLinks.length > 1 && account.link_url && !opts.hideLinkBadge)
      ? getLinkLabelForUrl(app, account.link_url)
      : '';
    card.innerHTML =
      '<div class="cred-card-header">' +
        '<div class="cred-badges-row">' +
          '<span class="cred-label-badge">' + escapeHtml(labelText) + '</span>' +
          (linkBadgeLabel ? '<span class="cred-link-badge" title="' + escapeHtml(account.link_url) + '">' + escapeHtml(linkBadgeLabel) + '</span>' : '') +
        '</div>' +
        '<div class="cred-card-tools">' +
          (canAdminLaunch ? '<button type="button" class="cred-quick-launch-btn btn-quick-launch-acc" title="Buka link tujuan & salin otomatis username + tampilkan tombol salin password">' + svgIcon('zap') + ' Buka &amp; Salin</button>' : '') +
          '<button type="button" class="mini-icon-btn btn-edit-acc" title="Edit akun" aria-label="Edit akun">' + svgIcon('edit') + '</button>' +
          '<button type="button" class="mini-icon-btn is-danger btn-del-acc" title="Hapus akun" aria-label="Hapus akun">' + svgIcon('trash') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="cred-field">' +
        '<div class="cred-field-info">' +
          '<span class="cred-field-name">Username / Email</span>' +
          '<span class="cred-field-value">' + escapeHtml(account.username) + '</span>' +
        '</div>' +
        '<div class="cred-field-actions">' +
          '<button type="button" class="mini-icon-btn btn-copy-user" title="Salin username/email" aria-label="Salin username">' + svgIcon('copy') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="cred-field">' +
        '<div class="cred-field-info">' +
          '<span class="cred-field-name">Password</span>' +
          '<span class="cred-field-value is-masked pwd-display">' + maskedDots + '</span>' +
        '</div>' +
        '<div class="cred-field-actions">' +
          '<button type="button" class="mini-icon-btn btn-toggle-pwd" title="Lihat password" aria-label="Lihat password">' + svgIcon('eye') + '</button>' +
          '<button type="button" class="mini-icon-btn btn-copy-pwd" title="Salin password" aria-label="Salin password">' + svgIcon('copy') + '</button>' +
        '</div>' +
      '</div>' +
      (account.note && account.note.trim()
        ? '<div class="cred-note"><strong>Catatan:</strong> ' + escapeHtml(account.note.trim()) + '</div>'
        : '');

    let revealed = false;
    const pwdDisplay = card.querySelector('.pwd-display');
    const togglePwdBtn = card.querySelector('.btn-toggle-pwd');

    togglePwdBtn.addEventListener('click', function () {
      revealed = !revealed;
      pwdDisplay.textContent = revealed ? account.password : maskedDots;
      pwdDisplay.classList.toggle('is-masked', !revealed);
      togglePwdBtn.innerHTML = svgIcon(revealed ? 'eye-off' : 'eye');
      togglePwdBtn.title = revealed ? 'Sembunyikan password' : 'Lihat password';
    });

    card.querySelector('.btn-copy-user').addEventListener('click', function () {
      copyText(account.username, 'Username');
    });

    card.querySelector('.btn-copy-pwd').addEventListener('click', function () {
      copyText(account.password, 'Password');
    });

    const quickLaunchBtn = card.querySelector('.btn-quick-launch-acc');
    if (quickLaunchBtn) {
      quickLaunchBtn.addEventListener('click', function () {
        const links = getAppLinks(app);
        const url = account.link_url || (links.length > 0 ? links[0].url : app.url);
        closeModal();
        triggerAdminQuickLaunch(app, account, url, true);
      });
    }

    card.querySelector('.btn-edit-acc').addEventListener('click', function () {
      renderAppAccountFormView(app.id, account, opts.fromOverview);
    });

    card.querySelector('.btn-del-acc').addEventListener('click', async function () {
      const okConfirm = window.confirm('Hapus akun "' + labelText + '" untuk ' + app.name + '?');
      if (!okConfirm) return;

      const ok = await mutateCloud('deleteAccount', { id: account.id }, 'Akun dihapus');
      if (ok) {
        if (opts.fromOverview) renderAccountsHubView('accounts');
        else renderAppAccountsView(app.id);
      }
    });

    return card;
  }

  function renderAppAccountsView(appId) {
    if (!isLoggedIn()) {
      openLoginModal(function () { renderAppAccountsView(appId); });
      return;
    }

    const app = getAppById(appId);
    if (!app) {
      renderAccountsHubView('accounts');
      return;
    }

    const links = getAppLinks(app);
    const primaryUrl = links.length > 0 ? links[0].url : app.url;
    const accounts = getAccountsForApp(app.id);
    setModalHeader('Akun ' + app.name, formatDomain(primaryUrl), app.icon, app.tone);

    modalBody.innerHTML = '';

    const topBar = document.createElement('div');
    topBar.className = 'btn-row is-between';
    topBar.innerHTML =
      (links.length > 1
        ? '<button type="button" id="openAppLinksFromAcc" class="btn-secondary">Pilih Link (' + links.length + ') ' + svgIcon('external') + '</button>'
        : '<a class="btn-secondary" href="' + escapeHtml(primaryUrl) + '" target="_blank" rel="noopener noreferrer">Buka ' + escapeHtml(app.name) + ' ' + svgIcon('external') + '</a>') +
      '<button type="button" id="addAppAccountBtn" class="btn-primary">' +
        svgIcon('plus') + ' Tambah Akun' +
      '</button>';
    modalBody.appendChild(topBar);

    const openLinksBtn = topBar.querySelector('#openAppLinksFromAcc');
    if (openLinksBtn) {
      openLinksBtn.addEventListener('click', function () {
        openMultiLinkChooserModal(app);
      });
    }

    topBar.querySelector('#addAppAccountBtn').addEventListener('click', function () {
      renderAppAccountFormView(app.id, null, false);
    });

    if (links.length > 1) {
      // Tombol Multi-Link: kelompokkan username & password per masing-masing URL!
      const matchedIds = new Set();

      links.forEach(function (linkObj, idx) {
        const linkAccs = getAccountsForLink(app, linkObj.url);
        linkAccs.forEach(function (a) { matchedIds.add(a.id); });

        const group = document.createElement('div');
        group.className = 'link-acc-group';
        group.innerHTML =
          '<div class="link-acc-group-head">' +
            '<div class="link-acc-group-meta">' +
              '<span class="link-acc-group-title"><span class="chooser-item-num">' + (idx + 1) + '</span>' + escapeHtml(linkObj.label) + '</span>' +
              '<span class="link-acc-group-url">' + escapeHtml(linkObj.url) + '</span>' +
            '</div>' +
            '<button type="button" class="btn-secondary btn-sm btn-add-for-link">' + svgIcon('plus') + ' Akun</button>' +
          '</div>';

        group.querySelector('.btn-add-for-link').addEventListener('click', function () {
          renderAppAccountFormView(app.id, null, false, linkObj.url);
        });

        if (linkAccs.length === 0) {
          const emptyInline = document.createElement('div');
          emptyInline.className = 'link-acc-empty-inline';
          emptyInline.textContent = 'Belum ada username & password khusus untuk link ini.';
          group.appendChild(emptyInline);
        } else {
          const listEl = document.createElement('div');
          listEl.className = 'cred-list';
          linkAccs.forEach(function (acc) {
            listEl.appendChild(createCredentialCardElement(app, acc, { fromOverview: false, hideLinkBadge: true }));
          });
          group.appendChild(listEl);
        }

        modalBody.appendChild(group);
      });

      // Tampilkan akun umum / belum terikat link tertentu (jika ada dari data lama)
      const unlinkedAccs = accounts.filter(function (a) { return !matchedIds.has(a.id); });
      if (unlinkedAccs.length > 0) {
        const generalGroup = document.createElement('div');
        generalGroup.className = 'link-acc-group';
        generalGroup.innerHTML =
          '<div class="link-acc-group-head">' +
            '<div class="link-acc-group-meta">' +
              '<span class="link-acc-group-title">Akun Umum (Semua Link)</span>' +
              '<span class="link-acc-group-url">Edit akun untuk mengaitkannya ke salah satu URL di atas</span>' +
            '</div>' +
          '</div>';
        const gList = document.createElement('div');
        gList.className = 'cred-list';
        unlinkedAccs.forEach(function (acc) {
          gList.appendChild(createCredentialCardElement(app, acc, { fromOverview: false }));
        });
        generalGroup.appendChild(gList);
        modalBody.appendChild(generalGroup);
      }
    } else if (accounts.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'cred-empty';
      empty.innerHTML =
        '<p>Belum ada username/email &amp; password untuk <strong>' + escapeHtml(app.name) + '</strong>.</p>' +
        '<button type="button" class="btn-primary" id="emptyAddBtn">' + svgIcon('plus') + ' Simpan Akun</button>';
      empty.querySelector('#emptyAddBtn').addEventListener('click', function () {
        renderAppAccountFormView(app.id, null, false);
      });
      modalBody.appendChild(empty);
    } else {
      const listEl = document.createElement('div');
      listEl.className = 'cred-list';
      accounts.forEach(function (acc) {
        listEl.appendChild(createCredentialCardElement(app, acc, { fromOverview: false }));
      });
      modalBody.appendChild(listEl);
    }

    const divider = document.createElement('div');
    divider.className = 'vault-divider';
    modalBody.appendChild(divider);

    const footerRow = document.createElement('div');
    footerRow.className = 'btn-row is-between';
    footerRow.innerHTML =
      '<button type="button" id="viewAllAccountsBtn" class="btn-link">Lihat semua akun &amp; Pengaturan Login</button>' +
      '<button type="button" id="closeAppAccBtn" class="btn-secondary btn-sm">Tutup</button>';
    footerRow.querySelector('#viewAllAccountsBtn').addEventListener('click', function () {
      renderAccountsHubView('accounts');
    });
    footerRow.querySelector('#closeAppAccBtn').addEventListener('click', closeModal);
    modalBody.appendChild(footerRow);
  }

  function renderAppAccountFormView(appId, existingAccount, fromOverview, presetLinkUrl) {
    if (!isLoggedIn()) {
      openLoginModal(function () { renderAppAccountFormView(appId, existingAccount, fromOverview, presetLinkUrl); });
      return;
    }

    const app = getAppById(appId);
    if (!app) return;

    const isEdit = !!existingAccount;
    const appLinks = getAppLinks(app);
    const selectedLinkUrl = isEdit
      ? (existingAccount.link_url || '')
      : (presetLinkUrl || (appLinks.length > 1 ? appLinks[0].url : ''));

    setModalHeader(
      (isEdit ? 'Edit Akun — ' : 'Simpan Akun — ') + app.name,
      appLinks.length > 1 ? 'Pilih link tujuan untuk akun username & password ini' : formatDomain(app.url),
      app.icon,
      app.tone
    );

    const linkSelectorHtml = appLinks.length > 1
      ? '<div class="form-group">' +
          '<label for="accLinkUrl">Untuk Link / URL</label>' +
          '<select id="accLinkUrl" class="form-input">' +
            appLinks.map(function (l, i) {
              const isSel = normalizeLinkKey(selectedLinkUrl) === normalizeLinkKey(l.url);
              return '<option value="' + escapeHtml(l.url) + '"' + (isSel ? ' selected' : '') + '>' + (i + 1) + '. ' + escapeHtml(l.label) + ' (' + escapeHtml(formatDomain(l.url)) + ')</option>';
            }).join('') +
            '<option value=""' + (!selectedLinkUrl ? ' selected' : '') + '>Semua Link / Umum</option>' +
          '</select>' +
        '</div>'
      : '';

    modalBody.innerHTML =
      '<form id="accountForm" class="vault-form">' +
        linkSelectorHtml +
        '<div class="form-group">' +
          '<label for="accLabel">Label / Peran <span class="form-hint">(opsional, misal: Operator, Bendahara)</span></label>' +
          '<input id="accLabel" class="form-input" type="text" placeholder="Contoh: Operator Desa" value="' + escapeHtml(isEdit ? existingAccount.label : '') + '">' +
        '</div>' +
        '<div class="form-group">' +
          '<label for="accUsername">Username / Email / NIK</label>' +
          '<input id="accUsername" class="form-input" type="text" autocomplete="off" placeholder="Masukkan username atau email login" required value="' + escapeHtml(isEdit ? existingAccount.username : '') + '">' +
        '</div>' +
        '<div class="form-group">' +
          '<label for="accPassword">Password</label>' +
          '<div class="input-wrap">' +
            '<input id="accPassword" class="form-input" type="password" autocomplete="off" placeholder="Masukkan password login" required value="' + escapeHtml(isEdit ? existingAccount.password : '') + '">' +
            '<button type="button" class="input-eye-btn" id="toggleAccPassword" title="Tampilkan">' + svgIcon('eye') + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="form-group">' +
          '<label for="accNote">Catatan Tambahan <span class="form-hint">(opsional, misal: Kode Desa, NPWP, PIN)</span></label>' +
          '<textarea id="accNote" class="form-textarea" placeholder="Catatan lain jika diperlukan...">' + escapeHtml(isEdit ? existingAccount.note : '') + '</textarea>' +
        '</div>' +
        '<div class="btn-row is-between">' +
          '<button type="button" id="cancelAccBtn" class="btn-secondary">Batal</button>' +
          '<button type="submit" id="submitAccBtn" class="btn-primary">' + (isEdit ? 'Simpan Perubahan' : 'Simpan Akun') + '</button>' +
        '</div>' +
      '</form>';

    const form = document.getElementById('accountForm');
    const linkUrlSelect = document.getElementById('accLinkUrl');
    const labelInput = document.getElementById('accLabel');
    const userInput = document.getElementById('accUsername');
    const pwdInput = document.getElementById('accPassword');
    const noteInput = document.getElementById('accNote');
    const submitBtn = document.getElementById('submitAccBtn');

    bindPasswordToggle(pwdInput, document.getElementById('toggleAccPassword'));

    document.getElementById('cancelAccBtn').addEventListener('click', function () {
      if (fromOverview) renderAccountsHubView('accounts');
      else renderAppAccountsView(app.id);
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      const username = userInput.value.trim();
      const password = pwdInput.value;
      if (!username || !password) return;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Menyimpan...';

      const ok = await mutateCloud(
        'saveAccount',
        {
          id: isEdit ? existingAccount.id : ('acc_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7)),
          app_id: app.id,
          link_url: linkUrlSelect ? linkUrlSelect.value.trim() : '',
          label: labelInput.value.trim(),
          username: username,
          password: password,
          note: noteInput.value.trim()
        },
        isEdit ? 'Akun diperbarui' : ('Akun ' + app.name + ' tersimpan')
      );

      if (ok) {
        if (fromOverview) renderAccountsHubView('accounts');
        else renderAppAccountsView(app.id);
      } else {
        submitBtn.disabled = false;
        submitBtn.textContent = isEdit ? 'Simpan Perubahan' : 'Simpan Akun';
      }
    });

    setTimeout(function () { userInput.focus(); }, 40);
  }

  function renderAccountsHubView(activeTab) {
    if (!isLoggedIn()) {
      openLoginModal(function () { renderAccountsHubView(activeTab || 'accounts'); });
      return;
    }

    const tab = activeTab || 'accounts';
    const isAdmin = currentUser && currentUser.role === 'admin';
    const total = getTotalSavedAccounts();

    setModalHeader(
      'Catatan Akun & Sesi Login',
      total + ' catatan akun tersimpan aman di Google Sheets',
      'key',
      'teal'
    );

    modalBody.innerHTML = '';

    // Bar status user aktif + tombol Keluar
    const userBar = document.createElement('div');
    userBar.className = 'auth-user-bar';
    userBar.innerHTML =
      '<div class="auth-user-info">' +
        svgIcon('user') +
        '<span><strong>' + escapeHtml(currentUser.name) + '</strong> (<code>' + escapeHtml(currentUser.username) + '</code>)</span>' +
        '<span class="auth-role-badge">' + escapeHtml(currentUser.role) + '</span>' +
      '</div>' +
      '<button type="button" id="logoutSessionBtn" class="btn-danger-ghost btn-sm">' + svgIcon('log-out') + ' Keluar</button>';
    userBar.querySelector('#logoutSessionBtn').addEventListener('click', function () {
      clearAuthSession('Anda telah keluar — catatan akun dikunci kembali');
      closeModal();
    });
    modalBody.appendChild(userBar);

    // Tab Navigasi
    const tabsEl = document.createElement('div');
    tabsEl.className = 'modal-tabs';
    tabsEl.innerHTML =
      '<button type="button" class="modal-tab ' + (tab === 'accounts' ? 'is-active' : '') + '" data-tab="accounts">Catatan Akun</button>' +
      '<button type="button" class="modal-tab ' + (tab === 'password' ? 'is-active' : '') + '" data-tab="password">Ubah Sandi</button>' +
      (isAdmin ? '<button type="button" class="modal-tab ' + (tab === 'users' ? 'is-active' : '') + '" data-tab="users">Pengguna</button>' : '');
    tabsEl.querySelectorAll('.modal-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderAccountsHubView(btn.getAttribute('data-tab'));
      });
    });
    modalBody.appendChild(tabsEl);

    if (tab === 'password') {
      renderChangePasswordSection();
      return;
    }

    if (tab === 'users' && isAdmin) {
      renderManageUsersSection();
      return;
    }

    // Tab 1: Catatan Akun Aplikasi
    const toolbar = document.createElement('div');
    toolbar.className = 'vault-toolbar';
    toolbar.innerHTML =
      '<button type="button" id="exportJsonBtn" class="btn-secondary btn-sm">' + svgIcon('download') + ' Ekspor Cadangan (.json)</button>' +
      '<button type="button" id="importJsonBtn" class="btn-secondary btn-sm">' + svgIcon('upload') + ' Impor Cadangan (.json)</button>';
    modalBody.appendChild(toolbar);

    toolbar.querySelector('#exportJsonBtn').addEventListener('click', function () {
      downloadJsonFile(
        {
          version: 2,
          exportedAt: new Date().toISOString(),
          apps: APPS,
          favorites: favorites,
          accounts: accountsMap
        },
        'cadangan-aksescepat-tegalsari-' + new Date().toISOString().slice(0, 10) + '.json'
      );
      showToast('File cadangan JSON berhasil diunduh');
    });

    toolbar.querySelector('#importJsonBtn').addEventListener('click', function () {
      importBackupInput.click();
    });

    if (APPS.length > 0) {
      const quickAddWrap = document.createElement('div');
      quickAddWrap.className = 'btn-row';
      const selectOptions = APPS.map(function (a) {
        return '<option value="' + escapeHtml(a.id) + '">' + escapeHtml(a.name) + ' (' + (a.category === 'desa' ? 'Desa' : 'Kabupaten') + ')</option>';
      }).join('');
      quickAddWrap.innerHTML =
        '<select id="quickAddAppSelect" class="form-input" style="flex:1; min-width: 190px; height: 36px;" aria-label="Pilih aplikasi">' +
          selectOptions +
        '</select>' +
        '<button type="button" id="quickAddAppBtn" class="btn-primary" style="height: 36px;">' + svgIcon('plus') + ' Tambah Akun</button>';
      modalBody.appendChild(quickAddWrap);

      quickAddWrap.querySelector('#quickAddAppBtn').addEventListener('click', function () {
        const selectedAppId = quickAddWrap.querySelector('#quickAddAppSelect').value;
        renderAppAccountFormView(selectedAppId, null, true);
      });
    }

    const appsWithAccounts = APPS.filter(function (app) {
      return getAccountsForApp(app.id).length > 0;
    });

    if (appsWithAccounts.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'cred-empty';
      empty.innerHTML =
        '<p>Belum ada akun aplikasi yang disimpan. Pilih aplikasi di atas atau klik ikon <strong>Kunci</strong> di kartu aplikasi.</p>';
      modalBody.appendChild(empty);
    } else {
      const heading = document.createElement('h3');
      heading.className = 'vault-section-heading';
      heading.textContent = 'Daftar Akun Tersimpan';
      modalBody.appendChild(heading);

      appsWithAccounts.forEach(function (app) {
        const group = document.createElement('div');
        group.className = 'vault-overview-group';

        const header = document.createElement('div');
        header.className = 'vault-overview-app-header';
        header.innerHTML =
          '<span class="vault-overview-app-name">' + escapeHtml(app.name) + '</span>' +
          '<a class="btn-link" href="' + escapeHtml(app.url) + '" target="_blank" rel="noopener noreferrer">Buka &nearr;</a>';
        group.appendChild(header);

        const list = document.createElement('div');
        list.className = 'cred-list';
        getAccountsForApp(app.id).forEach(function (acc) {
          list.appendChild(createCredentialCardElement(app, acc, { fromOverview: true }));
        });
        group.appendChild(list);
        modalBody.appendChild(group);
      });
    }
  }

  function renderChangePasswordSection() {
    const wrap = document.createElement('form');
    wrap.className = 'vault-form';
    wrap.innerHTML =
      '<div class="form-group">' +
        '<label for="oldPwdInput">Password Lama</label>' +
        '<div class="input-wrap">' +
          '<input id="oldPwdInput" class="form-input" type="password" required placeholder="Masukkan password saat ini">' +
          '<button type="button" class="input-eye-btn" id="toggleOldPwd" title="Tampilkan">' + svgIcon('eye') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="form-group">' +
        '<label for="newPwdInput">Password Baru <span class="form-hint">(minimal 4 karakter)</span></label>' +
        '<div class="input-wrap">' +
          '<input id="newPwdInput" class="form-input" type="password" required minlength="4" placeholder="Ketik password baru">' +
          '<button type="button" class="input-eye-btn" id="toggleNewPwd" title="Tampilkan">' + svgIcon('eye') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="form-group">' +
        '<label for="confirmPwdInput">Ulangi Password Baru</label>' +
        '<input id="confirmPwdInput" class="form-input" type="password" required minlength="4" placeholder="Ketik ulang password baru">' +
      '</div>' +
      '<p id="pwdFormErr" class="form-error" hidden></p>' +
      '<div class="btn-row">' +
        '<button type="submit" id="saveNewPwdBtn" class="btn-primary">Simpan Password Baru</button>' +
      '</div>';

    modalBody.appendChild(wrap);
    bindPasswordToggle(wrap.querySelector('#oldPwdInput'), wrap.querySelector('#toggleOldPwd'));
    bindPasswordToggle(wrap.querySelector('#newPwdInput'), wrap.querySelector('#toggleNewPwd'));

    wrap.addEventListener('submit', async function (e) {
      e.preventDefault();
      const errEl = wrap.querySelector('#pwdFormErr');
      const btn = wrap.querySelector('#saveNewPwdBtn');
      errEl.hidden = true;

      const oldPassword = wrap.querySelector('#oldPwdInput').value;
      const newPassword = wrap.querySelector('#newPwdInput').value;
      const confirmPassword = wrap.querySelector('#confirmPwdInput').value;

      if (newPassword !== confirmPassword) {
        errEl.textContent = 'Konfirmasi password baru tidak cocok.';
        errEl.hidden = false;
        return;
      }

      btn.disabled = true;
      btn.textContent = 'Menyimpan...';
      const res = await mutateCloud('changePassword', { oldPassword: oldPassword, newPassword: newPassword }, 'Password berhasil diperbarui');
      if (res) {
        wrap.reset();
      }
      btn.disabled = false;
      btn.textContent = 'Simpan Password Baru';
    });
  }

  async function renderManageUsersSection() {
    const container = document.createElement('div');
    container.className = 'vault-form';
    container.innerHTML = '<div class="cred-empty"><p style="margin:0;">Memuat daftar pengguna...</p></div>';
    modalBody.appendChild(container);

    try {
      const res = await apiPost('getUsers', {});
      const users = (res.result && Array.isArray(res.result.users)) ? res.result.users : [];
      container.innerHTML = '';

      const addForm = document.createElement('form');
      addForm.className = 'vault-form';
      addForm.innerHTML =
        '<h3 class="vault-section-heading">Tambah Pengguna Login Baru</h3>' +
        '<div class="btn-row">' +
          '<input id="newUsrUsername" class="form-input" style="flex:1; min-width:130px;" type="text" placeholder="Username (tanpa spasi)" required>' +
          '<input id="newUsrName" class="form-input" style="flex:1; min-width:130px;" type="text" placeholder="Nama lengkap" required>' +
        '</div>' +
        '<div class="btn-row">' +
          '<input id="newUsrPwd" class="form-input" style="flex:1; min-width:140px;" type="password" placeholder="Password (min. 4 karakter)" required minlength="4">' +
          '<select id="newUsrRole" class="form-input" style="width:125px;">' +
            '<option value="staff">Staff</option>' +
            '<option value="admin">Admin</option>' +
          '</select>' +
          '<button type="submit" id="btnCreateUser" class="btn-primary">' + svgIcon('plus') + ' Tambah</button>' +
        '</div>';

      addForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        const btn = addForm.querySelector('#btnCreateUser');
        btn.disabled = true;
        const ok = await mutateCloud('saveUser', {
          username: addForm.querySelector('#newUsrUsername').value.trim(),
          name: addForm.querySelector('#newUsrName').value.trim(),
          password: addForm.querySelector('#newUsrPwd').value,
          role: addForm.querySelector('#newUsrRole').value,
          active: true
        }, 'Pengguna baru ditambahkan');
        if (ok) renderAccountsHubView('users');
        else btn.disabled = false;
      });
      container.appendChild(addForm);

      const divEl = document.createElement('div');
      divEl.className = 'vault-divider';
      container.appendChild(divEl);

      const listHeading = document.createElement('h3');
      listHeading.className = 'vault-section-heading';
      listHeading.textContent = 'Daftar Pengguna (' + users.length + ')';
      container.appendChild(listHeading);

      users.forEach(function (u) {
        const card = document.createElement('div');
        card.className = 'user-item-card';
        const isSelf = currentUser && u.id === currentUser.id;
        card.innerHTML =
          '<div class="user-item-meta">' +
            '<span class="user-item-name">' + escapeHtml(u.name) + ' <span class="auth-role-badge">' + escapeHtml(u.role) + '</span></span>' +
            '<span class="user-item-sub">Username: <code>' + escapeHtml(u.username) + '</code>' + (isSelf ? ' &bull; Sedang login' : '') + '</span>' +
          '</div>' +
          '<div class="cred-card-tools">' +
            (!isSelf ? '<button type="button" class="mini-icon-btn is-danger btn-del-usr" title="Hapus pengguna">' + svgIcon('trash') + '</button>' : '') +
          '</div>';

        const delBtn = card.querySelector('.btn-del-usr');
        if (delBtn) {
          delBtn.addEventListener('click', async function () {
            if (!window.confirm('Hapus akun login "' + u.username + '" (' + u.name + ')?')) return;
            const ok = await mutateCloud('deleteUser', { id: u.id }, 'Pengguna dihapus');
            if (ok) renderAccountsHubView('users');
          });
        }
        container.appendChild(card);
      });
    } catch (err) {
      container.innerHTML = '<p class="form-error">' + escapeHtml(err && err.message ? err.message : 'Gagal memuat daftar pengguna') + '</p>';
    }
  }

  // Handle Impor JSON (Wajib Login)
  importBackupInput.addEventListener('change', function (e) {
    const file = e.target.files && e.target.files[0];
    importBackupInput.value = '';
    if (!file) return;

    if (!isLoggedIn()) {
      openLoginModal();
      return;
    }

    const reader = new FileReader();
    reader.onload = async function () {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || typeof parsed !== 'object') {
          showToast('File cadangan tidak valid');
          return;
        }
        const okConfirm = window.confirm('Impor data dari "' + file.name + '" ke Google Sheets? Data tombol dan akun yang ada akan diganti dengan isi cadangan ini.');
        if (!okConfirm) return;

        await mutateCloud(
          'bulkImport',
          {
            replaceApps: Array.isArray(parsed.apps),
            replaceAccounts: !!(parsed.accounts && typeof parsed.accounts === 'object'),
            apps: Array.isArray(parsed.apps) ? parsed.apps : undefined,
            favorites: Array.isArray(parsed.favorites) ? parsed.favorites : [],
            accounts: (parsed.accounts && typeof parsed.accounts === 'object') ? parsed.accounts : undefined
          },
          'Cadangan berhasil diimpor ke Google Sheets'
        );
        renderAccountsHubView('accounts');
      } catch (err) {
        showToast('Gagal membaca file cadangan JSON');
      }
    };
    reader.readAsText(file);
  });

  // =========================================
  // Cards & Main Portal Rendering
  // =========================================
  function createAppCard(app, index) {
    const loggedIn = isLoggedIn();
    const links = getAppLinks(app);
    const primaryUrl = links.length > 0 ? links[0].url : app.url;
    const isMultiLink = links.length > 1;
    const isFav = favorites.indexOf(app.id) !== -1;
    const savedAccounts = getAccountsForApp(app.id);
    const hasAccounts = loggedIn && savedAccounts.length > 0;
    const domain = formatDomain(primaryUrl);
    const iconSvg = ICONS[app.icon] || ICONS['globe'];
    const embeddable = canEmbedUrl(primaryUrl);
    const runningNow = isAppRunning(app.id);

    const card = document.createElement('article');
    card.className = 'app-card' + (runningNow ? ' is-running' : '') + (embeddable ? ' is-embeddable' : ' is-external-app');
    card.setAttribute('data-app-id', app.id);
    card.style.setProperty('--card-i', String(index || 0));

    let rightSideHtml = '';
    if (!loggedIn) {
      rightSideHtml = '<span class="card-open-indicator" aria-hidden="true">' + svgIcon(isMultiLink ? 'link' : (embeddable && inAppMode ? 'zap' : 'external')) + '</span>';
    } else if (manageMode) {
      rightSideHtml =
        '<div class="card-actions">' +
          '<button type="button" class="card-action-btn btn-inline-edit" title="Edit tombol ' + escapeHtml(app.name) + '" aria-label="Edit ' + escapeHtml(app.name) + '">' +
            svgIcon('edit') +
          '</button>' +
          '<button type="button" class="card-action-btn btn-inline-delete" title="Hapus tombol ' + escapeHtml(app.name) + '" aria-label="Hapus ' + escapeHtml(app.name) + '">' +
            svgIcon('trash') +
          '</button>' +
        '</div>';
    } else {
      rightSideHtml =
        '<div class="card-actions">' +
          '<button type="button" class="card-action-btn btn-key ' + (hasAccounts ? 'has-accounts' : '') + '" title="' + (savedAccounts.length > 0 ? 'Lihat akun (' + savedAccounts.length + ' tersimpan)' : 'Simpan / lihat akun login') + '" aria-label="Catatan akun ' + escapeHtml(app.name) + '">' +
            svgIcon('key') +
          '</button>' +
          '<button type="button" class="card-action-btn btn-fav ' + (isFav ? 'is-favorited' : '') + '" title="' + (isFav ? 'Hapus dari favorit' : 'Sematkan ke favorit') + '" aria-label="' + (isFav ? 'Hapus ' : 'Sematkan ') + escapeHtml(app.name) + ' ke favorit" aria-pressed="' + isFav + '">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>' +
            '</svg>' +
          '</button>' +
          '<div class="card-menu-wrap">' +
            '<button type="button" class="card-action-btn btn-more" title="Opsi lainnya (Tab Baru, Salin, Edit, Hapus)" aria-label="Opsi ' + escapeHtml(app.name) + '" aria-haspopup="menu">' +
              svgIcon('more') +
            '</button>' +
            '<div class="card-menu" role="menu" hidden>' +
              (embeddable ? '<button type="button" class="card-menu-item menu-open-inapp" role="menuitem">' + svgIcon('zap') + ' Buka di 1 Genggaman</button>' : '') +
              '<button type="button" class="card-menu-item menu-open-newtab" role="menuitem">' + svgIcon('external') + ' Buka di Tab Baru</button>' +
              (isAdmin() && hasAccounts ? '<button type="button" class="card-menu-item menu-quick-launch" role="menuitem">' + svgIcon('key') + ' Buka &amp; Salin Akun</button>' : '') +
              (isMultiLink ? '<button type="button" class="card-menu-item menu-choose" role="menuitem">' + svgIcon('link') + ' Pilih Link (' + links.length + ')</button>' : '') +
              '<button type="button" class="card-menu-item menu-copy" role="menuitem">' + svgIcon('copy') + (isMultiLink ? ' Salin Link Utama' : ' Salin Tautan') + '</button>' +
              '<button type="button" class="card-menu-item menu-edit" role="menuitem">' + svgIcon('edit') + ' Edit Tombol</button>' +
              '<button type="button" class="card-menu-item is-danger menu-delete" role="menuitem">' + svgIcon('trash') + ' Hapus Tombol</button>' +
            '</div>' +
          '</div>' +
        '</div>';
    }

    card.innerHTML =
      '<a class="app-card-link" href="' + escapeHtml(primaryUrl) + '" target="_blank" rel="noopener noreferrer" title="' + escapeHtml(isMultiLink ? (app.name + ' (' + links.length + ' link — klik untuk memilih)') : app.description) + '">' +
        '<div class="app-icon tone-' + escapeHtml(app.tone) + '" aria-hidden="true">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
            iconSvg +
          '</svg>' +
          '<span class="app-running-dot" title="Sedang terbuka"></span>' +
        '</div>' +
        '<div class="card-info">' +
          '<h3 class="app-title">' + escapeHtml(app.name) + '</h3>' +
          '<div class="app-domain-row">' +
            '<span class="app-domain">' + escapeHtml(domain) + '</span>' +
            (isMultiLink ? '<span class="multi-link-badge">' + links.length + ' Link</span>' : '') +
            (embeddable && inAppMode ? '<span class="inapp-mode-tag">In-App</span>' : '') +
          '</div>' +
        '</div>' +
      '</a>' +
      rightSideHtml;

    const cardLinkEl = card.querySelector('.app-card-link');

    const handlePrimaryAppClick = function (e) {
      if (isMultiLink) {
        e.preventDefault();
        openMultiLinkChooserModal(app);
        return;
      }
      if (inAppMode && embeddable) {
        e.preventDefault();
        openInSuperApp(app, primaryUrl, links.length > 0 ? links[0].label : 'Link Utama', false);
        return;
      }
      if (isAdmin() && hasAccounts) {
        triggerAdminQuickLaunch(app, null, primaryUrl, false);
      }
    };

    if (!loggedIn) {
      cardLinkEl.addEventListener('click', handlePrimaryAppClick);
      return card;
    }

    if (manageMode) {
      cardLinkEl.addEventListener('click', function (e) {
        e.preventDefault();
        openLinkFormModal(app);
      });
      card.querySelector('.btn-inline-edit').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        openLinkFormModal(app);
      });
      card.querySelector('.btn-inline-delete').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        deleteAppLink(app);
      });
    } else {
      cardLinkEl.addEventListener('click', handlePrimaryAppClick);

      card.querySelector('.btn-key').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        openAppAccountsModal(app.id);
      });

      card.querySelector('.btn-fav').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeOpenCardMenu();
        toggleFavorite(app.id, app.name);
      });

      const moreBtn = card.querySelector('.btn-more');
      const menuEl = card.querySelector('.card-menu');

      moreBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        const willOpen = menuEl.hidden;
        closeOpenCardMenu();
        if (willOpen) {
          menuEl.hidden = false;
          card.classList.add('is-menu-open');
          openMenuCardEl = card;
        }
      });

      const openInAppItem = card.querySelector('.menu-open-inapp');
      if (openInAppItem) {
        openInAppItem.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          closeOpenCardMenu();
          openInSuperApp(app, primaryUrl, links.length > 0 ? links[0].label : 'Link Utama', true);
        });
      }

      const openNewTabItem = card.querySelector('.menu-open-newtab');
      if (openNewTabItem) {
        openNewTabItem.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          closeOpenCardMenu();
          window.open(primaryUrl, '_blank', 'noopener,noreferrer');
        });
      }

      const quickLaunchItem = card.querySelector('.menu-quick-launch');
      if (quickLaunchItem) {
        quickLaunchItem.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          closeOpenCardMenu();
          triggerAdminQuickLaunch(app, null, primaryUrl, true);
        });
      }

      const chooseItem = card.querySelector('.menu-choose');
      if (chooseItem) {
        chooseItem.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          openMultiLinkChooserModal(app);
        });
      }

      card.querySelector('.menu-copy').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeOpenCardMenu();
        copyText(primaryUrl, 'Tautan ' + app.name);
      });

      card.querySelector('.menu-edit').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        openLinkFormModal(app);
      });

      card.querySelector('.menu-delete').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        deleteAppLink(app);
      });
    }

    return card;
  }

  function matchesSearch(app, query) {
    if (!query) return true;
    const q = query.toLowerCase().trim();
    const linkTexts = getAppLinks(app).map(function (l) { return l.label + ' ' + l.url; }).join(' ');
    const haystack = [
      app.name,
      app.description,
      app.url,
      linkTexts,
      app.category,
      (app.keywords || []).join(' ')
    ].join(' ').toLowerCase();
    return haystack.indexOf(q) !== -1;
  }

  function renderGrid(container, items) {
    container.innerHTML = '';
    const fragment = document.createDocumentFragment();
    items.forEach(function (app, idx) {
      fragment.appendChild(createAppCard(app, idx));
    });
    container.appendChild(fragment);
  }

  function renderSkeletonGrid(container, count) {
    container.innerHTML = '';
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const sk = document.createElement('div');
      sk.className = 'skeleton-card';
      sk.innerHTML =
        '<div class="skeleton-box"></div>' +
        '<div class="skeleton-lines">' +
          '<div class="skeleton-line is-title"></div>' +
          '<div class="skeleton-line is-sub"></div>' +
        '</div>';
      fragment.appendChild(sk);
    }
    container.appendChild(fragment);
  }

  function updateCounts() {
    const desaCount = APPS.filter(function (a) { return a.category === 'desa'; }).length;
    const kabCount = APPS.filter(function (a) { return a.category === 'kabupaten'; }).length;
    const validFavs = APPS.filter(function (a) { return favorites.indexOf(a.id) !== -1; }).length;

    countAllEl.textContent = APPS.length;
    countDesaEl.textContent = desaCount;
    countKabupatenEl.textContent = kabCount;
    countFavoritesEl.textContent = validFavs;
    if (heroCountDesa) heroCountDesa.textContent = desaCount;
    if (heroCountKab) heroCountKab.textContent = kabCount;
    if (heroCountOpen) heroCountOpen.textContent = openWorkspaces.length;
  }

  function render() {
    updateCounts();

    if (isInitialLoading && APPS.length === 0) {
      favoritesSection.hidden = true;
      desaSection.hidden = false;
      kabupatenSection.hidden = true;
      emptyState.hidden = true;
      desaSectionCount.textContent = '...';
      renderSkeletonGrid(desaGrid, 6);
      return;
    }

    const filtered = APPS.filter(function (app) {
      return matchesSearch(app, searchQuery);
    });

    const favApps = filtered.filter(function (app) {
      return favorites.indexOf(app.id) !== -1;
    });
    const desaApps = filtered.filter(function (app) {
      return app.category === 'desa';
    });
    const kabApps = filtered.filter(function (app) {
      return app.category === 'kabupaten';
    });

    const showFavorites =
      (activeFilter === 'favorites' && favApps.length > 0) ||
      (activeFilter === 'all' && !searchQuery.trim() && favApps.length > 0);
    const showDesa = (activeFilter === 'all' || activeFilter === 'desa') && desaApps.length > 0;
    const showKab = (activeFilter === 'all' || activeFilter === 'kabupaten') && kabApps.length > 0;

    favoritesSection.hidden = !showFavorites;
    desaSection.hidden = !showDesa;
    kabupatenSection.hidden = !showKab;

    if (showFavorites) {
      renderGrid(favoritesGrid, favApps);
      favoritesSectionCount.textContent = favApps.length;
    }
    if (showDesa) {
      renderGrid(desaGrid, desaApps);
      desaSectionCount.textContent = desaApps.length;
    }
    if (showKab) {
      renderGrid(kabupatenGrid, kabApps);
      kabupatenSectionCount.textContent = kabApps.length;
    }

    const hasResults = showFavorites || showDesa || showKab;
    emptyState.hidden = hasResults;

    if (!hasResults) {
      if (APPS.length === 0) {
        emptyTitle.textContent = 'Belum ada tombol akses cepat';
        emptyMessage.textContent = 'Klik tombol Tambah untuk membuat tombol baru, atau klik Reset Link Bawaan di bawah.';
      } else if (activeFilter === 'favorites' && !searchQuery.trim()) {
        emptyTitle.textContent = 'Belum ada aplikasi favorit';
        emptyMessage.textContent = 'Klik ikon bintang pada kartu aplikasi untuk menyematkannya di sini.';
      } else if (!searchQuery.trim()) {
        emptyTitle.textContent = 'Belum ada aplikasi di kategori ini';
        emptyMessage.textContent = 'Klik tombol Tambah di atas untuk menambahkan tombol baru ke kategori ini.';
      } else {
        emptyTitle.textContent = 'Aplikasi tidak ditemukan';
        emptyMessage.textContent = 'Tidak ada aplikasi yang cocok dengan kata kunci "' + searchQuery.trim() + '".';
      }
    }

    clearSearchBtn.hidden = searchQuery.length === 0;
  }

  // =========================================
  // Clock & Theme
  // =========================================
  function updateClock() {
    const now = new Date();
    const hours = now.getHours();

    const timeStr = now.toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).replace(/\./g, ':');

    const dateStr = now.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    const liveTime = document.getElementById('liveTime');
    const liveDate = document.getElementById('liveDate');
    const greetingEl = document.getElementById('greetingText');
    const yearEl = document.getElementById('currentYear');

    if (liveTime) liveTime.textContent = timeStr + ' WIB';
    if (liveDate) liveDate.textContent = dateStr;
    if (yearEl) yearEl.textContent = now.getFullYear();

    if (greetingEl) {
      let greeting = 'Selamat Datang';
      if (hours >= 4 && hours < 11) greeting = 'Selamat Pagi';
      else if (hours >= 11 && hours < 15) greeting = 'Selamat Siang';
      else if (hours >= 15 && hours < 18) greeting = 'Selamat Sore';
      else greeting = 'Selamat Malam';
      greetingEl.textContent = greeting + ', Desa Tegalsari';
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (e) {}
  }

  // =========================================
  // Event Listeners
  // =========================================
  searchInput.addEventListener('input', function (e) {
    searchQuery = e.target.value;
    render();
  });

  clearSearchBtn.addEventListener('click', function () {
    searchQuery = '';
    searchInput.value = '';
    searchInput.focus();
    render();
  });

  function setActiveFilter(nextFilter) {
    activeFilter = nextFilter || 'all';
    filterTabs.forEach(function (t) {
      const isSelected = t.getAttribute('data-filter') === activeFilter;
      t.classList.toggle('is-active', isSelected);
      t.setAttribute('aria-selected', String(isSelected));
    });
    syncMobileNavActive();
    render();
  }

  filterTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      setActiveFilter(tab.getAttribute('data-filter') || 'all');
    });
  });

  resetFilterBtn.addEventListener('click', function () {
    searchQuery = '';
    searchInput.value = '';
    setActiveFilter('all');
  });

  if (mobileLayoutToggle) {
    mobileLayoutToggle.addEventListener('click', function () {
      const next = document.body.classList.contains('mobile-list-view') ? 'grid' : 'list';
      applyMobileLayout(next);
      try { localStorage.setItem(MOBILE_LAYOUT_KEY, next); } catch (e) {}
      showToast(next === 'grid' ? 'Tampilan Grid 2 Kolom' : 'Tampilan Daftar');
    });
  }

  if (mobileBottomNav) {
    mobileBottomNav.addEventListener('click', function (e) {
      const btn = e.target && e.target.closest ? e.target.closest('[data-mnav]') : null;
      if (!btn) return;
      const action = btn.getAttribute('data-mnav');
      if (action === 'all' || action === 'desa' || action === 'kabupaten') {
        if (manageMode) setManageMode(false);
        setActiveFilter(action);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (action === 'switcher') {
        if (openWorkspaces.length > 0 && activeWorkspaceKey) {
          activateWorkspace(activeWorkspaceKey);
        } else {
          openSwitcherDrawer();
        }
      } else if (action === 'accounts') {
        openAppAccountsModal(null);
      } else if (action === 'add') {
        openLinkFormModal(null);
      } else if (action === 'manage') {
        setManageMode(!manageMode);
      } else if (action === 'auth') {
        if (isLoggedIn()) {
          renderAccountsHubView('accounts');
          openModal();
        } else {
          openLoginModal();
        }
      }
    });
  }

  themeToggle.addEventListener('click', toggleTheme);
  syncStatusBtn.addEventListener('click', openDatabaseModal);
  footerDbBtn.addEventListener('click', openDatabaseModal);

  manageModeBtn.addEventListener('click', function () {
    setManageMode(!manageMode);
  });
  manageBannerAddBtn.addEventListener('click', function () {
    openLinkFormModal(null);
  });
  manageBannerDoneBtn.addEventListener('click', function () {
    setManageMode(false);
  });

  vaultBtn.addEventListener('click', function () {
    openAppAccountsModal(null);
  });

  authBtn.addEventListener('click', function () {
    if (isLoggedIn()) {
      renderAccountsHubView('accounts');
      openModal();
    } else {
      openLoginModal();
    }
  });

  addLinkBtn.addEventListener('click', function () {
    openLinkFormModal(null);
  });
  emptyAddLinkBtn.addEventListener('click', function () {
    openLinkFormModal(null);
  });

  resetAppsBtn.addEventListener('click', resetDefaultApps);
  closeModalBtn.addEventListener('click', closeModal);

  vaultModal.addEventListener('click', function (e) {
    if (e.target === vaultModal) closeModal();
  });

  document.addEventListener('click', function () {
    closeOpenCardMenu();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (saSwitcherDrawer && !saSwitcherDrawer.hidden) {
        saSwitcherDrawer.hidden = true;
        return;
      }
      if (isWorkspaceVisible) {
        minimizeWorkspaceToHome();
        return;
      }
      if (openMenuCardEl) {
        closeOpenCardMenu();
        return;
      }
      if (!vaultModal.hidden) {
        closeModal();
        return;
      }
      if (manageMode) {
        setManageMode(false);
        return;
      }
    }

    const targetTag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    const isTyping = targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select' || e.target.isContentEditable;

    if (e.key === '/' && !isTyping && vaultModal.hidden) {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === 'Escape' && document.activeElement === searchInput) {
      if (searchQuery) {
        searchQuery = '';
        searchInput.value = '';
        render();
      } else {
        searchInput.blur();
      }
    }
  });

  // Subtle cursor-follow spotlight on cards (desktop pointer devices)
  const mainContentEl = document.querySelector('.main-content');
  if (mainContentEl && window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
    mainContentEl.addEventListener('pointermove', function (e) {
      const card = e.target && e.target.closest ? e.target.closest('.app-card') : null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    }, { passive: true });
  }

  // =========================================
  // Live Hacker Code & Cyber Graphics Background (v2.5)
  // =========================================
  function initHackerBackground() {
    const canvas = document.getElementById('hackerBgCanvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const CHARS = '0101101001ABCDEF0123456789<>[]{}()/\\|=+*#$@%ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎ';
    const CODE_SNIPPETS = [
      'ssh root@tegalsari.id',
      '0x7F4A::SYNC_OK',
      'HMAC_SHA256(token)',
      'GET /api/v2/apps 200',
      'AES_256::DECRYPT',
      'SELECT * FROM apps;',
      'PORT:443 [TLS 1.3]',
      '>> ACCESS_NODE_09',
      '01101001 10110100',
      'KERNEL::ONLINE',
      'AUTH::VERIFIED_OK',
      'PACKET 0xFF -> 0x0A',
      'SYS.CLOUD.SHEETS()',
      '[OK] 10.23.0.1:8080',
      'HEX::9C4E1B88F0',
      'PING 8ms :: LIVE'
    ];

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let fontSize = 15;
    let drops = [];
    let snippets = [];
    let nodes = [];
    let glyphs = [];
    let rafId = null;
    let mouse = { x: -9999, y: -9999 };

    function rand(min, max) {
      return min + Math.random() * (max - min);
    }

    function randomChar() {
      return CHARS.charAt(Math.floor(Math.random() * CHARS.length));
    }

    function randomHex() {
      return '0x' + Math.floor(Math.random() * 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
    }

    function buildScene() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width <= 720;
      fontSize = isMobile ? 13 : 15;
      const colStep = isMobile ? 22 : 20;
      const cols = Math.ceil(width / colStep);

      drops = [];
      for (let i = 0; i < cols; i++) {
        drops.push({
          x: i * colStep + rand(-3, 3),
          y: rand(-height, height),
          speed: rand(1.6, 5.2),
          trailLen: Math.floor(rand(8, 22)),
          chars: Array.from({ length: 24 }, randomChar),
          cyan: Math.random() < 0.24,
          tick: Math.floor(rand(0, 12))
        });
      }

      const snippetCount = isMobile ? 8 : 16;
      snippets = [];
      for (let s = 0; s < snippetCount; s++) {
        const dirX = (Math.random() < 0.5 ? -1 : 1) * rand(0.7, 2.6);
        snippets.push({
          text: CODE_SNIPPETS[s % CODE_SNIPPETS.length],
          x: rand(0, width),
          y: rand(40, height - 40),
          vx: dirX,
          vy: rand(-0.65, 0.65),
          size: rand(10, 13),
          alpha: rand(0.18, 0.44),
          cyan: Math.random() < 0.35,
          glitchTimer: Math.floor(rand(20, 110))
        });
      }

      const nodeCount = isMobile ? 16 : 32;
      nodes = [];
      for (let n = 0; n < nodeCount; n++) {
        nodes.push({
          x: rand(0, width),
          y: rand(0, height),
          vx: rand(-1.35, 1.35),
          vy: rand(-1.35, 1.35),
          r: rand(1.6, 3.2),
          cyan: Math.random() < 0.35
        });
      }

      const glyphCount = isMobile ? 6 : 12;
      glyphs = [];
      const types = ['hex', 'radar', 'matrixBox', 'crosshair'];
      for (let g = 0; g < glyphCount; g++) {
        glyphs.push({
          type: types[g % types.length],
          x: rand(40, width - 40),
          y: rand(40, height - 40),
          vx: rand(-0.9, 0.9),
          vy: rand(-0.8, 0.8),
          size: rand(16, 34),
          angle: rand(0, Math.PI * 2),
          spin: rand(-0.025, 0.025),
          cyan: Math.random() < 0.4,
          codeTag: randomHex(),
          pulse: rand(0, Math.PI * 2)
        });
      }
    }

    function drawHexagon(x, y, r, rot) {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = rot + (Math.PI / 3) * i;
        const px = x + Math.cos(a) * r;
        const py = y + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }

    function drawGlyph(g, isDark) {
      const baseAlpha = isDark ? 0.30 : 0.20;
      const color = g.cyan
        ? (isDark ? 'rgba(34, 211, 238, ' + baseAlpha + ')' : 'rgba(2, 132, 199, ' + baseAlpha + ')')
        : (isDark ? 'rgba(0, 255, 136, ' + baseAlpha + ')' : 'rgba(13, 148, 136, ' + baseAlpha + ')');

      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 1.1;

      if (g.type === 'hex') {
        drawHexagon(g.x, g.y, g.size, g.angle);
        drawHexagon(g.x, g.y, g.size * 0.56, -g.angle * 1.4);
      } else if (g.type === 'radar') {
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.size, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.size * 0.62, g.angle, g.angle + Math.PI * 1.2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(g.x, g.y);
        ctx.lineTo(g.x + Math.cos(g.angle) * g.size, g.y + Math.sin(g.angle) * g.size);
        ctx.stroke();
      } else if (g.type === 'matrixBox') {
        const half = g.size * 0.7;
        ctx.strokeRect(g.x - half, g.y - half, half * 2, half * 2);
        const step = (half * 2) / 4;
        for (let r = 0; r < 3; r++) {
          for (let c = 0; c < 3; c++) {
            if (((r + c + Math.floor(g.pulse * 3)) % 2) === 0) {
              ctx.fillRect(g.x - half + step * (c + 0.55), g.y - half + step * (r + 0.55), step * 0.6, step * 0.6);
            }
          }
        }
      } else {
        const s = g.size * 0.75;
        ctx.beginPath();
        ctx.moveTo(g.x - s, g.y - s * 0.5);
        ctx.lineTo(g.x - s, g.y - s);
        ctx.lineTo(g.x - s * 0.5, g.y - s);
        ctx.moveTo(g.x + s * 0.5, g.y - s);
        ctx.lineTo(g.x + s, g.y - s);
        ctx.lineTo(g.x + s, g.y - s * 0.5);
        ctx.moveTo(g.x - s, g.y + s * 0.5);
        ctx.lineTo(g.x - s, g.y + s);
        ctx.lineTo(g.x - s * 0.5, g.y + s);
        ctx.moveTo(g.x + s * 0.5, g.y + s);
        ctx.lineTo(g.x + s, g.y + s);
        ctx.lineTo(g.x + s, g.y + s * 0.5);
        ctx.stroke();
      }

      ctx.font = '600 9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      ctx.fillText(g.codeTag, g.x - g.size * 0.65, g.y + g.size + 11);
      ctx.restore();
    }

    function drawFrame() {
      const isDark = (document.documentElement.getAttribute('data-theme') || 'light') === 'dark';
      if (!isDark) {
        ctx.clearRect(0, 0, width, height);
        return;
      }

      // Background base clear
      ctx.fillStyle = isDark ? '#040a08' : '#eff7f4';
      ctx.fillRect(0, 0, width, height);

      // Subtle cyber grid
      ctx.strokeStyle = isDark ? 'rgba(0, 255, 136, 0.045)' : 'rgba(13, 148, 136, 0.055)';
      ctx.lineWidth = 1;
      const gridStep = 56;
      ctx.beginPath();
      for (let gx = 0; gx < width; gx += gridStep) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let gy = 0; gy < height; gy += gridStep) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      // Layer 1: Circuit Nodes & Wild Connecting Data Lines
      const maxDist = width <= 720 ? 115 : 155;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        // Slight erratic jitter
        if (Math.random() < 0.015) {
          a.vx = Math.max(-1.8, Math.min(1.8, a.vx + rand(-0.45, 0.45)));
          a.vy = Math.max(-1.8, Math.min(1.8, a.vy + rand(-0.45, 0.45)));
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.24 : 0.16);
            ctx.strokeStyle = a.cyan
              ? (isDark ? 'rgba(34, 211, 238, ' + alpha + ')' : 'rgba(2, 132, 199, ' + alpha + ')')
              : (isDark ? 'rgba(0, 255, 136, ' + alpha + ')' : 'rgba(13, 148, 136, ' + alpha + ')');
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Mouse magnetic data tether on PC
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mDist < 170) {
          const mAlpha = (1 - mDist / 170) * (isDark ? 0.42 : 0.28);
          ctx.strokeStyle = isDark ? 'rgba(52, 211, 153, ' + mAlpha + ')' : 'rgba(13, 148, 136, ' + mAlpha + ')';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }

        ctx.fillStyle = a.cyan
          ? (isDark ? 'rgba(34, 211, 238, 0.55)' : 'rgba(2, 132, 199, 0.38)')
          : (isDark ? 'rgba(0, 255, 136, 0.55)' : 'rgba(13, 148, 136, 0.38)');
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Layer 2: Floating Wireframe Cyber Glyphs (Hexagons, Radar, Matrix LED)
      for (let gIdx = 0; gIdx < glyphs.length; gIdx++) {
        const g = glyphs[gIdx];
        g.x += g.vx;
        g.y += g.vy;
        g.angle += g.spin;
        g.pulse += 0.04;
        if (g.x < -50) g.x = width + 40;
        if (g.x > width + 50) g.x = -40;
        if (g.y < -50) g.y = height + 40;
        if (g.y > height + 50) g.y = -40;
        if (Math.random() < 0.008) g.codeTag = randomHex();
        drawGlyph(g, isDark);
      }

      // Layer 3: Matrix Code Rain Streams (wild speeds & glowing heads)
      ctx.font = '600 ' + fontSize + 'px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      for (let c = 0; c < drops.length; c++) {
        const d = drops[c];
        d.y += d.speed;
        d.tick++;
        if (d.tick % 4 === 0) {
          d.chars[Math.floor(Math.random() * d.chars.length)] = randomChar();
        }

        for (let k = 0; k < d.trailLen; k++) {
          const cy = d.y - k * (fontSize + 2);
          if (cy < -fontSize || cy > height + fontSize) continue;
          const ch = d.chars[k % d.chars.length];
          if (k === 0) {
            ctx.fillStyle = isDark
              ? (d.cyan ? 'rgba(186, 245, 255, 0.92)' : 'rgba(205, 255, 228, 0.92)')
              : (d.cyan ? 'rgba(2, 132, 199, 0.62)' : 'rgba(5, 150, 105, 0.62)');
          } else {
            const fade = Math.max(0.03, (1 - k / d.trailLen) * (isDark ? 0.56 : 0.28));
            ctx.fillStyle = d.cyan
              ? (isDark ? 'rgba(34, 211, 238, ' + fade + ')' : 'rgba(2, 132, 199, ' + fade + ')')
              : (isDark ? 'rgba(0, 255, 136, ' + fade + ')' : 'rgba(13, 148, 136, ' + fade + ')');
          }
          ctx.fillText(ch, d.x, cy);
        }

        if (d.y - d.trailLen * (fontSize + 2) > height) {
          d.y = rand(-180, -20);
          d.speed = rand(1.6, 5.4);
          d.trailLen = Math.floor(rand(8, 22));
        }
      }

      // Layer 4: Wild Drifting Code Snippets & Glitch Logs
      for (let sIdx = 0; sIdx < snippets.length; sIdx++) {
        const s = snippets[sIdx];
        s.x += s.vx;
        s.y += s.vy;
        s.glitchTimer--;

        if (s.glitchTimer <= 0) {
          s.glitchTimer = Math.floor(rand(25, 120));
          s.x += rand(-14, 14);
          s.y += rand(-8, 8);
          if (Math.random() < 0.35) {
            s.text = CODE_SNIPPETS[Math.floor(Math.random() * CODE_SNIPPETS.length)];
          }
        }

        if (s.x < -220) s.x = width + 20;
        if (s.x > width + 220) s.x = -200;
        if (s.y < 20) s.y = height - 20;
        if (s.y > height - 20) s.y = 20;

        const a = isDark ? s.alpha : s.alpha * 0.65;
        ctx.font = '600 ' + Math.round(s.size) + 'px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
        ctx.fillStyle = s.cyan
          ? (isDark ? 'rgba(34, 211, 238, ' + a + ')' : 'rgba(2, 132, 199, ' + a + ')')
          : (isDark ? 'rgba(0, 255, 136, ' + a + ')' : 'rgba(13, 148, 136, ' + a + ')');
        ctx.fillText(s.text, s.x, s.y);
      }
    }

    function loop() {
      drawFrame();
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (rafId) return;
      if (reduceMotion) {
        drawFrame();
        return;
      }
      rafId = requestAnimationFrame(loop);
    }

    function stop() {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    buildScene();
    start();

    let resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        buildScene();
        if (reduceMotion) drawFrame();
      }, 150);
    });

    if (window.matchMedia && window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('pointermove', function (e) {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }, { passive: true });
      window.addEventListener('pointerleave', function () {
        mouse.x = -9999;
        mouse.y = -9999;
      });
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else start();
    });
  }

  // =========================================
  // Super-App v3.0 Event Listeners & PWA Install
  // =========================================
  if (inAppModeToggle) {
    inAppModeToggle.addEventListener('click', function () {
      inAppMode = !inAppMode;
      try { localStorage.setItem(IN_APP_MODE_KEY, inAppMode ? '1' : '0'); } catch (e) {}
      syncInAppModeUI();
      render();
      showToast(inAppMode ? 'Mode 1 Genggaman aktif (aplikasi desa dibuka langsung di sini)' : 'Mode Tab Baru aktif');
    });
  }

  document.querySelectorAll('[data-hero-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setActiveFilter(btn.getAttribute('data-hero-filter') || 'all');
    });
  });

  if (heroOpenAppsBtn) {
    heroOpenAppsBtn.addEventListener('click', function () {
      if (openWorkspaces.length > 0 && activeWorkspaceKey) activateWorkspace(activeWorkspaceKey);
      else openSwitcherDrawer();
    });
  }

  if (topbarRunningBtn) {
    topbarRunningBtn.addEventListener('click', function () {
      if (activeWorkspaceKey) activateWorkspace(activeWorkspaceKey);
      else openSwitcherDrawer();
    });
  }

  if (closeAllRunningBtn) {
    closeAllRunningBtn.addEventListener('click', closeAllWorkspaces);
  }

  if (saBackHomeBtn) {
    saBackHomeBtn.addEventListener('click', minimizeWorkspaceToHome);
  }

  if (saSwitcherTrigger) {
    saSwitcherTrigger.addEventListener('click', function () {
      if (saSwitcherDrawer && !saSwitcherDrawer.hidden) saSwitcherDrawer.hidden = true;
      else openSwitcherDrawer();
    });
  }

  if (saSwitcherCloseBtn) {
    saSwitcherCloseBtn.addEventListener('click', function () {
      if (saSwitcherDrawer) saSwitcherDrawer.hidden = true;
      if (openWorkspaces.length === 0) minimizeWorkspaceToHome();
    });
  }

  if (saSwitcherDrawer) {
    saSwitcherDrawer.addEventListener('click', function (e) {
      if (e.target === saSwitcherDrawer) {
        saSwitcherDrawer.hidden = true;
        if (openWorkspaces.length === 0) minimizeWorkspaceToHome();
      }
    });
  }

  if (saWsReloadBtn) {
    saWsReloadBtn.addEventListener('click', function () {
      const ws = openWorkspaces.find(function (w) { return w.key === activeWorkspaceKey; });
      if (!ws || !ws.iframeEl) return;
      ws.loaded = false;
      if (saFrameProgress) saFrameProgress.hidden = false;
      ws.iframeEl.src = ws.url;
      showToast('Memuat ulang ' + ws.appName + '...');
    });
  }

  if (saWsAccountBtn) {
    saWsAccountBtn.addEventListener('click', function () {
      const ws = openWorkspaces.find(function (w) { return w.key === activeWorkspaceKey; });
      if (!ws) return;
      const appObj = getAppById(ws.appId);
      if (!appObj) return;
      const acc = findBestAccountForLink(appObj, ws.url);
      if (acc) showQuickCopyDock(appObj, acc.id, ws.url, false);
      else openAppAccountsModal(appObj.id);
    });
  }

  if (saWsCloseTabBtn) {
    saWsCloseTabBtn.addEventListener('click', function () {
      if (activeWorkspaceKey) closeWorkspaceTab(activeWorkspaceKey);
      else minimizeWorkspaceToHome();
    });
  }

  // PWA Install Prompt ("Pasang HP") & Service Worker Registration
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (pwaInstallBtn) pwaInstallBtn.hidden = false;
  });

  if (pwaInstallBtn) {
    pwaInstallBtn.addEventListener('click', async function () {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      try { await deferredInstallPrompt.userChoice; } catch (_) {}
      deferredInstallPrompt = null;
      pwaInstallBtn.hidden = true;
    });
  }

  if ('serviceWorker' in navigator && (window.location.protocol === 'https:' || window.location.hostname === 'localhost')) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }

  // =========================================
  // Init
  // =========================================
  initHackerBackground();
  syncInAppModeUI();
  syncRunningAppsUI();
  try {
    applyMobileLayout(localStorage.getItem(MOBILE_LAYOUT_KEY) || 'grid');
  } catch (e) {
    applyMobileLayout('grid');
  }
  loadLocalCache();
  if (APPS.length > 0) isInitialLoading = false;
  updateClock();
  setInterval(updateClock, 15000);
  updateAuthAndVaultUI();
  render();
  syncFromCloud(true);
})();
