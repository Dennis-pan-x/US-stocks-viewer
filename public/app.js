'use strict';
/* US Stocks Watch — front end. No frameworks, no build step. */

const I18N = {
  zh: {
    appTitle: '股市', watchlist: '我的自选', edit: '编辑', done: '完成',
    searchPlaceholder: '搜索代码、名称或简称', hot: '热门美股', results: '搜索结果',
    noResult: '没有找到匹配的美股', empty: '从左侧选择一只股票查看行情',
    back: '自选', status: { regular: '美股盘中', pre: '美股盘前', post: '美股盘后', closed: '美股休市' },
    asof: '美东', today: '今日', period: '区间', loading: '正在获取行情…',
    open: '开盘', high: '最高', low: '最低', prevClose: '昨收', volume: '成交量', amount: '成交额',
    marketCap: '总市值', pe: '市盈率 TTM', high52: '52周最高', low52: '52周最低',
    exchange: '交易所', amplitude: '振幅', source: '数据来源', noData: '该周期暂无数据', dataError: '行情数据暂不可用，请稍后刷新',
    add: '加入自选', added: '已在自选', remove: '移出自选', watchEmpty: '还没有自选股，用上方搜索框添加',
    footer: '行情数据来自公开接口，仅供查看，不构成投资建议。',
    listNote: '报价：腾讯财经 qt.gtimg.cn · 分时与历史：腾讯 / 新浪财经 · 数据可能延迟，非实时逐笔行情。',
    refresh: '刷新', colorTip: '涨跌配色：红涨绿跌 / 绿涨红跌',
    noQuote: '暂无报价', indexSuffix: '', day: '1日',
    viewQuotes: '行情', viewHeatmap: '热力图', heatmapTitle: '美股板块热力图',
    heatmapSub: '面积按总市值 · 颜色按涨跌幅 · 点击方块查看个股',
    heatmapHint: '点击任意方块可跳转到该股行情详情',
    heatmapLoading: '正在加载板块行情…', heatmapError: '板块行情暂不可用，请稍后刷新',
    hmCount: '只股票', hmSector: '板块', hmIndustry: '行业', hmPrice: '现价', hmCap: '总市值',
    hmFoot: '数据来源：腾讯财经 qt.gtimg.cn · 板块内按细分行业分组 · 数据可能延迟，仅供查看。',
    schemeCN: '红涨绿跌', schemeUS: '绿涨红跌',
    login: '登录', account: '账号', accountLabel: '云端同步',
    dragHint: '按住 ≡ 手柄拖动，可调整自选股顺序', dragHandle: '拖动排序',
    viewNews: '热点新闻', newsTitle: '热点新闻', newsSub: '来自你关注股票的资讯 · 按热度排序',
    newsRefresh: '刷新', newsLoading: '正在获取相关新闻…', newsEmpty: '暂无与你自选股相关的新闻',
    newsError: '新闻数据源暂不可用，请稍后刷新', newsHint: '点击新闻标题打开原文，点击股票标签查看行情',
    newsHot: '热度', newsRelated: '关联', newsCount: '条',
    newsHotBasis: '热度口径：命中自选股数量 + 发布时间 + 平台排序权重（非阅读量）',
    newsSource: '数据来源：东方财富个股资讯 · 时间为北京时间 · 仅供参考',
    accountNote: '以邮箱作为账号登录。未登录时配置只存在本机；登录后按账号独立保存，换设备也能接着用。',
    accountEmailLabel: '当前账号（邮箱）',
    authEmail: '邮箱地址', authCode: '验证码', sendCode: '获取验证码', resendCode: '重新发送',
    signIn: '登录 / 注册', signOut: '退出登录',
    authEmailInvalid: '请输入正确的邮箱地址', authCodeSent: '验证码已发送，请查收邮箱',
    authCodeNeeded: '请输入验证码', authResendNeeded: '邮箱已变更或验证码已过期，请重新获取',
    authSuccess: '登录成功，正在同步…', authCodeInvalid: '验证码不正确，请重新输入（可继续用同一验证码重试）',
    cloudGuest: '未登录 · 设置仅保存在本机', cloudSynced: '已同步到云端',
    cloudLoaded: '已载入云端设置', cloudMigrated: '已把本机设置同步到云端',
    cloudUnavailable: '云服务未加载 · 设置仅保存在本机',
    cloudNetwork: '网络连接失败，请稍后重试', cloudPermission: '没有权限修改这份数据',
    cloudQuota: '云服务配额不足', cloudOrigin: '请在已发布的正式域名下使用云同步',
    cloudFailed: '云同步失败，请稍后重试', cloudTableMissing: '云端数据表尚未创建',
  },
  en: {
    appTitle: 'Stocks', watchlist: 'Watchlist', edit: 'Edit', done: 'Done',
    searchPlaceholder: 'Search symbol, name or alias', hot: 'Popular US stocks', results: 'Results',
    noResult: 'No matching US stocks', empty: 'Select a stock to see its quote',
    back: 'Watchlist', status: { regular: 'Market open', pre: 'Pre-market', post: 'After hours', closed: 'Market closed' },
    asof: 'ET', today: 'Today', period: 'Period', loading: 'Loading market data…',
    open: 'Open', high: 'High', low: 'Low', prevClose: 'Prev close', volume: 'Volume', amount: 'Turnover',
    marketCap: 'Market cap', pe: 'P/E (TTM)', high52: '52W high', low52: '52W low',
    exchange: 'Exchange', amplitude: 'Amplitude', source: 'Source', noData: 'No data for this range', dataError: 'Market data unavailable, please refresh',
    add: 'Add to watchlist', added: 'In watchlist', remove: 'Remove', watchEmpty: 'No stocks yet — use the search box above',
    footer: 'Quotes from public data feeds, for information only. Not investment advice.',
    listNote: 'Quotes: Tencent Finance qt.gtimg.cn · Intraday & history: Tencent / Sina Finance · Data may be delayed.',
    refresh: 'Refresh', colorTip: 'Color scheme: CN (up=red) / US (up=green)',
    noQuote: 'No quote', indexSuffix: '', day: '1D',
    viewQuotes: 'Quotes', viewHeatmap: 'Heatmap', heatmapTitle: 'US Sector Heatmap',
    heatmapSub: 'Size = market cap · Color = daily change · Click a tile for details',
    heatmapHint: 'Click any tile to open that stock',
    heatmapLoading: 'Loading sector data…', heatmapError: 'Sector data unavailable, please refresh',
    hmCount: 'stocks', hmSector: 'Sector', hmIndustry: 'Industry', hmPrice: 'Price', hmCap: 'Market cap',
    hmFoot: 'Source: Tencent Finance qt.gtimg.cn · Grouped by industry within each sector · Data may be delayed.',
    schemeCN: 'Red up · Green down', schemeUS: 'Green up · Red down',
    login: 'Sign in', account: 'Account', accountLabel: 'Cloud sync',
    dragHint: 'Drag the ≡ handle to reorder your watchlist', dragHandle: 'Drag to reorder',
    viewNews: 'Hot News', newsTitle: 'Hot News', newsSub: 'News about your watchlist · sorted by heat',
    newsRefresh: 'Refresh', newsLoading: 'Loading related news…', newsEmpty: 'No news related to your watchlist',
    newsError: 'News feed unavailable, please refresh later', newsHint: 'Open the headline, or click a ticker to see its quote',
    newsHot: 'Heat', newsRelated: 'Related', newsCount: 'items',
    newsHotBasis: 'Heat = matched watchlist stocks + recency + platform rank (not view count)',
    newsSource: 'Source: Eastmoney stock news feed · times in China Standard Time · for reference only',
    accountNote: 'Your email is the account. Signed-out settings stay on this device; signed-in settings are stored per account.',
    accountEmailLabel: 'Signed in as',
    authEmail: 'Email address', authCode: 'Verification code', sendCode: 'Send code', resendCode: 'Resend',
    signIn: 'Sign in / Sign up', signOut: 'Sign out',
    authEmailInvalid: 'Enter a valid email address', authCodeSent: 'Code sent — check your inbox',
    authCodeNeeded: 'Enter the verification code', authResendNeeded: 'Email changed or code expired — request a new one',
    authSuccess: 'Signed in, syncing…', authCodeInvalid: 'Incorrect code — you can retry with the same code challenge',
    cloudGuest: 'Not signed in · settings saved on this device only', cloudSynced: 'Synced to cloud',
    cloudLoaded: 'Cloud settings loaded', cloudMigrated: 'Local settings uploaded to cloud',
    cloudUnavailable: 'Cloud unavailable · settings saved locally only',
    cloudNetwork: 'Network error, please retry later', cloudPermission: 'You cannot modify this data',
    cloudQuota: 'Cloud service quota exceeded', cloudOrigin: 'Use cloud sync on the published domain',
    cloudFailed: 'Cloud sync failed, please retry later', cloudTableMissing: 'Cloud table is not set up',
  },
};

const HOT = [
  ['usAAPL', 'AAPL', '苹果', 'Apple Inc.'], ['usNVDA', 'NVDA', '英伟达', 'NVIDIA Corp.'],
  ['usMSFT', 'MSFT', '微软', 'Microsoft Corp.'], ['usTSLA', 'TSLA', '特斯拉', 'Tesla Inc.'],
  ['usAMZN', 'AMZN', '亚马逊', 'Amazon.com Inc.'], ['usMETA', 'META', 'Meta', 'Meta Platforms'],
  ['usGOOGL', 'GOOGL', '谷歌A', 'Alphabet Inc.'], ['usBABA', 'BABA', '阿里巴巴', 'Alibaba Group'],
];
const INDEX_IDS = [
  { id: 'usDJI', zh: '道琼斯', en: 'Dow Jones' },
  { id: 'usIXIC', zh: '纳斯达克', en: 'Nasdaq Composite' },
  { id: 'usINX', zh: '标普500', en: 'S&P 500' },
];
const RANGES = ['1H', '1D', '1W', '1M', '3M', '1Y', '2Y', '3Y', '5Y', '10Y', 'ALL'];
const RANGE_LABELS = { zh: { '1H': '1小时', '1D': '1日' } };
const RANGE_HINTS = {
  zh: {
    '1H': '最近 60 分钟分时：看短线波动与进出场节奏，盘中参考',
    '1D': '当日完整分时：从开盘到收盘，看日内走势',
    '1W': '约 5 个交易日：看一周强弱',
    '1M': '约 22 个交易日：看月度趋势',
    '3M': '约 66 个交易日：看一个季度的走势',
    '1Y': '约 252 个交易日：看年度趋势',
    '2Y': '约 505 个交易日：跨年度比较，过滤单年偶发波动',
    '3Y': '约 757 个交易日：覆盖一轮完整的景气／估值周期',
    '5Y': '约 1261 个交易日：看中长期成长曲线',
    '10Y': '约 2521 个交易日：看长期复利、历史高低分位',
    ALL: '上市以来全部日K：看完整历史与极端行情',
  },
  en: {
    '1H': 'Last 60 minutes of intraday data: short-term moves, most useful during market hours',
    '1D': 'Full trading day intraday: open-to-close action',
    '1W': 'About 5 sessions: weekly strength',
    '1M': 'About 22 sessions: monthly trend',
    '3M': 'About 66 sessions: one quarter',
    '1Y': 'About 252 sessions: annual trend',
    '2Y': 'About 505 sessions: cross-year comparison, smooths one-off swings',
    '3Y': 'About 757 sessions: a full business / valuation cycle',
    '5Y': 'About 1261 sessions: medium-to-long term growth curve',
    '10Y': 'About 2521 sessions: long-term compounding and historical percentiles',
    ALL: 'Full daily history since listing: complete record and extreme moves',
  },
};
function isIntraday(r) { return r === '1H' || r === '1D'; }
function rangeLabel(r) { return (RANGE_LABELS[state.lang] && RANGE_LABELS[state.lang][r]) || r; }
function rangeHint(r) { return (RANGE_HINTS[state.lang] && RANGE_HINTS[state.lang][r]) || ''; }
const DEFAULT_WATCH = ['usAAPL', 'usNVDA', 'usMSFT', 'usTSLA', 'usAMZN', 'usMETA', 'usGOOGL', 'usBABA'];

const state = {
  lang: localStorage.getItem('usw.lang') || 'zh',
  colors: new URLSearchParams(location.search).get('colors') === 'us' ? 'us' : (localStorage.getItem('usw.colors') || 'cn'),
  watch: JSON.parse(localStorage.getItem('usw.watch') || 'null') || DEFAULT_WATCH.slice(),
  selected: localStorage.getItem('usw.selected') || 'usAAPL',
  range: '1D',
  view: (() => {
    const v = new URLSearchParams(location.search).get('view');
    if (v === 'quotes' || v === 'heatmap' || v === 'news') return v;
    const saved = localStorage.getItem('usw.view');
    return (saved === 'quotes' || saved === 'heatmap' || saved === 'news') ? saved : 'quotes';
  })(),
  heatmap: null, heatmapIndex: null, heatmapLoading: false,
  news: null, newsLoading: false,
  quotes: {}, minutes: {}, history: {},
  status: null, editing: false,
  searchItems: [], searchActive: -1, searchTimer: null,
  lastRefresh: 0, chartMeta: null,
};

/* Cloud client — initialized exactly once from publicConfig (see cloud-config.js). */
const CLOUD = (() => {
  const cfg = window.WB_CLOUD_PUBLIC_CONFIG;
  const sdk = window.WorkBuddyCloud;
  if (!cfg || !sdk || typeof sdk.createWorkBuddyCloud !== 'function') return null;
  try {
    return sdk.createWorkBuddyCloud({
      endpoint: cfg.endpoint,
      oauthRelayBaseUrl: cfg.oauthRelayBaseUrl,
      publishableKey: cfg.publishableKey,
    });
  } catch (e) {
    console.warn('[cloud] init failed:', e && e.code ? e.code : 'unknown');
    return null;
  }
})();

let cloudUser = null;
let prefsRowId = null;
let pendingOtp = null;
let cloudSaveTimer = null;
let applyingCloudPrefs = false;

// Every local preference write also schedules a cloud write when signed in.
// Function declarations below are hoisted, so this is safe at boot time.
function localSave(key, value) {
  localStorage.setItem(key, value);
  if (!applyingCloudPrefs) scheduleCloudSave();
}

const $ = id => document.getElementById(id);
const t = key => I18N[state.lang][key] || key;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function api(url) {
  const res = await fetch(url, { cache: 'no-store' });
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || 'request failed');
  return json.data;
}

/* ---------------- formatting ---------------- */
function price(v) {
  if (v == null || !Number.isFinite(Number(v))) return '—';
  return Number(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function signed(v, digits = 2) {
  if (v == null || !Number.isFinite(Number(v))) return '—';
  const n = Number(v);
  return (n > 0 ? '+' : '') + n.toFixed(digits);
}
function pct(v) { return signed(v, 2) + '%'; }
function compact(v, unit) {
  if (v == null || !Number.isFinite(Number(v))) return '—';
  const n = Number(v);
  if (state.lang === 'zh') {
    const suffix = unit === '$' ? '美元' : (unit || '');
    if (n >= 1e12) return (n / 1e12).toFixed(2) + '万亿' + suffix;
    if (n >= 1e8) return (n / 1e8).toFixed(2) + '亿' + suffix;
    if (n >= 1e4) return (n / 1e4).toFixed(2) + '万' + suffix;
    return n.toLocaleString('en-US', { maximumFractionDigits: 0 }) + suffix;
  }
  if (n >= 1e12) return '$' + (n / 1e12).toFixed(2) + 'T';
  if (n >= 1e9) return '$' + (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M';
  if (unit === '$') return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
  return n.toLocaleString('en-US', { maximumFractionDigits: 0 });
}
function volume(v) {
  if (v == null) return '—';
  const n = Number(v);
  if (state.lang === 'zh') {
    if (n >= 1e8) return (n / 1e8).toFixed(2) + '亿股';
    if (n >= 1e4) return (n / 1e4).toFixed(2) + '万股';
    return n.toLocaleString('en-US') + '股';
  }
  if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(2) + 'K';
  return String(n);
}
function capStr(vInHundredMillion) {
  if (vInHundredMillion == null) return '—';
  const usd = Number(vInHundredMillion) * 1e8;
  return compact(usd, '$');
}
function dirClass(v) { return v > 0 ? 'up' : v < 0 ? 'down' : 'flat'; }
function shortName(s) {
  let x = String(s || '').split(',')[0].trim();
  x = x.replace(/\s+(Inc|Inc\.|Corp|Corp\.|Corporation|Co|Co\.|Ltd|Ltd\.|plc|PLC|ADR|Holdings|Group|The)$/i, '').trim();
  return x || String(s || '').trim();
}
function nameOf(q) {
  if (!q) return '';
  if (state.lang === 'en') return shortName(q.nameEn) || q.ticker || q.nameZh;
  return q.nameZh || q.nameEn || q.ticker;
}
function labelTime(hm) { return /^\d{4}$/.test(hm) ? hm.slice(0, 2) + ':' + hm.slice(2) : hm; }

/* ---------------- SVG charts ---------------- */
/* Left-to-right reveal: one clip rectangle grows along X. Only one attribute is
   written per frame, so the cost is constant regardless of point count. */
const CHART_REVEAL_MS = 720;
let chartAnim = { active: false, key: '', start: 0, w: 0, ms: CHART_REVEAL_MS, raf: 0 };
let lastChartKey = null;

const easeOutCubic = p => 1 - Math.pow(1 - p, 3);
function reducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}
function setRevealWidth(width) {
  const rect = $('revealRect');
  if (rect) rect.setAttribute('width', Math.max(0, width).toFixed(1));
}
function revealFrame(now) {
  if (!chartAnim.active) { chartAnim.raf = 0; return; }
  const p = Math.min(1, (now - chartAnim.start) / chartAnim.ms);
  setRevealWidth(chartAnim.w * easeOutCubic(p));
  if (p < 1) chartAnim.raf = requestAnimationFrame(revealFrame);
  else { chartAnim.active = false; chartAnim.raf = 0; setRevealWidth(chartAnim.w); }
}
function startChartReveal(key, w) {
  if (chartAnim.raf) cancelAnimationFrame(chartAnim.raf);
  const ms = window.innerWidth < 780 ? 600 : CHART_REVEAL_MS;   // a little quicker on mobile
  chartAnim = { active: true, key, start: performance.now(), w, ms, raf: 0 };
  chartAnim.raf = requestAnimationFrame(revealFrame);
}
function stopChartReveal() {
  if (chartAnim.raf) cancelAnimationFrame(chartAnim.raf);
  chartAnim.active = false; chartAnim.raf = 0;
}
function currentRevealWidth() {
  if (!chartAnim.active) return chartAnim.w;
  const p = Math.min(1, (performance.now() - chartAnim.start) / chartAnim.ms);
  return chartAnim.w * easeOutCubic(p);
}
function resetChartReveal() { lastChartKey = null; }

function buildPoints(values, w, h, pad) {
  const vals = values.map(p => p.v);
  let min = Math.min(...vals), max = Math.max(...vals);
  if (!Number.isFinite(min) || !Number.isFinite(max)) return null;
  const span = max - min || Math.max(Math.abs(max) * 0.01, 0.01);
  const padY = span * 0.16;
  min -= padY; max += padY;
  const iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
  const x = i => pad.l + (values.length === 1 ? iw / 2 : i * iw / (values.length - 1));
  const y = v => pad.t + (max - v) / (max - min) * ih;
  return { x, y, min, max };
}

function sparkSVG(values, w, h, color) {
  if (!values || values.length < 2) return '';
  const pad = { l: 2, r: 2, t: 4, b: 4 };
  const g = buildPoints(values, w, h, pad);
  if (!g) return '';
  const d = values.map((p, i) => (i ? 'L' : 'M') + g.x(i).toFixed(1) + ' ' + g.y(p.v).toFixed(1)).join(' ');
  const last = values.length - 1;
  const area = d + ` L${g.x(last).toFixed(1)} ${h} L${g.x(0).toFixed(1)} ${h} Z`;
  const id = 'sg' + Math.random().toString(36).slice(2, 8);
  return `<svg class="num" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".18"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    <path d="${area}" fill="url(#${id})"/><path d="${d}" fill="none" stroke="${color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function drawChart(points, baseline) {
  const box = $('chartBox'), svg = $('chart'), tip = $('chartTip');
  if (!points || points.length < 2) {
    stopChartReveal();
    lastChartKey = null;
    svg.innerHTML = '';
    state.chartMeta = null;
    $('chartBox').dataset.empty = '1';
    if (!$('chartPlaceholder')) {
      const el = document.createElement('div');
      el.className = 'chart-placeholder'; el.id = 'chartPlaceholder'; el.textContent = t('noData');
      box.appendChild(el);
    }
    return;
  }
  const ph = $('chartPlaceholder'); if (ph) ph.remove();
  const w = box.clientWidth || 600, h = box.clientHeight || 250;
  // Replay when the chart identity changes (opening a stock / switching range).
  // Auto-refresh, resize, language and colour changes keep the current frame.
  const chartKey = state.selected + '|' + state.range;
  const isNewChart = chartKey !== lastChartKey;
  lastChartKey = chartKey;
  const canAnimate = isNewChart && !reducedMotion() && box.clientWidth > 0;
  let revealWidth = w;
  if (canAnimate) { startChartReveal(chartKey, w); revealWidth = 0; }
  else if (chartAnim.active) { chartAnim.w = w; revealWidth = currentRevealWidth(); }
  else { stopChartReveal(); chartAnim.w = w; }
  const pad = { l: 4, r: 4, t: 14, b: 14 };
  const vals = points.map(p => p.v);
  const ref = (baseline != null && Number.isFinite(baseline)) ? baseline : vals[0];
  let g = buildPoints(points, w, h, pad);
  // include reference line in the vertical range
  const withRef = [{ v: ref }].concat(points);
  const g2 = buildPoints(withRef, w, h, pad);
  const yRef = g2.y(ref);
  // rebuild y mapping on the extended min/max
  const min = g2.min, max = g2.max, ih = h - pad.t - pad.b;
  const x = i => pad.l + i * (w - pad.l - pad.r) / (points.length - 1);
  const y = v => pad.t + (max - v) / (max - min) * ih;
  const lastV = vals[vals.length - 1];
  const color = lastV >= ref ? getVar('--up') : getVar('--down');
  const line = points.map((p, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.v).toFixed(1)).join(' ');
  const area = line + ` L${x(points.length - 1).toFixed(1)} ${h - pad.b} L${x(0).toFixed(1)} ${h - pad.b} Z`;

  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.innerHTML = `
    <defs>
      <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${color}" stop-opacity=".20"/><stop offset="1" stop-color="${color}" stop-opacity=".01"/>
      </linearGradient>
      <clipPath id="chartReveal"><rect id="revealRect" x="0" y="0" width="${revealWidth.toFixed(1)}" height="${h}"/></clipPath>
    </defs>
    <g clip-path="url(#chartReveal)">
      <path d="${area}" fill="url(#chartFill)"/>
      <line x1="${pad.l}" y1="${yRef.toFixed(1)}" x2="${w - pad.r}" y2="${yRef.toFixed(1)}" stroke="var(--line-strong)" stroke-width="1" stroke-dasharray="4 5"/>
      <path d="${line}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
      <g id="hoverLayer" style="display:none">
        <line id="hoverLine" y1="${pad.t}" y2="${h - pad.b}" stroke="var(--text-3)" stroke-width="1" stroke-dasharray="3 4"/>
        <circle id="hoverDot" r="4.5" fill="#fff" stroke="${color}" stroke-width="2.5"/>
      </g>
    </g>
    <rect x="0" y="0" width="${w}" height="${h}" fill="transparent" id="hoverCatch"/>`;
  state.chartMeta = { points, ref, x, y, w, h, color };

  const layer = $('hoverLayer'), lineEl = $('hoverLine'), dot = $('hoverDot');
  $('hoverCatch').addEventListener('mousemove', e => {
    const rect = svg.getBoundingClientRect();
    const px = (e.clientX - rect.left) * (w / rect.width);
    const m = state.chartMeta;
    let i = Math.round((px - pad.l) / ((w - pad.l - pad.r) / (m.points.length - 1)));
    i = Math.max(0, Math.min(m.points.length - 1, i));
    const p = m.points[i], cx = m.x(i), cy = m.y(p.v);
    layer.style.display = '';
    lineEl.setAttribute('x1', cx); lineEl.setAttribute('x2', cx);
    dot.setAttribute('cx', cx); dot.setAttribute('cy', cy);
    const chg = (p.v - m.ref) / m.ref * 100;
    tip.hidden = false;
    tip.style.left = Math.max(52, Math.min(w - 52, cx)) + 'px';
    tip.style.top = Math.max(30, cy) + 'px';
    tip.innerHTML = `<div>${esc(isIntraday(state.range) ? labelTime(String(p.t)) : p.t)} · <b>${price(p.v)}</b></div>
      <div style="opacity:.75">${esc(signed(chg, 2))}% ${t('period')}</div>`;
  });
  $('hoverCatch').addEventListener('mouseleave', () => { layer.style.display = 'none'; tip.hidden = true; });
}
function getVar(name) { return getComputedStyle(document.body).getPropertyValue(name).trim() || '#888'; }

/* ---------------- rendering ---------------- */
function renderStaticTexts() {
  document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  document.title = state.lang === 'zh' ? '股市 · 美股看盘' : 'Stocks · US Market';
  $('appTitle').textContent = t('appTitle');
  $('watchlistTitle').textContent = t('watchlist');
  $('editBtn').textContent = state.editing ? t('done') : t('edit');
  $('searchInput').placeholder = t('searchPlaceholder');
  $('panelLabel').textContent = t('hot');
  $('emptyText').textContent = t('empty');
  $('backText').textContent = t('back');
  $('footerNote').textContent = t('footer');
  $('listFoot').textContent = t('listNote');
  $('langBtn').textContent = state.lang === 'zh' ? 'EN' : '中';
  $('colorBtn').title = t('colorTip');
  $('refreshBtn').title = t('refresh');
  $('starBtn').title = t('add');
  $('accountLabel').textContent = t('accountLabel');
  $('accountNote').textContent = t('accountNote');
  $('accountEmailLabel').textContent = t('accountEmailLabel');
  $('authEmail').placeholder = t('authEmail');
  $('authCode').placeholder = t('authCode');
  $('sendCodeBtn').textContent = pendingOtp ? t('resendCode') : t('sendCode');
  $('verifyCodeBtn').textContent = t('signIn');
  $('signOutBtn').textContent = t('signOut');
  $('accountBtn').title = t('accountLabel');
  setAccountUI();
  // Keep the cloud status line in the active language while signed out.
  const statusEl = $('cloudStatus');
  if (statusEl && $('accountUser').hidden && !statusEl.classList.contains('error')) {
    statusEl.textContent = CLOUD ? t('cloudGuest') : t('cloudUnavailable');
  }
  $('viewQuotesBtn').textContent = t('viewQuotes');
  $('viewHeatmapBtn').textContent = t('viewHeatmap');
  $('viewNewsBtn').textContent = t('viewNews');
  $('newsTitle').textContent = t('newsTitle');
  $('newsSub').textContent = t('newsSub');
  $('newsRefreshBtn').textContent = t('newsRefresh');
  $('heatmapTitle').textContent = t('heatmapTitle');
  $('heatmapSub').textContent = t('heatmapSub');
  $('viewNote').textContent = state.view === 'heatmap' ? t('heatmapHint') : (state.view === 'news' ? t('newsHint') : '');
  if (state.heatmap && state.view === 'heatmap') renderHeatmap();
  if (state.news && state.view === 'news') renderNews();
  $('footerSrc').textContent = (state.lang === 'zh' ? '数据来源' : 'Source') + ' · Tencent / Sina / Eastmoney';
  renderSession();
}
function renderSession() {
  if (!state.status) return;
  const s = state.status;
  $('sessionText').textContent = t('status')[s.phase] + ' · ' + s.easternTime + ' ' + t('asof');
  $('session').classList.toggle('live', s.phase === 'regular');
}
function quoteById(id) { return state.quotes[id]; }
function sparkValues(id) {
  const m = state.minutes[id];
  if (!m || !m.points || m.points.length < 2) return null;
  return m.points.map(p => ({ t: p.t, v: p.v }));
}

function renderIndexes() {
  const strip = $('indexStrip');
  strip.innerHTML = INDEX_IDS.map(ix => {
    const q = quoteById(ix.id);
    const vals = sparkValues(ix.id);
    const color = q ? getVar(q.changePct >= 0 ? '--up' : '--down') : '#aaa';
    const spark = vals ? sparkSVG(vals, 96, 26, color) : '';
    const cls = q ? dirClass(q.changePct) : 'flat';
    return `<div class="index-card">
      <div class="index-top"><span class="index-name">${esc(state.lang === 'zh' ? ix.zh : ix.en)}</span><span class="index-sub">${esc(ix.id.slice(2))}</span></div>
      <div class="index-value num ${q ? cls : ''}">${q ? price(q.price) : '—'}</div>
      <div class="index-bottom">
        <span class="num ${cls}" style="font-size:12.5px;font-weight:650">${q ? pct(q.changePct) : '—'}</span>
        <span class="index-spark">${spark}</span>
      </div>
    </div>`;
  }).join('');
}

function renderWatch() {
  const el = $('watchList');
  $('watchCount').textContent = state.watch.length ? String(state.watch.length) : '';
  if (!state.watch.length) { el.innerHTML = `<div class="list-empty">${esc(t('watchEmpty'))}</div>`; return; }
  const dragHint = state.editing ? `<div class="drag-hint">${esc(t('dragHint'))}</div>` : '';
  el.innerHTML = dragHint + state.watch.map(id => {
    const q = quoteById(id);
    const vals = sparkValues(id);
    const color = q ? getVar(q.changePct >= 0 ? '--up' : '--down') : '#aaa';
    const spark = vals ? sparkSVG(vals, 84, 34, color) : '<span class="row-loading">···</span>';
    const cls = q ? dirClass(q.changePct) : 'flat';
    const nm = q ? nameOf(q) : id.slice(2);
    const sub = q ? q.ticker + (state.lang === 'zh' ? '' : ' · ' + q.exchange) : t('noQuote');
    return `<div class="watch-row ${state.selected === id ? 'selected' : ''}" data-id="${esc(id)}">
      <button class="wr-remove" data-remove="${esc(id)}" title="${esc(t('remove'))}">−</button>
      <div class="wr-drag" data-drag="${esc(id)}" title="${esc(t('dragHandle'))}" aria-label="${esc(t('dragHandle'))}">
        <svg viewBox="0 0 16 16"><path d="M3 4h10M3 8h10M3 12h10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      </div>
      <div><div class="wr-name">${esc(nm)}</div><div class="wr-sub">${esc(sub)}</div></div>
      <div class="wr-spark">${spark}</div>
      <div class="wr-price">
        <div class="wr-value num">${q ? price(q.price) : '—'}</div>
        <div class="wr-change num ${cls}">${q ? pct(q.changePct) : '—'}</div>
      </div>
    </div>`;
  }).join('');
}

function renderRangeBar() {
  $('rangeBar').innerHTML = RANGES.map(r =>
    `<button class="range-btn ${state.range === r ? 'active' : ''}" data-range="${r}" title="${esc(rangeHint(r))}">${esc(rangeLabel(r))}</button>`
  ).join('');
}

function currentChartData() {
  const id = state.selected;
  const q = quoteById(id);
  const intradaySource = state.lang === 'zh' ? '腾讯财经 · 分时' : 'Tencent Finance · Intraday';
  if (state.range === '1H') {
    // Last 60 one-minute bars from the same intraday feed as 1D; baseline = price one hour ago.
    const m = state.minutes[id];
    const all = m && m.points ? m.points : [];
    const pts = all.slice(-61).map(p => ({ t: p.t, v: p.v }));
    return { points: pts.length > 1 ? pts : null, baseline: pts.length ? pts[0].v : null, source: intradaySource };
  }
  if (state.range === '1D') {
    const m = state.minutes[id];
    const pts = m && m.points ? m.points.map(p => ({ t: p.t, v: p.v })) : null;
    return { points: pts, baseline: (m && m.prevClose) || (q && q.prevClose) || null, source: intradaySource };
  }
  const key = id + ':' + state.range;
  const h = state.history[key];
  const pts = h && h.points ? h.points.map(p => ({ t: p.t, v: p.v })) : null;
  return { points: pts, baseline: pts && pts.length ? pts[0].v : null, source: state.lang === 'zh' ? '新浪财经 · 日K' : 'Sina Finance · Daily' };
}

function renderDetail() {
  const id = state.selected;
  const q = quoteById(id);
  if (!q) { $('detail').hidden = true; $('detailEmpty').hidden = false; return; }
  $('detailEmpty').hidden = true;
  $('detail').hidden = false;
  $('dName').textContent = nameOf(q);
  $('dExch').textContent = q.exchange || 'US';
  $('dTicker').textContent = q.ticker + (q.nameEn && !q.isIndex ? ' · ' + q.nameEn : '');
  $('dPrice').textContent = price(q.price);
  $('dCurrency').textContent = q.currency || 'USD';

  const chart = currentChartData();
  let chg = q.change, chgPct = q.changePct, tag = t('today');
  // Only 1D shows the day change; 1H and every daily range show the change over that range.
  if (state.range !== '1D' && chart.points && chart.points.length > 1) {
    chg = chart.points[chart.points.length - 1].v - chart.points[0].v;
    chgPct = chg / chart.points[0].v * 100;
    tag = state.lang === 'zh' ? state.range + ' ' + t('period') : state.range + ' return';
  }
  $('dChange').className = 'd-change num ' + dirClass(chg);
  $('dChange').innerHTML = `${esc(signed(chg))} (${esc(pct(chgPct))}) <span class="tag">${esc(tag)}</span>`;
  $('dAsOf').textContent = q.time ? t('asof') + ' ' + q.time + ' · ' + (q.isIndex ? 'Index' : q.exchange) : '';

  const inList = state.watch.includes(id);
  $('starBtn').textContent = inList ? '✓' : '+';
  $('starBtn').className = 'star-btn' + (inList ? ' in-list' : '');
  $('starBtn').title = inList ? t('added') : t('add');

  renderRangeBar();
  drawChart(chart.points, chart.baseline);

  const pts = chart.points;
  $('chartAxis').innerHTML = pts && pts.length > 1
    ? `<span>${esc(isIntraday(state.range) ? labelTime(String(pts[0].t)) : pts[0].t)}</span><span>${esc(isIntraday(state.range) ? labelTime(String(pts[pts.length - 1].t)) : pts[pts.length - 1].t)}</span>`
    : '';

  const rows = [
    [t('open'), price(q.open)], [t('prevClose'), price(q.prevClose)],
    [t('high'), price(q.high)], [t('low'), price(q.low)],
    [t('volume'), volume(q.volume)], [t('amount'), compact(q.amount, '$')],
    [t('marketCap'), capStr(q.marketCap)], [t('pe'), q.pe ? Number(q.pe).toFixed(2) : '—'],
    [t('high52'), price(q.high52)], [t('low52'), price(q.low52)],
    [t('exchange'), q.exchange || 'US'], [t('amplitude'), q.amplitude != null ? Number(q.amplitude).toFixed(2) + '%' : '—'],
  ];
  $('stats').innerHTML = rows.map(([k, v]) =>
    `<div class="stat-row"><span class="stat-label">${esc(k)}</span><span class="stat-value num">${esc(v)}</span></div>`
  ).join('');
  const srcLine = state.lang === 'zh'
    ? '数据来源：腾讯财经 qt.gtimg.cn（报价/分时）、新浪财经（历史日K）、东方财富（搜索）。'
    : 'Source: Tencent Finance qt.gtimg.cn (quotes / intraday), Sina Finance (daily history), Eastmoney (search).';
  const srcNote = state.lang === 'zh' ? '数据可能延迟，仅供查看。' : 'Data may be delayed. For information only.';
  $('dSource').innerHTML = `${esc(srcLine)}<br>
    ${esc(t('asof'))} ${esc(q.time || '—')} · ${esc(chart.source)} · ${esc(srcNote)}`;
}

function renderAll() { renderStaticTexts(); renderIndexes(); renderWatch(); renderDetail(); }

/* ---------------- cloud sync (Auth + Database) ---------------- */
function cloudMessage(text, isError) {
  const el = $('authMsg');
  if (!el) return;
  el.textContent = text || '';
  el.className = 'account-msg' + (isError ? ' error' : '');
}
function cloudStatus(text, kind) {
  const el = $('cloudStatus');
  if (!el) return;
  el.textContent = text || '';
  el.className = 'cloud-status' + (kind ? ' ' + kind : '');
}
function friendlyCloudError(e) {
  const code = String((e && (e.code || e.kind)) || '');
  const msg = String((e && e.message) || '');
  if (code === '42501' || msg === 'permission') return t('cloudPermission');
  if (code === '42P01') return t('cloudTableMissing');
  if (/quota|credit|limit/i.test(code + msg)) return t('cloudQuota');
  if (/origin|publishable|credential|401|unauthorized|forbidden/i.test(code + msg)) return t('cloudOrigin');
  if (code === 'network' || code === 'backend-unavailable' || /network|fetch|timeout/i.test(msg)) return t('cloudNetwork');
  return t('cloudFailed');
}
function authErrorMessage(e) {
  const msg = String((e && e.message) || '');
  if (msg.includes('@')) return t('cloudFailed');                 // never echo an email address
  if (/verification code|InvalidArgument|invalid.*code|expired/i.test(msg)) return t('authCodeInvalid');
  if (/network|fetch|timeout/i.test(msg)) return t('cloudNetwork');
  if (/quota|limit|429/i.test(msg)) return t('cloudQuota');
  if (/origin|publishable|credential|401/i.test(msg)) return t('cloudOrigin');
  return msg && msg.length < 120 ? msg : t('cloudFailed');
}
function setAccountUI() {
  const guest = $('accountGuest'), user = $('accountUser'), btn = $('accountBtn');
  if (!guest || !user || !btn) return;
  guest.hidden = !!cloudUser;
  user.hidden = !cloudUser;
  // The email address IS the account identity — always show it, never a nickname.
  const label = cloudUser ? (cloudUser.email || cloudUser.name || t('account')) : t('login');
  btn.textContent = cloudUser ? String(label).slice(0, 16) : label;
  if (cloudUser) {
    $('userLabel').textContent = label;
    $('userAvatar').textContent = (label[0] || 'U').toUpperCase();
  }
}
async function ensureSession() {
  if (!CLOUD) return null;
  const hadUser = !!cloudUser;
  const { data: session, error } = await CLOUD.auth.getSession();
  if (error) {
    if (hadUser) leaveAccount();               // expired session: drop back to guest settings
    cloudStatus(friendlyCloudError(error), 'error');
    cloudMessage(friendlyCloudError(error), true);
    return null;
  }
  if (!session) {
    if (hadUser) leaveAccount();
    return null;
  }
  cloudUser = session.user || null;
  return session;
}
function prefsPayload() {
  return {
    watchlist: state.watch, lang: state.lang, colors: state.colors,
    selected: state.selected, range_key: state.range, view_key: state.view,
    updated_at: new Date().toISOString(),
  };
}
/* Guest (signed-out) preferences are kept separately from every account's cloud
   copy. Without this, account A's cached settings would still be on this device
   when account B signs in for the first time and get uploaded as B's own. */
const GUEST_PREFS_KEY = 'usw.guestPrefs';
function currentPrefs() {
  return {
    watch: state.watch.slice(), lang: state.lang, colors: state.colors,
    selected: state.selected, range: state.range, view: state.view,
  };
}
function defaultGuestPrefs() {
  return { watch: DEFAULT_WATCH.slice(), lang: 'zh', colors: 'cn', selected: 'usAAPL', range: '1D', view: 'quotes' };
}
function saveGuestSnapshot() {
  try { localStorage.setItem(GUEST_PREFS_KEY, JSON.stringify(currentPrefs())); } catch (_) { /* quota */ }
}
function readGuestSnapshot() {
  try {
    const p = JSON.parse(localStorage.getItem(GUEST_PREFS_KEY) || 'null');
    return p && Array.isArray(p.watch) ? p : null;
  } catch (_) { return null; }
}
function applyLocalPrefs(p) {
  if (!p) return;
  applyingCloudPrefs = true;                    // never write these back to the cloud
  try {
    if (Array.isArray(p.watch)) state.watch = p.watch.filter(x => typeof x === 'string').slice(0, 60);
    if (p.lang === 'zh' || p.lang === 'en') state.lang = p.lang;
    if (p.colors === 'cn' || p.colors === 'us') state.colors = p.colors;
    if (typeof p.selected === 'string') state.selected = p.selected;
    if (typeof p.range === 'string' && RANGES.includes(p.range)) state.range = p.range;
    if (['quotes', 'heatmap', 'news'].includes(p.view)) state.view = p.view;
    localStorage.setItem('usw.watch', JSON.stringify(state.watch));
    localStorage.setItem('usw.lang', state.lang);
    localStorage.setItem('usw.colors', state.colors);
    localStorage.setItem('usw.selected', state.selected);
    localStorage.setItem('usw.view', state.view);
    document.body.className = state.colors === 'cn' ? 'cn-colors' : 'us-colors';
    $('workspace').hidden = state.view !== 'quotes';
    $('heatmapPane').hidden = state.view !== 'heatmap';
    $('newsPane').hidden = state.view !== 'news';
    document.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-view') === state.view));
    renderAll();
  } finally { applyingCloudPrefs = false; }
}
function applyPrefs(row) {
  if (!row) return;
  applyLocalPrefs({
    watch: row.watchlist, lang: row.lang, colors: row.colors,
    selected: row.selected, range: row.range_key, view: row.view_key,
  });
  if (row.id != null) prefsRowId = row.id;
}
function leaveAccount() {
  if (!cloudUser && prefsRowId == null) return;   // idempotent: signOut may also fire SIGNED_OUT
  cloudUser = null; prefsRowId = null; pendingOtp = null;
  clearTimeout(cloudSaveTimer);
  applyLocalPrefs(readGuestSnapshot() || defaultGuestPrefs());
  setAccountUI();
  cloudStatus(t('cloudGuest'));
  cloudMessage('');
}
async function savePrefsToCloud() {
  if (!CLOUD) return;
  const session = await ensureSession();               // mandatory auth gate for user-scoped rows
  if (!session) { setAccountUI(); return; }
  try {
    const payload = prefsPayload();
    if (prefsRowId != null) {
      const { data, error } = await CLOUD.database.from('user_prefs').update(payload).eq('id', prefsRowId).select();
      if (error) throw error;
      if (!Array.isArray(data) || data.length === 0) throw new Error('permission');
    } else {
      // Only configuration is stored — no profile, email, nickname or business data.
      const { data, error } = await CLOUD.database.from('user_prefs')
        .insert(payload).select();
      if (error) {
        if (error.code === '23505') { await loadPrefsFromCloud(); return; }
        throw error;
      }
      if (Array.isArray(data) && data[0] && data[0].id != null) prefsRowId = data[0].id;
    }
    cloudStatus(t('cloudSynced'), 'ok');
    cloudMessage(t('cloudSynced'));
  } catch (e) {
    cloudStatus(friendlyCloudError(e), 'error');
    cloudMessage(friendlyCloudError(e), true);
  }
}
function scheduleCloudSave() {
  if (!CLOUD || !cloudUser) return;                   // signed-out mode is labelled as local-only
  clearTimeout(cloudSaveTimer);
  cloudSaveTimer = setTimeout(savePrefsToCloud, 700);
}
async function loadPrefsFromCloud() {
  const session = await ensureSession();
  if (!session) { setAccountUI(); return; }
  setAccountUI();
  const { data, error } = await CLOUD.database.from('user_prefs').select('*').maybeSingle();
  if (error) { cloudStatus(friendlyCloudError(error), 'error'); cloudMessage(friendlyCloudError(error), true); return; }
  if (!data) {
    // First sign-in for THIS account: seed only from signed-out settings (or defaults).
    // Never use a leftover cache that might belong to a different account.
    applyLocalPrefs(readGuestSnapshot() || defaultGuestPrefs());
    prefsRowId = null;
    await savePrefsToCloud();
    cloudMessage(t('cloudMigrated'));
  } else {
    applyPrefs(data);
    cloudStatus(t('cloudSynced'), 'ok');
    cloudMessage(t('cloudLoaded'));
  }
}
async function sendEmailCode() {
  if (!CLOUD) { cloudMessage(t('cloudUnavailable'), true); return; }
  const email = $('authEmail').value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { cloudMessage(t('authEmailInvalid'), true); return; }
  const btn = $('sendCodeBtn'); btn.disabled = true;
  try {
    const sent = await CLOUD.auth.sendOtp({ email });
    if (sent.error) throw sent.error;
    pendingOtp = { email, verificationId: sent.data.verificationId, isExistingUser: sent.data.isExistingUser };
    $('authCode').disabled = false;
    $('verifyCodeBtn').disabled = false;
    $('sendCodeBtn').textContent = t('resendCode');
    cloudMessage(t('authCodeSent'));
    $('authCode').focus();
  } catch (e) {
    cloudMessage(authErrorMessage(e), true);
  } finally { btn.disabled = false; }
}
async function submitEmailOtp() {
  if (!CLOUD || !pendingOtp) { cloudMessage(t('authResendNeeded'), true); return; }
  const email = $('authEmail').value.trim();
  const token = $('authCode').value.trim();
  if (!token) { cloudMessage(t('authCodeNeeded'), true); return; }
  if (pendingOtp.email !== email) { cloudMessage(t('authResendNeeded'), true); return; }
  const btn = $('verifyCodeBtn'); btn.disabled = true;
  try {
    const done = await CLOUD.auth.verifyOtp({
      email: pendingOtp.email,
      verificationId: pendingOtp.verificationId,
      isExistingUser: pendingOtp.isExistingUser,
      token,
    });
    if (done.error) throw done.error;
    pendingOtp = null;
    cloudUser = done.data && done.data.user ? done.data.user : null;
    // Snapshot the signed-out settings BEFORE the account's cloud prefs overwrite them.
    saveGuestSnapshot();
    setAccountUI();
    cloudMessage(t('authSuccess'));
    await loadPrefsFromCloud();
  } catch (e) {
    cloudMessage(authErrorMessage(e), true);
  } finally { btn.disabled = false; }
}
async function signOut() {
  if (!CLOUD) return;
  const { error } = await CLOUD.auth.signOut();
  if (error) { cloudMessage(authErrorMessage(error), true); return; }
  leaveAccount();
}
async function restoreCloudSession() {
  if (!CLOUD) { cloudStatus(t('cloudUnavailable'), 'error'); setAccountUI(); return; }
  try {
    if (typeof CLOUD.auth.onAuthStateChange === 'function') {
      CLOUD.auth.onAuthStateChange((event) => {
        if (event === 'SIGNED_OUT') leaveAccount();
      });
    }
    const session = await ensureSession();
    setAccountUI();
    if (session) await loadPrefsFromCloud();
    else if (!$('cloudStatus').textContent) cloudStatus(t('cloudGuest'));
  } catch (e) {
    cloudStatus(friendlyCloudError(e), 'error');
    setAccountUI();
  }
}

/* ---------------- sector heatmap ---------------- */
// Bruls squarified treemap: items are [{ weight, ref }], returns ref spread with x/y/w/h.
function worstAspect(areas, short) {
  if (!areas.length || short <= 0) return Infinity;
  const sum = areas.reduce((a, b) => a + b, 0);
  const max = Math.max(...areas), min = Math.min(...areas);
  const s2 = short * short;
  return Math.max(s2 * max / (sum * sum), (sum * sum) / (s2 * min));
}
function squarify(items, rect) {
  const total = items.reduce((s, i) => s + Math.max(i.weight, 0), 0);
  if (total <= 0 || rect.w <= 0 || rect.h <= 0) return [];
  const scale = (rect.w * rect.h) / total;
  const nodes = items.filter(i => i.weight > 0)
    .map(i => ({ ref: i.ref, area: Math.max(i.weight * scale, 0.5) }))
    .sort((a, b) => b.area - a.area);
  const out = [];
  let x = rect.x, y = rect.y, w = rect.w, h = rect.h;
  let list = nodes, guard = 0;
  while (list.length && guard++ < 600) {
    const short = Math.min(w, h);
    if (short <= 0.5) break;
    const row = [list[0]];
    let i = 1;
    while (i < list.length) {
      const cur = row.map(n => n.area);
      if (worstAspect([...cur, list[i].area], short) <= worstAspect(cur, short)) { row.push(list[i]); i++; }
      else break;
    }
    const rowArea = row.reduce((s, n) => s + n.area, 0);
    if (w >= h) {
      const strip = Math.min(rowArea / h, w);
      let cy = y;
      row.forEach((n, k) => {
        const ch = k === row.length - 1 ? Math.max(h - (cy - y), 0) : n.area / strip;
        out.push({ ...n.ref, x, y: cy, w: strip, h: Math.max(ch, 0) });
        cy += ch;
      });
      x += strip; w -= strip;
    } else {
      const strip = Math.min(rowArea / w, h);
      let cx = x;
      row.forEach((n, k) => {
        const cw = k === row.length - 1 ? Math.max(w - (cx - x), 0) : n.area / strip;
        out.push({ ...n.ref, x: cx, y, w: Math.max(cw, 0), h: strip });
        cx += cw;
      });
      y += strip; h -= strip;
    }
    list = list.slice(row.length);
  }
  return out;
}

function mixHex(a, b, k) {
  const pa = [1, 3, 5].map(i => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map(i => parseInt(b.slice(i, i + 2), 16));
  return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * k).toString(16).padStart(2, '0')).join('');
}
function heatStrength(p) { return Math.pow(Math.min(Math.abs(Number(p) || 0) / 3, 1), 0.8); }
function heatColor(p) {
  const v = Number(p) || 0, k = 0.1 + 0.9 * heatStrength(p);
  const green = ['#eaf6ee', '#0f9d63'], red = ['#fdeeee', '#d33a3e'];
  const rising = state.colors === 'us' ? green : red;
  const falling = state.colors === 'us' ? red : green;
  const pair = v >= 0 ? rising : falling;
  return mixHex(pair[0], pair[1], k);
}
function heatTextColor(p) { return heatStrength(p) > 0.55 ? '#ffffff' : '#1d1d1f'; }

function renderHeatmapLegend() {
  const vals = [-3, -2.2, -1.5, -0.8, -0.2, 0.2, 0.8, 1.5, 2.2, 3];
  const scheme = state.colors === 'us' ? t('schemeUS') : t('schemeCN');
  $('heatmapLegend').innerHTML =
    '<span class="lg-label">-3%</span>' +
    vals.map(v => `<i style="background:${heatColor(v)}"></i>`).join('') +
    `<span class="lg-label">+3%</span><span class="lg-scheme">${esc(scheme)}</span>`;
}

function renderHeatmap() {
  const data = state.heatmap;
  const canvas = $('heatmapCanvas');
  if (!data || !data.sectors.length) return;
  const W = canvas.clientWidth, H = canvas.clientHeight;
  if (W < 100 || H < 100) return;
  renderHeatmapLegend();
  const sectorRects = squarify(
    data.sectors.map(s => ({ weight: Math.max(s.marketCap, 1), ref: s })),
    { x: 0, y: 0, w: W, h: H }
  );
  const parts = [];
  for (const sr of sectorRects) {
    // squarify() spreads the source object onto the result, so the sector IS sr.
    const s = sr;
    const titleH = sr.h >= 46 ? 22 : 16;
    parts.push(`<div class="hm-frame" style="left:${sr.x}px;top:${sr.y}px;width:${sr.w}px;height:${sr.h}px"></div>`);
    parts.push(`<div class="hm-title" style="left:${sr.x + 2}px;top:${sr.y + 1}px;width:${Math.max(sr.w - 4, 0)}px;height:${titleH - 2}px">
      <span class="name">${esc(state.lang === 'zh' ? s.zh : s.en)}</span>
      <span class="chg num ${dirClass(s.changePct)}">${esc(pct(s.changePct))}</span></div>`);
    const inner = { x: sr.x + 3, y: sr.y + titleH, w: Math.max(sr.w - 6, 1), h: Math.max(sr.h - titleH - 3, 1) };
    if (inner.w < 8 || inner.h < 8) continue;
    const groups = new Map();
    for (const st of s.stocks) {
      if (!groups.has(st.industry)) groups.set(st.industry, { key: st.industry, zh: st.industryZh, en: st.industryEn, stocks: [], cap: 0 });
      const g = groups.get(st.industry);
      g.stocks.push(st); g.cap += Math.max(st.marketCap, 1);
    }
    const groupRects = squarify([...groups.values()].map(g => ({ weight: g.cap, ref: g })), inner);
    for (const gr of groupRects) {
      const labelH = (gr.w > 62 && gr.h > 38) ? 12 : 0;
      if (labelH) parts.push(`<div class="hm-industry" style="left:${gr.x + 3}px;top:${gr.y + 1}px;width:${Math.max(gr.w - 6, 0)}px;height:${labelH}px">${esc(state.lang === 'zh' ? gr.zh : gr.en)}</div>`);
      const area = { x: gr.x + 2, y: gr.y + labelH, w: Math.max(gr.w - 4, 1), h: Math.max(gr.h - labelH - 2, 1) };
      if (area.w < 3 || area.h < 3) continue;
      const cells = squarify(gr.stocks.map(st => ({ weight: Math.max(st.marketCap, 1), ref: st })), area);
      for (const c of cells) {
        const fs = Math.max(8, Math.min(19, Math.min(c.w / 5.6, c.h / 2.7)));
        const showTicker = c.w > 26 && c.h > 13;
        const showPct = c.w > 56 && c.h > 32;
        parts.push(`<div class="hm-cell" data-id="${esc(c.id)}" style="left:${c.x}px;top:${c.y}px;width:${c.w}px;height:${c.h}px;background:${heatColor(c.changePct)};color:${heatTextColor(c.changePct)}">
          ${showTicker ? `<div class="hm-ticker num" style="font-size:${fs.toFixed(1)}px">${esc(c.ticker)}</div>` : ''}
          ${showPct ? `<div class="hm-pct num" style="font-size:${Math.max(9, fs * 0.62).toFixed(1)}px">${esc(pct(c.changePct))}</div>` : ''}
        </div>`);
      }
    }
  }
  canvas.innerHTML = parts.join('');
  $('heatmapFoot').textContent = t('hmFoot') + (data.asOf ? ' · ' + t('asof') + ' ' + data.asOf : '') + ' · ' + data.count + ' ' + t('hmCount');
}

async function loadHeatmap() {
  if (state.heatmapLoading) return;
  state.heatmapLoading = true;
  $('heatmapCanvas').innerHTML = `<div class="hm-loading">${esc(t('heatmapLoading'))}</div>`;
  try {
    const d = await api('/api/heatmap');
    state.heatmap = d;
    state.heatmapIndex = new Map();
    for (const s of d.sectors) for (const st of s.stocks) {
      state.heatmapIndex.set(st.id, { ...st, sectorZh: s.zh, sectorEn: s.en });
    }
    renderHeatmap();
  } catch (e) {
    // Keep the last good map on screen instead of blanking it on a transient failure.
    if (state.heatmap) renderHeatmap();
    else $('heatmapCanvas').innerHTML = `<div class="hm-empty">${esc(t('heatmapError'))}</div>`;
  } finally { state.heatmapLoading = false; }
}

function setView(v) {
  state.view = v;
  localSave('usw.view', v);
  $('workspace').hidden = v !== 'quotes';
  $('heatmapPane').hidden = v !== 'heatmap';
  $('newsPane').hidden = v !== 'news';
  $('heatmapTip').hidden = true;
  document.querySelectorAll('.view-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-view') === v));
  $('viewNote').textContent = v === 'heatmap' ? t('heatmapHint') : (v === 'news' ? t('newsHint') : '');
  if (v === 'heatmap') { if (state.heatmap) renderHeatmap(); else loadHeatmap(); }
  else if (v === 'news') { if (state.news) renderNews(); else loadNews(); }
  else renderDetail(); // chart needs re-measuring after the workspace becomes visible again
}

/* ---------------- hot news ---------------- */
async function loadNews(fresh) {
  if (state.newsLoading) return;
  state.newsLoading = true;
  $('newsList').innerHTML = `<div class="news-loading">${esc(t('newsLoading'))}</div>`;
  try {
    const d = await api('/api/news?ids=' + encodeURIComponent(state.watch.join(',')) + (fresh ? '&fresh=1' : ''));
    state.news = d;
    renderNews();
  } catch (e) {
    // Keep the last good feed on screen instead of blanking it.
    if (state.news) renderNews();
    else $('newsList').innerHTML = `<div class="news-empty">${esc(t('newsError'))}</div>`;
  } finally { state.newsLoading = false; }
}
function renderNews() {
  const d = state.news;
  if (!d) return;
  $('newsFoot').textContent = t('newsHotBasis') + ' · ' + t('newsSource') + ' · ' + d.count + ' ' + t('newsCount');
  const items = d.items || [];
  if (!items.length) { $('newsList').innerHTML = `<div class="news-empty">${esc(t('newsEmpty'))}</div>`; return; }
  $('newsList').innerHTML = items.map(n => {
    const bar = Math.max(6, Math.round(n.hot * 0.34));
    const tags = n.related.map(r =>
      `<button class="news-tag" data-stock="${esc(r.id)}" title="${esc(state.lang === 'zh' ? (r.nameZh || r.ticker) : (shortName(r.nameEn) || r.ticker))}">${esc(r.ticker)}</button>`
    ).join('');
    return `<div class="news-item">
      <div class="news-hot num">${n.hot}<span class="bar" style="width:${bar}px"></span></div>
      <div class="news-main">
        <a class="news-link" href="${esc(n.url)}" target="_blank" rel="noopener noreferrer">${esc(n.title)}</a>
        <div class="news-meta">${esc(t('newsRelated'))} ${n.related.length} · ${esc(n.time.slice(5, 16))}</div>
        <div class="news-related">${tags}</div>
      </div>
    </div>`;
  }).join('');
}
async function openNewsStock(id) {
  state.selected = id;
  localSave('usw.selected', id);
  resetChartReveal();
  if (window.innerWidth <= 780) document.body.classList.add('show-detail');
  setView('quotes');
  renderWatch();
  try { await loadQuotes(); } catch (_) { /* shown as no quote */ }
  try { await loadMinutesFor(id); } catch (_) { /* optional */ }
  renderDetail();
}

async function openStockFromHeatmap(id) {
  state.selected = id;
  localSave('usw.selected', id);
  resetChartReveal();
  $('heatmapTip').hidden = true;
  setView('quotes');
  renderWatch();
  try { await loadQuotes(); } catch (_) { /* shown as no quote */ }
  try { await loadMinutesFor(id); } catch (_) { /* optional */ }
  renderDetail();
}

/* ---------------- data loading ---------------- */
async function loadStatus() {
  try { state.status = await api('/api/status'); renderSession(); } catch (_) { /* keep previous */ }
}

async function pool(items, limit, worker) {
  let i = 0;
  const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (i < items.length) {
      const item = items[i++];
      try { await worker(item); } catch (_) { /* per-item failure is non-fatal */ }
    }
  });
  await Promise.all(runners);
}

async function loadQuotes() {
  const ids = state.watch.concat(INDEX_IDS.map(x => x.id), state.selected && !state.watch.includes(state.selected) ? [state.selected] : []);
  const unique = [...new Set(ids)];
  const rows = await api('/api/quotes?ids=' + encodeURIComponent(unique.join(',')));
  for (const q of rows) state.quotes[q.id] = q;
  state.lastRefresh = Date.now();
  renderIndexes(); renderWatch(); renderDetail();
  $('footerSrc').textContent = (state.lang === 'zh' ? '数据来源' : 'Source') + ' · Tencent / Sina / Eastmoney · ' + new Date().toLocaleTimeString();
}

async function loadMinutes() {
  const ids = [...new Set(state.watch.concat(INDEX_IDS.map(x => x.id)))];
  await pool(ids, 5, async id => {
    const m = await api('/api/minute?id=' + encodeURIComponent(id));
    state.minutes[id] = m;
  });
  renderIndexes(); renderWatch();
  if (isIntraday(state.range)) renderDetail();
}

async function loadHistory(range) {
  if (isIntraday(range)) return; // 1H / 1D come from the intraday feed, not daily K
  const id = state.selected, key = id + ':' + range;
  if (state.history[key]) return;
  const q = quoteById(id);
  const symbol = q ? q.ticker : id.slice(2);
  const h = await api('/api/history?symbol=' + encodeURIComponent(symbol) + '&range=' + range);
  state.history[key] = h;
}

async function selectStock(id) {
  state.selected = id;
  localSave('usw.selected', id);
  resetChartReveal();
  if (window.innerWidth <= 780) document.body.classList.add('show-detail');
  renderWatch(); renderDetail();
  const q = quoteById(id);
  if (!q) {
    try { await loadQuotes(); } catch (_) { /* shown as no quote */ }
  }
  try { await loadMinutesFor(id); } catch (_) { /* sparkline optional */ }
  try { await loadHistory(state.range); renderDetail(); } catch (e) { showChartError(e); }
}

async function loadMinutesFor(id) {
  if (state.minutes[id]) return;
  const m = await api('/api/minute?id=' + encodeURIComponent(id));
  state.minutes[id] = m;
  renderWatch();
  if (isIntraday(state.range)) renderDetail();
}
function showChartError() {
  const box = $('chartBox');
  if (!$('chartPlaceholder')) {
    const el = document.createElement('div');
    el.className = 'chart-placeholder'; el.id = 'chartPlaceholder'; el.textContent = t('dataError');
    box.appendChild(el);
  }
}

async function refreshAll(withSpinner) {
  const btn = $('refreshBtn');
  if (withSpinner) btn.classList.add('spinning');
  try {
    await loadStatus(); await loadQuotes(); await loadMinutes();
    if (!isIntraday(state.range)) { await loadHistory(state.range); renderDetail(); }
    if (state.view === 'heatmap') await loadHeatmap();
    if (state.view === 'news') await loadNews();
  }
  catch (e) { console.warn('refresh failed', e); }
  finally { btn.classList.remove('spinning'); }
}

/* ---------------- search ---------------- */
function renderSearch(items, label) {
  state.searchItems = items; state.searchActive = -1;
  $('panelLabel').textContent = label || t('results');
  const el = $('searchResults');
  if (!items.length) { el.innerHTML = `<div class="panel-empty">${esc(t('noResult'))}</div>`; return; }
  el.innerHTML = items.map((it, i) => {
    const added = state.watch.includes(it.id);
    const nm = state.lang === 'zh' ? (it.nameZh || it.nameEn || it.ticker) : (it.nameEn || it.ticker);
    const sub = state.lang === 'zh' ? (it.nameEn ? it.nameEn + ' · ' : '') + it.exchange : it.exchange;
    return `<div class="result-row" data-i="${i}" data-id="${esc(it.id)}">
      <div class="result-main"><div class="result-name">${esc(nm)}</div><div class="result-sub">${esc(sub)}</div></div>
      <span class="result-code num">${esc(it.ticker)}</span>
      <button class="result-add ${added ? 'added' : ''}" data-add="${esc(it.id)}">${added ? '✓' : '+'}</button>
    </div>`;
  }).join('');
  $('searchPanel').hidden = false;
}
function hotItems() {
  return HOT.map(([id, ticker, zh, en]) => ({ id, ticker, nameZh: zh, nameEn: en, exchange: 'US' }));
}
function closeSearch() { $('searchPanel').hidden = true; $('searchInput').blur(); }
function openSearch() {
  const q = $('searchInput').value.trim();
  renderSearch(q ? state.searchItems : hotItems(), q ? t('results') : t('hot'));
}
async function doSearch(q) {
  if (!q.trim()) { renderSearch(hotItems(), t('hot')); return; }
  try {
    const items = await api('/api/search?q=' + encodeURIComponent(q.trim()));
    if ($('searchInput').value.trim() !== q.trim()) return;
    renderSearch(items, t('results'));
  } catch (e) {
    renderSearch([], t('results'));
  }
}
function addFromSearch(id) {
  const item = state.searchItems.find(x => x.id === id) || { id };
  if (!state.watch.includes(id)) {
    state.watch.push(id);
    localSave('usw.watch', JSON.stringify(state.watch));
  }
  closeSearch(); $('searchInput').value = ''; $('searchClear').hidden = true;
  document.querySelector('.kbd').style.display = '';
  selectStock(id);
}

/* ---------------- events ---------------- */
function bind() {
  $('accountBtn').addEventListener('click', e => {
    e.stopPropagation();
    const panel = $('accountPanel');
    panel.hidden = !panel.hidden;
    if (!panel.hidden) setAccountUI();
  });
  $('sendCodeBtn').addEventListener('click', sendEmailCode);
  $('verifyCodeBtn').addEventListener('click', submitEmailOtp);
  $('signOutBtn').addEventListener('click', signOut);
  $('authEmail').addEventListener('input', () => {
    if (pendingOtp && pendingOtp.email !== $('authEmail').value.trim()) {
      pendingOtp = null;
      $('authCode').disabled = true;
      $('verifyCodeBtn').disabled = true;
      $('sendCodeBtn').textContent = t('sendCode');
    }
  });
  $('authCode').addEventListener('keydown', e => { if (e.key === 'Enter') submitEmailOtp(); });

  $('viewTabs').addEventListener('click', e => {
    const btn = e.target.closest('[data-view]');
    if (btn) setView(btn.getAttribute('data-view'));
  });
  $('newsRefreshBtn').addEventListener('click', () => loadNews(true));
  $('newsList').addEventListener('click', e => {
    const tag = e.target.closest('[data-stock]');
    if (tag) openNewsStock(tag.getAttribute('data-stock'));
  });
  const hmCanvas = $('heatmapCanvas');
  hmCanvas.addEventListener('mousemove', e => {
    const tip = $('heatmapTip');
    const cell = e.target.closest('.hm-cell');
    if (!cell || !state.heatmapIndex) { tip.hidden = true; return; }
    const st = state.heatmapIndex.get(cell.getAttribute('data-id'));
    if (!st) { tip.hidden = true; return; }
    const nm = state.lang === 'zh' ? (st.nameZh || st.ticker) : (shortName(st.nameEn) || st.ticker);
    tip.innerHTML = `<b>${esc(nm)} · ${esc(st.ticker)}</b>
      <div class="tip-row"><span>${esc(t('hmPrice'))}</span><span>${esc(price(st.price))}</span></div>
      <div class="tip-row"><span>${esc(t('today'))}</span><span class="${dirClass(st.changePct)}">${esc(pct(st.changePct))}</span></div>
      <div class="tip-row"><span>${esc(t('hmCap'))}</span><span>${esc(capStr(st.marketCap))}</span></div>
      <div class="tip-row"><span>${esc(t('hmSector'))}</span><span>${esc(state.lang === 'zh' ? st.sectorZh : st.sectorEn)}</span></div>
      <div class="tip-row"><span>${esc(t('hmIndustry'))}</span><span>${esc(state.lang === 'zh' ? st.industryZh : st.industryEn)}</span></div>`;
    tip.hidden = false;
    tip.style.left = Math.min(e.clientX + 16, window.innerWidth - 235) + 'px';
    tip.style.top = Math.min(e.clientY + 16, window.innerHeight - 150) + 'px';
  });
  hmCanvas.addEventListener('mouseleave', () => { $('heatmapTip').hidden = true; });
  hmCanvas.addEventListener('click', e => {
    const cell = e.target.closest('.hm-cell');
    if (cell) openStockFromHeatmap(cell.getAttribute('data-id'));
  });

  $('langBtn').addEventListener('click', () => {
    state.lang = state.lang === 'zh' ? 'en' : 'zh';
    localSave('usw.lang', state.lang);
    renderAll();
    if (!$('searchPanel').hidden) renderSearch(state.searchItems, t('results'));
  });
  $('colorBtn').addEventListener('click', () => {
    state.colors = state.colors === 'cn' ? 'us' : 'cn';
    localSave('usw.colors', state.colors);
    document.body.className = (state.colors === 'cn' ? 'cn-colors' : 'us-colors') + (state.editing ? ' editing' : '') + (document.body.classList.contains('show-detail') ? ' show-detail' : '');
    renderIndexes(); renderWatch(); renderDetail();
    if (state.view === 'heatmap') renderHeatmap();
  });
  $('refreshBtn').addEventListener('click', () => refreshAll(true));
  $('editBtn').addEventListener('click', () => {
    if (watchDrag) finishWatchDrag();
    state.editing = !state.editing;
    document.body.classList.toggle('editing', state.editing);
    $('editBtn').textContent = state.editing ? t('done') : t('edit');
    renderWatch();   // show/hide the drag hint and handles
  });
  $('backBtn').addEventListener('click', () => document.body.classList.remove('show-detail'));

  /* Drag-to-reorder in edit mode. The dragged row follows the pointer with a
     translate3d transform; the other rows slide out of the way with a CSS transition.
     The DOM order is NEVER changed during the drag — only on drop — so there is no
     layout thrash, no pointer-capture loss, no jumping and no flicker. */
  const watchListEl = $('watchList');
  let watchDrag = null;
  function layoutShift(d, to) {
    const { rows, rowH, from } = d;
    for (let j = 0; j < rows.length; j++) {
      if (j === from) continue;
      let shift = 0;
      if (from < to && j > from && j <= to) shift = -rowH;
      else if (from > to && j >= to && j < from) shift = rowH;
      rows[j].style.transform = shift ? `translate3d(0,${shift}px,0)` : '';
    }
  }
  function onWatchMove(e) {
    if (!watchDrag || e.pointerId !== watchDrag.pointerId) return;
    e.preventDefault();
    const d = watchDrag;
    // GPU-composited follow: no getBoundingClientRect / layout reads per frame.
    d.row.style.transform = `translate3d(0,${e.clientY - d.startY}px,0)`;
    let idx = d.rows.length;
    for (let i = 0; i < d.rects.length; i++) {
      if (e.clientY < d.rects[i].top + d.rects[i].height / 2) { idx = i; break; }
    }
    let to = idx > d.from ? idx - 1 : idx;
    to = Math.max(0, Math.min(d.rows.length - 1, to));
    if (to !== d.to) {
      d.to = to;
      layoutShift(d, to);
      d.rows.forEach((r, j) => r.classList.toggle('drop-before', j !== d.from && j === to));
    }
  }
  function finishWatchDrag() {
    document.removeEventListener('pointermove', onWatchMove);
    document.removeEventListener('pointerup', onWatchEnd);
    document.removeEventListener('pointercancel', onWatchEnd);
    if (!watchDrag) return;
    const d = watchDrag; watchDrag = null;
    const landingRect = d.row.getBoundingClientRect();   // visual position while still lifted
    document.body.classList.remove('dragging-watch');
    d.row.classList.remove('dragging');
    d.rows.forEach(r => { r.style.transform = ''; r.classList.remove('drop-before'); });
    if (d.to !== d.from) {
      const ids = [...state.watch];
      const [moved] = ids.splice(d.from, 1);
      ids.splice(d.to, 0, moved);
      state.watch = ids;
      localSave('usw.watch', JSON.stringify(state.watch));   // also syncs to cloud when signed in
    }
    renderWatch();
    // FLIP landing: start the row where the finger left it, then glide into place.
    if (d.to === d.from || reducedMotion()) return;
    const landed = [...watchListEl.querySelectorAll('.watch-row')][d.to];
    if (!landed) return;
    const dy = landingRect.top - landed.getBoundingClientRect().top;
    if (Math.abs(dy) < 2) { landed.classList.add('just-dropped'); return; }
    const ms = Math.min(320, 180 + Math.abs(dy) * 0.18);
    landed.style.transition = 'none';
    landed.style.transform = `translate3d(0,${dy}px,0)`;
    void landed.offsetHeight;                              // force reflow so the start state sticks
    landed.style.transition = `transform ${ms}ms cubic-bezier(.2,.8,.2,1)`;
    landed.style.transform = '';
    const cleanup = (ev) => {
      if (ev && ev.propertyName && ev.propertyName !== 'transform') return;
      landed.style.transition = ''; landed.style.transform = '';
      landed.removeEventListener('transitionend', cleanup);
    };
    landed.addEventListener('transitionend', cleanup);
    setTimeout(cleanup, ms + 100);
  }
  function onWatchEnd(e) {
    if (!watchDrag || e.pointerId !== watchDrag.pointerId) return;
    finishWatchDrag();
  }
  watchListEl.addEventListener('pointerdown', e => {
    const handle = e.target.closest('[data-drag]');
    if (!handle || !state.editing) return;
    const row = handle.closest('.watch-row');
    if (!row) return;
    e.preventDefault();
    e.stopPropagation();
    const rows = [...watchListEl.querySelectorAll('.watch-row')];
    const rects = rows.map(r => r.getBoundingClientRect());   // cache once, before any motion
    const from = rows.indexOf(row);
    const rowH = rows.length > 1 ? (rects[1].top - rects[0].top) : (rects[0].height || 60);
    watchDrag = { row, rows, rects, from, to: from, rowH, startY: e.clientY, pointerId: e.pointerId };
    document.body.classList.add('dragging-watch');
    row.classList.add('dragging');
    document.addEventListener('pointermove', onWatchMove);
    document.addEventListener('pointerup', onWatchEnd);
    document.addEventListener('pointercancel', onWatchEnd);
  });

  $('watchList').addEventListener('click', e => {
    if (e.target.closest('[data-drag]')) return;   // a drag handle is not a row tap
    const rm = e.target.closest('[data-remove]');
    if (rm) {
      const id = rm.getAttribute('data-remove');
      state.watch = state.watch.filter(x => x !== id);
      localSave('usw.watch', JSON.stringify(state.watch));
      renderWatch();
      return;
    }
    const row = e.target.closest('.watch-row');
    if (row) selectStock(row.getAttribute('data-id'));
  });

  $('starBtn').addEventListener('click', () => {
    const id = state.selected;
    if (state.watch.includes(id)) {
      state.watch = state.watch.filter(x => x !== id);
    } else {
      state.watch.push(id);
    }
    localSave('usw.watch', JSON.stringify(state.watch));
    renderWatch(); renderDetail();
  });

  $('rangeBar').addEventListener('click', async e => {
    const btn = e.target.closest('[data-range]');
    if (!btn) return;
    state.range = btn.getAttribute('data-range');
    renderRangeBar(); renderDetail();
    try { await loadHistory(state.range); renderDetail(); } catch (err) { showChartError(); }
  });

  const input = $('searchInput');
  input.addEventListener('focus', openSearch);
  input.addEventListener('input', () => {
    const q = input.value;
    $('searchClear').hidden = !q;
    document.querySelector('.kbd').style.display = q ? 'none' : '';
    clearTimeout(state.searchTimer);
    state.searchTimer = setTimeout(() => doSearch(q), 200);
  });
  input.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeSearch(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!state.searchItems.length) return;
      state.searchActive = Math.max(0, Math.min(state.searchItems.length - 1,
        state.searchActive + (e.key === 'ArrowDown' ? 1 : -1)));
      [...$('searchResults').children].forEach((c, i) => c.classList.toggle('active', i === state.searchActive));
      return;
    }
    if (e.key === 'Enter') {
      const idx = state.searchActive >= 0 ? state.searchActive : 0;
      const item = state.searchItems[idx];
      if (item) addFromSearch(item.id);
    }
  });
  $('searchClear').addEventListener('click', () => { input.value = ''; $('searchClear').hidden = true; renderSearch(hotItems(), t('hot')); input.focus(); });
  $('searchResults').addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    const row = e.target.closest('.result-row');
    if (add || row) addFromSearch((add || row).getAttribute(add ? 'data-add' : 'data-id'));
  });
  document.addEventListener('click', e => {
    if (!$('searchWrap').contains(e.target)) closeSearch();
    if (!$('accountPanel').contains(e.target) && e.target !== $('accountBtn')) $('accountPanel').hidden = true;
  });
  document.addEventListener('keydown', e => {
    if (e.key === '/' && document.activeElement !== input) { e.preventDefault(); input.focus(); }
  });
  let hmResizeTimer;
  window.addEventListener('resize', () => {
    if (!document.getElementById('detail').hidden) drawChart(currentChartData().points, currentChartData().baseline);
    clearTimeout(hmResizeTimer);
    hmResizeTimer = setTimeout(() => { if (state.view === 'heatmap' && state.heatmap) renderHeatmap(); }, 160);
  });
}

/* ---------------- boot ---------------- */
(async function boot() {
  document.body.className = state.colors === 'cn' ? 'cn-colors' : 'us-colors';
  bind();
  renderStaticTexts();
  restoreCloudSession();
  try { await loadStatus(); } catch (_) { /* offline hint stays */ }
  // On the heatmap view fetch its 3 batches first, then the quotes/intraday calls,
  // so concurrent requests do not trip the upstream rate limiter.
  if (state.view === 'heatmap') { try { await loadHeatmap(); } catch (_) {} }
  if (state.view === 'news') { try { await loadNews(); } catch (_) {} }
  setView(state.view);
  try { await loadQuotes(); } catch (e) { $('listFoot').textContent = t('dataError'); }
  loadMinutes();
  if (state.selected && !isIntraday(state.range)) { try { await loadHistory(state.range); renderDetail(); } catch (_) {} }

  function schedule() {
    const live = state.status && state.status.phase === 'regular';
    const interval = live ? 20000 : 120000;
    setTimeout(async () => { await refreshAll(false); schedule(); }, interval);
  }
  schedule();
})();
