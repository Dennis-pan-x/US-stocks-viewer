'use strict';
/**
 * US Stocks Watch — zero-dependency local server.
 * Serves the single-page app and proxies public market data (quotes / intraday / daily K / search).
 * No API key, no npm packages. Run: node server.js
 */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { SECTORS, INDUSTRIES, UNIVERSE } = require('./heatmap-universe');

// Node >= 22 honours HTTPS_PROXY / HTTP_PROXY when this flag is set.
// It must be set before the first fetch() call (global dispatcher is lazy).
if (!process.env.NODE_USE_ENV_PROXY && (process.env.HTTPS_PROXY || process.env.https_proxy)) {
  process.env.NODE_USE_ENV_PROXY = '1';
}

const PORT = Number(process.env.PORT || 5173);
// Deploy sandbox injects PORT and requires 0.0.0.0; local launch stays on loopback only.
const HOST = process.env.HOST || (process.env.PORT ? '0.0.0.0' : '127.0.0.1');
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

/* ------------------------------------------------------------------ */
/* Ticker metadata (names / aliases only — never price data)             */
/* ------------------------------------------------------------------ */
const ALIASES = [
  ['AAPL', '苹果', 'Apple Inc.', 'NASDAQ', 'apple pingguo 苹果公司 iphone'],
  ['MSFT', '微软', 'Microsoft Corp.', 'NASDAQ', 'microsoft weiruan windows azure'],
  ['NVDA', '英伟达', 'NVIDIA Corp.', 'NASDAQ', 'nvidia yingweida gpu ai'],
  ['GOOGL', '谷歌A', 'Alphabet Inc. Class A', 'NASDAQ', 'google alphabet guge'],
  ['GOOG', '谷歌C', 'Alphabet Inc. Class C', 'NASDAQ', 'google alphabet guge'],
  ['AMZN', '亚马逊', 'Amazon.com Inc.', 'NASDAQ', 'amazon yamaxun aws'],
  ['META', 'Meta', 'Meta Platforms Inc.', 'NASDAQ', 'facebook meta 脸书'],
  ['TSLA', '特斯拉', 'Tesla Inc.', 'NASDAQ', 'tesla te s la 电动车'],
  ['AVGO', '博通', 'Broadcom Inc.', 'NASDAQ', 'broadcom botong'],
  ['AMD', '超威半导体', 'Advanced Micro Devices', 'NASDAQ', 'amd 超威 锐龙'],
  ['INTC', '英特尔', 'Intel Corp.', 'NASDAQ', 'intel yingteer'],
  ['QCOM', '高通', 'Qualcomm Inc.', 'NASDAQ', 'qualcomm gaotong'],
  ['ARM', 'Arm', 'Arm Holdings plc', 'NASDAQ', 'arm 安谋'],
  ['MU', '美光科技', 'Micron Technology', 'NASDAQ', 'micron meiguang'],
  ['TSM', '台积电', 'Taiwan Semiconductor ADR', 'NYSE', 'tsmc taijidian'],
  ['ASML', '阿斯麦', 'ASML Holding ADR', 'NASDAQ', 'asml 光刻机'],
  ['NFLX', '奈飞', 'Netflix Inc.', 'NASDAQ', 'netflix naifei'],
  ['DIS', '迪士尼', 'Walt Disney Co.', 'NYSE', 'disney dinisi'],
  ['UBER', '优步', 'Uber Technologies', 'NYSE', 'uber youbu'],
  ['ABNB', '爱彼迎', 'Airbnb Inc.', 'NASDAQ', 'airbnb aibiying'],
  ['COIN', 'Coinbase', 'Coinbase Global', 'NASDAQ', 'coinbase 比特币交易所'],
  ['PLTR', 'Palantir', 'Palantir Technologies', 'NASDAQ', 'palantir'],
  ['ORCL', '甲骨文', 'Oracle Corp.', 'NYSE', 'oracle jiaguwen'],
  ['CRM', '赛富时', 'Salesforce Inc.', 'NYSE', 'salesforce'],
  ['ADBE', '奥多比', 'Adobe Inc.', 'NASDAQ', 'adobe'],
  ['NOW', 'ServiceNow', 'ServiceNow Inc.', 'NYSE', 'servicenow'],
  ['SNOW', 'Snowflake', 'Snowflake Inc.', 'NYSE', 'snowflake'],
  ['SHOP', 'Shopify', 'Shopify Inc.', 'NYSE', 'shopify'],
  ['PYPL', 'PayPal', 'PayPal Holdings', 'NASDAQ', 'paypal'],
  ['V', 'Visa', 'Visa Inc.', 'NYSE', 'visa'],
  ['MA', '万事达', 'Mastercard Inc.', 'NYSE', 'mastercard'],
  ['JPM', '摩根大通', 'JPMorgan Chase', 'NYSE', 'jpmorgan'],
  ['BAC', '美国银行', 'Bank of America', 'NYSE', 'bofa'],
  ['GS', '高盛', 'Goldman Sachs', 'NYSE', 'goldman'],
  ['MS', '摩根士丹利', 'Morgan Stanley', 'NYSE', 'morgan stanley'],
  ['BRK.B', '伯克希尔B', 'Berkshire Hathaway B', 'NYSE', 'berkshire buffett 巴菲特'],
  ['WMT', '沃尔玛', 'Walmart Inc.', 'NYSE', 'walmart'],
  ['COST', '好市多', 'Costco Wholesale', 'NASDAQ', 'costco'],
  ['HD', '家得宝', 'Home Depot', 'NYSE', 'home depot'],
  ['MCD', '麦当劳', "McDonald's Corp.", 'NYSE', 'mcdonalds'],
  ['SBUX', '星巴克', 'Starbucks Corp.', 'NASDAQ', 'starbucks'],
  ['NKE', '耐克', 'Nike Inc.', 'NYSE', 'nike'],
  ['KO', '可口可乐', 'Coca-Cola Co.', 'NYSE', 'cocacola'],
  ['PEP', '百事', 'PepsiCo Inc.', 'NASDAQ', 'pepsi'],
  ['PG', '宝洁', 'Procter & Gamble', 'NYSE', 'p&g'],
  ['JNJ', '强生', 'Johnson & Johnson', 'NYSE', 'jnj'],
  ['LLY', '礼来', 'Eli Lilly and Co.', 'NYSE', 'lily 减肥药'],
  ['UNH', '联合健康', 'UnitedHealth Group', 'NYSE', 'unitedhealth'],
  ['ABBV', '艾伯维', 'AbbVie Inc.', 'NYSE', 'abbvie'],
  ['MRK', '默沙东', 'Merck & Co.', 'NYSE', 'merck'],
  ['PFE', '辉瑞', 'Pfizer Inc.', 'NYSE', 'pfizer'],
  ['XOM', '埃克森美孚', 'Exxon Mobil', 'NYSE', 'exxon'],
  ['CVX', '雪佛龙', 'Chevron Corp.', 'NYSE', 'chevron'],
  ['BA', '波音', 'Boeing Co.', 'NYSE', 'boeing'],
  ['CAT', '卡特彼勒', 'Caterpillar Inc.', 'NYSE', 'caterpillar'],
  ['GE', '通用电气', 'GE Aerospace', 'NYSE', 'general electric'],
  ['F', '福特', 'Ford Motor', 'NYSE', 'ford'],
  ['GM', '通用汽车', 'General Motors', 'NYSE', 'gm'],
  ['RIVN', 'Rivian', 'Rivian Automotive', 'NASDAQ', 'rivian'],
  ['LCID', 'Lucid', 'Lucid Group', 'NASDAQ', 'lucid'],
  ['BABA', '阿里巴巴', 'Alibaba Group ADR', 'NYSE', 'alibaba alibb'],
  ['PDD', '拼多多', 'PDD Holdings ADR', 'NASDAQ', 'pinduoduo pdd'],
  ['JD', '京东', 'JD.com ADR', 'NASDAQ', 'jd jingdong'],
  ['NIO', '蔚来', 'NIO Inc. ADR', 'NYSE', 'nio weilai'],
  ['XPEV', '小鹏汽车', 'XPeng Inc. ADR', 'NYSE', 'xpeng xiaopeng'],
  ['LI', '理想汽车', 'Li Auto ADR', 'NASDAQ', 'liauto lixiang'],
  ['BIDU', '百度', 'Baidu Inc. ADR', 'NASDAQ', 'baidu'],
  ['TCOM', '携程', 'Trip.com Group ADR', 'NASDAQ', 'ctrip xiecheng'],
  ['NTES', '网易', 'NetEase ADR', 'NASDAQ', 'netease wangyi'],
  ['BILI', '哔哩哔哩', 'Bilibili ADR', 'NASDAQ', 'bilibili b站'],
  ['TME', '腾讯音乐', 'Tencent Music ADR', 'NYSE', 'tencent music'],
  ['YMM', '满帮', 'Full Truck Alliance ADR', 'NYSE', 'manbang'],
  ['SPY', '标普500 ETF', 'SPDR S&P 500 ETF', 'ARCA', 'spy 标普 etf'],
  ['QQQ', '纳指100 ETF', 'Invesco QQQ Trust', 'NASDAQ', 'qqq 纳指 etf'],
  ['DIA', '道指 ETF', 'SPDR Dow Jones ETF', 'ARCA', 'dia 道指 etf'],
  ['IWM', '罗素2000 ETF', 'iShares Russell 2000 ETF', 'ARCA', 'iwm'],
  ['TLT', '20年美债 ETF', 'iShares 20+ Year Treasury', 'NASDAQ', 'tlt 美债'],
  ['GLD', '黄金 ETF', 'SPDR Gold Shares', 'ARCA', 'gld 黄金'],
  ['ARKK', 'ARK 创新 ETF', 'ARK Innovation ETF', 'ARCA', 'arkk cathie wood'],
  ['SOXL', '半导体3倍做多', 'Direxion Semiconductor 3X', 'ARCA', 'soxl'],
  ['TQQQ', '纳指3倍做多', 'ProShares UltraPro QQQ', 'NASDAQ', 'tqqq'],
  ['SQQQ', '纳指3倍做空', 'ProShares UltraPro Short QQQ', 'NASDAQ', 'sqqq'],
];

const INDEXES = [
  { id: 'usDJI', ticker: '.DJI', zh: '道琼斯', en: 'Dow Jones' },
  { id: 'usIXIC', ticker: '.IXIC', zh: '纳斯达克', en: 'Nasdaq Composite' },
  { id: 'usINX', ticker: '.INX', zh: '标普500', en: 'S&P 500' },
];

/* ------------------------------------------------------------------ */
/* HTTP helpers                                                        */
/* ------------------------------------------------------------------ */
const cache = new Map();

async function cached(key, ttlMs, producer) {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.ts < ttlMs) return hit.data;
  const pending = cache.get(key + ':pending');
  if (pending) return pending;
  const p = (async () => {
    const data = await producer();
    cache.set(key, { ts: Date.now(), data });
    return data;
  })();
  cache.set(key + ':pending', p);
  try { return await p; } finally { cache.delete(key + ':pending'); }
}

async function fetchText(target, { gbk = false, timeout = 14000, referer } = {}) {
  const headers = { 'User-Agent': UA, 'Accept': '*/*', 'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8' };
  if (referer) headers.Referer = referer;
  const res = await fetch(target, { headers, signal: AbortSignal.timeout(timeout) });
  if (!res.ok) throw new Error('upstream ' + res.status);
  const buf = Buffer.from(await res.arrayBuffer());
  return gbk ? new TextDecoder('gbk').decode(buf) : buf.toString('utf8');
}

function num(v) {
  if (v === undefined || v === null) return null;
  const s = String(v).trim();
  if (!s || s === '-' || s === '--') return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/* ------------------------------------------------------------------ */
/* Quotes (TencentFinance batch endpoint)                              */
/* ------------------------------------------------------------------ */
function parseQuoteLine(line) {
  const m = /^v_(us[^=]+)="(.*)"?;?$/.exec(line.trim());
  if (!m) return null;
  const id = m[1];
  const p = m[2].replace(/"?;?$/, '').split('~');
  if (p.length < 35 || !num(p[3])) return null;
  const rawCode = p[2] || '';
  const isIndex = rawCode.startsWith('.');
  const suffix = rawCode.split('.')[1];
  const exchange = isIndex ? 'INDEX' : (suffix === 'OQ' || suffix === 'O' ? 'NASDAQ' : suffix === 'N' ? 'NYSE' : suffix === 'A' ? 'AMEX' : suffix || 'US');
  return {
    id,
    ticker: isIndex ? rawCode : id.slice(2),
    nameZh: p[1] || '',
    nameEn: p[46] || '',
    exchange,
    price: num(p[3]),
    prevClose: num(p[4]),
    open: num(p[5]),
    change: num(p[31]),
    changePct: num(p[32]),
    high: num(p[33]),
    low: num(p[34]),
    volume: num(p[36]),
    amount: num(p[37]),
    turnover: num(p[38]),
    pe: num(p[39]),
    amplitude: num(p[43]),
    marketCap: num(p[45]),       // 亿美元
    high52: num(p[48]),
    low52: num(p[49]),
    time: p[30] || '',
    currency: p[35] || 'USD',
    isIndex,
  };
}

async function getQuotes(ids) {
  const clean = [...new Set(ids.filter(x => /^us[A-Z0-9._-]{1,12}$/i.test(x)))].map(x => 'us' + x.slice(2).toUpperCase());
  if (!clean.length) return [];
  return cached('q:' + clean.join(','), 15000, async () => {
    const text = await fetchText('https://qt.gtimg.cn/q=' + clean.join(','), { gbk: true });
    const out = [];
    for (const line of text.split('\n')) {
      const q = parseQuoteLine(line);
      if (q) out.push(q);
    }
    return out;
  });
}

/* ------------------------------------------------------------------ */
/* Intraday minute feed (1H / 1D)                                     */
/* ------------------------------------------------------------------ */
async function getMinute(id) {
  return cached('m:' + id, 60000, async () => {
    const text = await fetchText('https://web.ifzq.gtimg.cn/appstock/app/usMinute/query?code=' + encodeURIComponent(id));
    const json = JSON.parse(text);
    const node = json && json.data && json.data[id];
    if (!node) throw new Error('no intraday data');
    const arr = (node.data && node.data.data) || [];
    const date = (node.data && node.data.date) || '';
    const qt = node.qt && node.qt[id];
    const prevClose = qt ? num(qt[4]) : null;
    const points = arr.map(s => {
      const [hm, price, vol] = String(s).trim().split(/\s+/);
      return { t: hm, v: num(price), vol: num(vol) };
    }).filter(p => p.v !== null);
    return {
      id,
      date: date ? date.replace(/(\d{4})(\d{2})(\d{2})/, '$1-$2-$3') : '',
      prevClose,
      points,
    };
  });
}

/* ------------------------------------------------------------------ */
/* Daily history (Sina, JSONP) — used for 1W…ALL                       */
/* ------------------------------------------------------------------ */
// ~252 US trading days per year; N-year windows use 252*N + 1 so the first bar is the range baseline.
// 1H / 1D are intraday ranges served from the minute feed and never reach this table.
const RANGE_DAYS = {
  '1W': 6, '1M': 23, '3M': 67,
  '1Y': 253, '2Y': 505, '3Y': 757, '5Y': 1261, '10Y': 2521,
  ALL: 100000,
};

async function getDaily(ticker) {
  return cached('d:' + ticker, 20 * 60 * 1000, async () => {
    const u = 'https://stock.finance.sina.com.cn/usstock/api/jsonp_v2.php/var%20_t=/US_MinKService.getDailyK?symbol=' + encodeURIComponent(ticker) + '&___qn=3';
    const text = await fetchText(u, { timeout: 20000, referer: 'https://stock.finance.sina.com.cn/' });
    const start = text.indexOf('([');
    const end = text.lastIndexOf('])');
    if (start < 0 || end < 0) throw new Error('daily K parse failed');
    const rows = JSON.parse(text.slice(start + 1, end + 1));
    return rows.map(r => ({ t: r.d, v: num(r.c), open: num(r.o), high: num(r.h), low: num(r.l), vol: num(r.v) }))
               .filter(p => p.v !== null);
  });
}

function downsample(points, max = 360) {
  if (points.length <= max) return points;
  const step = (points.length - 1) / (max - 1);
  const out = [];
  for (let i = 0; i < max; i++) out.push(points[Math.round(i * step)]);
  return out;
}

async function getHistory(ticker, range) {
  const n = RANGE_DAYS[range];
  if (!n) return { ticker, range, points: [], total: 0, from: '', to: '' };
  const all = await getDaily(ticker);
  const slice = all.slice(-Math.min(n, all.length));
  const points = downsample(slice);
  return { ticker, range, points, total: all.length, from: slice[0]?.t || '', to: slice[slice.length - 1]?.t || '' };
}

/* ------------------------------------------------------------------ */
/* Search: local alias index + Eastmoney suggest (US stocks only)      */
/* ------------------------------------------------------------------ */
function localSearch(q) {
  const s = q.trim().toLowerCase();
  if (!s) return [];
  const out = [];
  for (const [ticker, zh, en, exchange, kw] of ALIASES) {
    const t = ticker.toLowerCase();
    let score = 0;
    if (t === s) score = 100;
    else if (t.startsWith(s)) score = 88;
    else if (zh === q.trim() || zh.includes(q.trim())) score = 84;
    else if (en.toLowerCase() === s) score = 82;
    else if (en.toLowerCase().includes(s)) score = 76;
    else if (kw.toLowerCase().includes(s)) score = 68;
    if (score) out.push({ id: 'us' + ticker, ticker, nameZh: zh, nameEn: en, exchange, score, source: 'local' });
  }
  return out.sort((a, b) => b.score - a.score);
}

async function onlineSearch(q) {
  const token = 'D43BF722C8E33BDC906FB84D85E326E8';
  const u = 'https://searchapi.eastmoney.com/api/suggest/get?input=' + encodeURIComponent(q) + '&type=14&token=' + token + '&count=20';
  const text = await fetchText(u, { timeout: 9000 });
  const json = JSON.parse(text);
  const rows = (json && json.QuotationCodeTable && json.QuotationCodeTable.Data) || [];
  const seen = new Set();
  const out = [];
  for (const r of rows) {
    const mkt = String(r.MktNum || '');
    if (!['105', '106', '107'].includes(mkt) && r.Classify !== 'UsStock') continue;
    const code = String(r.Code || '').trim().toUpperCase();
    if (!code || !/^[A-Z0-9._-]{1,12}$/.test(code) || seen.has(code)) continue;
    seen.add(code);
    out.push({
      id: 'us' + code, ticker: code,
      nameZh: r.Name || '', nameEn: '',
      exchange: r.JYS || 'US', score: 60 - out.length, source: 'online',
    });
  }
  return out.slice(0, 10);
}

async function search(q) {
  const key = 's:' + q.trim().toLowerCase();
  return cached(key, 10 * 60 * 1000, async () => {
    const local = localSearch(q);
    let online = [];
    try { online = await onlineSearch(q); } catch (_) { /* local index still works */ }
    const map = new Map();
    for (const item of local) map.set(item.ticker, item);
    for (const item of online) {
      const prev = map.get(item.ticker);
      if (prev) {
        prev.nameZh = prev.nameZh || item.nameZh;
        prev.exchange = prev.exchange !== 'US' ? prev.exchange : item.exchange;
        prev.score += 8;
      } else map.set(item.ticker, item);
    }
    return [...map.values()].sort((a, b) => b.score - a.score).slice(0, 14);
  });
}

/* ------------------------------------------------------------------ */
/* Heatmap: sector -> industry -> constituents, sized by market cap   */
/* ------------------------------------------------------------------ */
let lastHeatmap = null;
async function getHeatmap() {
  return cached('heatmap:all', 60000, async () => {
    const ids = UNIVERSE.map(([ticker]) => 'us' + ticker);
    const quotes = new Map();
    // Sequential small batches keep the upstream feed happy (one request handles ~90 symbols).
    for (let i = 0; i < ids.length; i += 60) {
      try {
        const rows = await getQuotes(ids.slice(i, i + 60));
        for (const q of rows) quotes.set(q.ticker, q);
      } catch (e) {
        // One throttled batch must not blank the whole map; keep what the other batches returned.
        console.warn('[heatmap] batch ' + i + ' failed: ' + (e && e.message || e));
      }
    }
    if (quotes.size < 100 && lastHeatmap) return { ...lastHeatmap, stale: true };

    const bySector = new Map();
    for (const [ticker, sectorKey, industryKey] of UNIVERSE) {
      const q = quotes.get(ticker);
      if (!q || q.price == null || q.changePct == null || q.isIndex) continue;
      const industry = INDUSTRIES[industryKey] || { zh: '', en: '' };
      const item = {
        id: q.id, ticker,
        nameZh: q.nameZh, nameEn: q.nameEn,
        price: q.price, changePct: q.changePct,
        marketCap: q.marketCap || 0,          // 亿美元
        exchange: q.exchange, time: q.time,
        industry: industryKey, industryZh: industry.zh, industryEn: industry.en,
      };
      if (!bySector.has(sectorKey)) bySector.set(sectorKey, []);
      bySector.get(sectorKey).push(item);
    }

    const sectors = [...bySector.entries()].map(([key, stocks]) => {
      const weightSum = stocks.reduce((s, i) => s + (i.marketCap || 1), 0) || 1;
      const weighted = stocks.reduce((s, i) => s + i.changePct * (i.marketCap || 1), 0) / weightSum;
      const meta = SECTORS[key] || { zh: key, en: key };
      return {
        key, zh: meta.zh, en: meta.en,
        changePct: weighted,
        marketCap: stocks.reduce((s, i) => s + (i.marketCap || 0), 0),
        stocks: stocks.sort((a, b) => b.marketCap - a.marketCap),
      };
    }).sort((a, b) => b.marketCap - a.marketCap);

    const firstTime = sectors.flatMap(s => s.stocks.map(i => i.time)).filter(Boolean).sort().pop() || '';
    const count = sectors.reduce((s, x) => s + x.stocks.length, 0);
    const result = { sectors, asOf: firstTime, count, stale: false };
    if (count >= 100) lastHeatmap = result;
    return result;
  });
}

/* ------------------------------------------------------------------ */
/* Hot news for the watchlist (Eastmoney per-stock news feed)           */
/* ------------------------------------------------------------------ */
const NEWS_MARKET = { NASDAQ: '105', NYSE: '106', AMEX: '107' };

async function fetchStockNews(q) {
  const mkt = NEWS_MARKET[q.exchange] || '105';
  const u = 'https://np-listapi.eastmoney.com/comm/web/getListInfo?client=web&biz=web_news'
    + '&column=1207&order=1&needjump=false&pageindex=1&pagesize=10&type=1'
    + '&mTypeAndCode=' + encodeURIComponent(mkt + '.' + q.ticker);
  const text = await fetchText(u, { timeout: 12000, referer: 'https://finance.eastmoney.com/' });
  const json = JSON.parse(text);
  const list = (json && json.data && json.data.list) || [];
  return list.map((a, i) => ({
    id: a.Art_Code || a.Art_Url || String(i),
    title: String(a.Art_Title || '').trim(),
    url: a.Art_Url || a.Art_OriginUrl || '',
    time: String(a.Art_ShowTime || ''),
    platformRank: i,
  })).filter(n => n.title && n.url);
}

async function getNews(ids, fresh) {
  const clean = [...new Set(ids.filter(x => /^us[A-Z0-9._-]{1,12}$/i.test(x)))].map(x => 'us' + x.slice(2).toUpperCase());
  const key = 'news:' + clean.slice().sort().join(',');
  if (fresh) { cache.delete(key); cache.delete(key + ':pending'); }
  return cached(key, 5 * 60 * 1000, async () => {
    const quotes = new Map((await getQuotes(clean)).map(q => [q.id, q]));
    const items = new Map();
    let failures = 0;
    // Sequential: the upstream feed throttles bursts, and results stay cached for 5 min.
    for (const id of clean) {
      const q = quotes.get(id);
      if (!q) continue;
      try {
        const rows = await fetchStockNews(q);
        for (const n of rows) {
          if (!items.has(n.id)) {
            items.set(n.id, { ...n, related: [] });
          }
          const it = items.get(n.id);
          if (!it.related.some(r => r.id === id)) {
            it.related.push({ id, ticker: q.ticker, nameZh: q.nameZh, nameEn: q.nameEn });
          }
          it.platformRank = Math.min(it.platformRank, n.platformRank);
        }
      } catch (e) {
        failures++;
        console.warn('[news] ' + q.ticker + ': ' + (e && e.message || e));
      }
    }
    const now = Date.now();
    const out = [...items.values()].map(it => {
      // Eastmoney timestamps are China Standard Time (UTC+8).
      const ts = Date.parse(it.time.replace(' ', 'T') + '+08:00') || now;
      const ageHours = Math.max(0, (now - ts) / 3600000);
      const recency = ageHours <= 6 ? 30 : ageHours <= 24 ? 24 : ageHours <= 72 ? 14 : 4;
      const relatedScore = Math.min(it.related.length, 5) * 12;
      const rankScore = Math.max(0, 20 - it.platformRank * 2);
      const hot = Math.min(100, Math.round(recency + relatedScore + rankScore));
      return { ...it, ts, hot };
    }).sort((a, b) => b.hot - a.hot || b.ts - a.ts).slice(0, 60);
    return {
      items: out, count: out.length, failedFeeds: failures,
      asOf: new Date().toISOString(),
      source: '东方财富个股资讯 np-listapi.eastmoney.com',
    };
  });
}

/* ------------------------------------------------------------------ */
/* Market session (US/Eastern, DST-aware via Intl)                     */
/* ------------------------------------------------------------------ */
function marketStatus() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York', weekday: 'short', hour: '2-digit', minute: '2-digit',
    hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now).reduce((a, p) => (a[p.type] = p.value, a), {});
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  const weekday = parts.weekday;
  const weekend = weekday === 'Sat' || weekday === 'Sun';
  let phase = 'closed';
  if (!weekend) {
    if (minutes >= 570 && minutes < 960) phase = 'regular';
    else if (minutes >= 240 && minutes < 570) phase = 'pre';
    else if (minutes >= 960 && minutes < 1200) phase = 'post';
  }
  return { phase, easternTime: `${parts.year}-${parts.month}-${parts.day} ${parts.hour}:${parts.minute}`, weekday, nowISO: now.toISOString() };
}

/* ------------------------------------------------------------------ */
/* HTTP server                                                         */
/* ------------------------------------------------------------------ */
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json; charset=utf-8' };

function send(res, status, body, type = 'application/json; charset=utf-8') {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}
function sendJSON(res, status, obj) { send(res, status, JSON.stringify(obj)); }

const server = http.createServer(async (req, res) => {
  const parsed = new URL(req.url, 'http://localhost');
  const p = parsed.pathname;
  if (p.startsWith('/api/')) {
    try {
      if (p === '/api/quotes') {
        const ids = (parsed.searchParams.get('ids') || '').split(',').filter(Boolean);
        return sendJSON(res, 200, { ok: true, data: await getQuotes(ids), source: 'Tencent Finance (qt.gtimg.cn)' });
      }
      if (p === '/api/minute') {
        const id = parsed.searchParams.get('id') || '';
        return sendJSON(res, 200, { ok: true, data: await getMinute(id), source: 'Tencent Finance (web.ifzq.gtimg.cn)' });
      }
      if (p === '/api/history') {
        const ticker = parsed.searchParams.get('symbol') || '';
        const range = parsed.searchParams.get('range') || '1M';
        return sendJSON(res, 200, { ok: true, data: await getHistory(ticker, range), source: 'Sina Finance (stock.finance.sina.com.cn)' });
      }
      if (p === '/api/search') {
        const q = parsed.searchParams.get('q') || '';
        return sendJSON(res, 200, { ok: true, data: q.trim() ? await search(q) : [], source: 'local index + Eastmoney suggest' });
      }
      if (p === '/api/news') {
        const ids = (parsed.searchParams.get('ids') || '').split(',').filter(Boolean);
        const fresh = parsed.searchParams.get('fresh') === '1';
        return sendJSON(res, 200, { ok: true, data: await getNews(ids, fresh), source: 'Eastmoney news feed' });
      }
      if (p === '/api/heatmap') {
        return sendJSON(res, 200, { ok: true, data: await getHeatmap(), source: 'Tencent Finance (qt.gtimg.cn) + local sector map' });
      }
      if (p === '/api/indexes') {
        return sendJSON(res, 200, { ok: true, data: INDEXES });
      }
      if (p === '/api/status') {
        return sendJSON(res, 200, { ok: true, data: marketStatus() });
      }
      return sendJSON(res, 404, { ok: false, error: 'unknown endpoint' });
    } catch (err) {
      return sendJSON(res, 502, { ok: false, error: String(err && err.message || err) });
    }
  }

  let rel = decodeURIComponent(p === '/' ? '/index.html' : p);
  const file = path.normalize(path.join(PUBLIC, rel));
  if (!file.startsWith(PUBLIC)) return send(res, 403, 'forbidden', 'text/plain');
  fs.readFile(file, (err, buf) => {
    if (err) return send(res, 404, 'not found', 'text/plain; charset=utf-8');
    send(res, 200, buf, MIME[path.extname(file).toLowerCase()] || 'application/octet-stream');
  });
});

const ADDR = 'http://127.0.0.1:' + PORT;

function openBrowser() {
  // Never try to launch a desktop browser inside the cloud sandbox.
  if (process.env.USW_OPEN === '0' || HOST !== '127.0.0.1') return;
  const exe = findBrowser();
  if (process.env.USW_MODE === 'app' && exe) {
    // Desktop app window: no address bar, no tabs — looks like a native app.
    try {
      require('node:child_process').spawn(exe, [
        `--app=${ADDR}`, '--window-size=1460,960', '--window-position=80,40', '--no-first-run',
      ], { detached: true, stdio: 'ignore' }).unref();
    } catch (_) { /* browser optional */ }
  } else {
    const cmd = process.platform === 'win32' ? `start "" "${ADDR}"`
      : process.platform === 'darwin' ? `open "${ADDR}"` : `xdg-open "${ADDR}"`;
    try { require('node:child_process').exec(cmd, () => {}); } catch (_) { /* browser optional */ }
  }
}

server.on('error', err => {
  if (err.code === 'EADDRINUSE') {
    console.log('  Port ' + PORT + ' is already in use — reusing the running instance.');
    openBrowser();
    setTimeout(() => process.exit(0), 1200);
  } else {
    console.error('  Server error:', err.message);
    process.exit(1);
  }
});

server.listen(PORT, HOST, () => {
  console.log('');
  console.log('  US Stocks Watch is running');
  console.log('  Open   ' + ADDR);
  console.log('  Stop   Ctrl + C');
  console.log('');
  openBrowser();
});

function findBrowser() {
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  ];
  for (const p of candidates) { try { if (fs.existsSync(p)) return p; } catch (_) {} }
  return null;
}
