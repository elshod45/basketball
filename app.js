/* =====================================================
   HOOPZONE — Basketball Universe
   app.js  — SPA Router + All Pages + Admin
   ===================================================== */

/* =====================================================
   DATA STORE
   ===================================================== */
const Store = {
  players: [
    { id:1,  name:'LeBron James',        team:'Los Angeles Lakers',   league:'NBA',        pos:'SF', pts:25.7, reb:7.3, ast:8.3, blk:0.5, stl:1.3, fg:54.0, tp:41.0 },
    { id:2,  name:'Stephen Curry',       team:'Golden State Warriors',league:'NBA',        pos:'PG', pts:29.4, reb:6.1, ast:6.3, blk:0.4, stl:1.5, fg:49.3, tp:42.7 },
    { id:3,  name:'Nikola Jokic',        team:'Denver Nuggets',       league:'NBA',        pos:'C',  pts:26.4, reb:12.4,ast:9.0, blk:0.9, stl:1.4, fg:58.3, tp:35.9 },
    { id:4,  name:'Giannis Antetokounmpo',team:'Milwaukee Bucks',     league:'NBA',        pos:'PF', pts:30.4, reb:11.5,ast:6.5, blk:1.1, stl:0.8, fg:61.1, tp:27.4 },
    { id:5,  name:'Luka Doncic',         team:'Dallas Mavericks',     league:'NBA',        pos:'PG', pts:33.9, reb:9.2, ast:9.8, blk:0.5, stl:1.4, fg:49.6, tp:38.2 },
    { id:6,  name:'Victor Wembanyama',   team:'San Antonio Spurs',    league:'NBA',        pos:'C',  pts:21.4, reb:10.6,ast:3.9, blk:3.6, stl:1.2, fg:46.5, tp:32.5 },
    { id:7,  name:'Jayson Tatum',        team:'Boston Celtics',       league:'NBA',        pos:'SF', pts:26.9, reb:8.1, ast:4.9, blk:0.6, stl:1.0, fg:47.1, tp:37.0 },
    { id:8,  name:'Kevin Durant',        team:'Phoenix Suns',         league:'NBA',        pos:'SF', pts:27.1, reb:6.6, ast:5.0, blk:1.2, stl:0.7, fg:55.8, tp:41.3 },
    { id:9,  name:'Joel Embiid',         team:'Philadelphia 76ers',   league:'NBA',        pos:'C',  pts:34.7, reb:11.0,ast:5.6, blk:1.7, stl:1.0, fg:52.8, tp:33.0 },
    { id:10, name:'Devin Booker',        team:'Phoenix Suns',         league:'NBA',        pos:'SG', pts:27.8, reb:4.5, ast:6.9, blk:0.3, stl:0.9, fg:49.8, tp:36.7 },
    { id:11, name:'Shai Gilgeous-Alexander',team:'OKC Thunder',       league:'NBA',        pos:'PG', pts:30.1, reb:5.5, ast:6.2, blk:0.9, stl:2.0, fg:53.5, tp:35.0 },
    { id:12, name:'Evan Fournier',       team:'LDLC ASVEL',           league:'EuroLeague', pos:'SG', pts:18.3, reb:3.5, ast:3.2, blk:0.2, stl:0.8, fg:46.0, tp:39.5 },
    { id:13, name:'Mike James',          team:'AS Monaco',            league:'EuroLeague', pos:'PG', pts:19.7, reb:4.1, ast:7.8, blk:0.1, stl:1.2, fg:44.5, tp:37.8 },
    { id:14, name:'Nando De Colo',       team:'Fenerbahce',           league:'EuroLeague', pos:'PG', pts:15.2, reb:3.8, ast:5.4, blk:0.3, stl:1.0, fg:48.1, tp:40.2 },
    { id:15, name:'Caitlin Clark',       team:'Iowa Hawkeyes',        league:'NCAA',       pos:'PG', pts:31.6, reb:7.1, ast:8.9, blk:0.3, stl:1.5, fg:46.2, tp:39.4 },
    { id:16, name:'Cooper Flagg',        team:'Duke Blue Devils',     league:'NCAA',       pos:'PF', pts:18.9, reb:8.4, ast:4.3, blk:2.1, stl:1.6, fg:48.7, tp:33.1 },
  ],
  news: [
    { id:1,  title:'LeBron Passes All-Time Scoring Record',             category:'Records',   date:'Mar 20, 2025', excerpt:'LeBron James has officially surpassed all scoring milestones known to basketball history with an iconic performance at Crypto.com Arena.' },
    { id:2,  title:'Wembanyama Named Defensive Player of the Year',     category:'Awards',    date:'Mar 18, 2025', excerpt:'The French phenom Victor Wembanyama solidified his defensive dominance, posting 3.6 blocks per game in just his second NBA season.' },
    { id:3,  title:'Luka Doncic Triple-Double Streak Continues',        category:'NBA',       date:'Mar 15, 2025', excerpt:'Luka Doncic posted his 12th consecutive triple-double, tying Magic Johnson\'s franchise record for the Dallas Mavericks.' },
    { id:4,  title:'NBA Draft Lottery: Three Teams Covet Top Pick',     category:'Draft',     date:'Mar 12, 2025', excerpt:'Projections show the #1 overall pick in this summer\'s NBA Draft is expected to go to a rebuilding team in the Eastern Conference.' },
    { id:5,  title:'Golden State Warriors Enter Playoff Race Late',     category:'Playoffs',  date:'Mar 10, 2025', excerpt:'Stephen Curry led a stunning seven-game winning streak that has pushed the Warriors back into postseason contention with weeks left.' },
    { id:6,  title:'EuroLeague Finals Set for Istanbul',                category:'EuroLeague',date:'Mar 8, 2025',  excerpt:'Real Madrid and Fenerbahce will clash in the EuroLeague Finals, promising an epic showdown between two storied clubs.' },
    { id:7,  title:'Cooper Flagg Declares for NBA Draft',               category:'NCAA',      date:'Mar 5, 2025',  excerpt:'Duke star Cooper Flagg announced he is entering the NBA Draft, with scouts projecting him as the consensus #1 pick.' },
    { id:8,  title:'Jokic Wins Third MVP in Four Years',                category:'Awards',    date:'Mar 2, 2025',  excerpt:'Nikola Jokic was awarded his third NBA MVP trophy, cementing his legacy as one of the greatest big men in league history.' },
  ],
  standings: {
    NBA_East: [
      { pos:1,  team:'Boston Celtics',      w:56, l:17, pct:'.767', streak:'W5' },
      { pos:2,  team:'Milwaukee Bucks',     w:49, l:24, pct:'.671', streak:'W2' },
      { pos:3,  team:'Philadelphia 76ers',  w:43, l:30, pct:'.589', streak:'L1' },
      { pos:4,  team:'Miami Heat',          w:40, l:33, pct:'.548', streak:'W1' },
      { pos:5,  team:'Cleveland Cavaliers', w:38, l:35, pct:'.521', streak:'W3' },
    ],
    NBA_West: [
      { pos:1,  team:'Denver Nuggets',      w:54, l:19, pct:'.740', streak:'W4' },
      { pos:2,  team:'OKC Thunder',         w:52, l:21, pct:'.712', streak:'W7' },
      { pos:3,  team:'LA Lakers',           w:45, l:28, pct:'.616', streak:'L2' },
      { pos:4,  team:'GS Warriors',         w:42, l:31, pct:'.575', streak:'W6' },
      { pos:5,  team:'Dallas Mavericks',    w:40, l:33, pct:'.548', streak:'W1' },
    ],
    EuroLeague: [
      { pos:1,  team:'Real Madrid',         w:22, l:8,  pct:'.733', streak:'W3' },
      { pos:2,  team:'Fenerbahce',          w:20, l:10, pct:'.667', streak:'W2' },
      { pos:3,  team:'CSKA Moscow',         w:18, l:12, pct:'.600', streak:'L1' },
      { pos:4,  team:'Olympiacos',          w:16, l:14, pct:'.533', streak:'W1' },
      { pos:5,  team:'AS Monaco',           w:14, l:16, pct:'.467', streak:'L3' },
    ],
    NCAA: [
      { pos:1,  team:'Duke Blue Devils',    w:30, l:3,  pct:'.909', streak:'W8' },
      { pos:2,  team:'Kentucky Wildcats',   w:28, l:5,  pct:'.848', streak:'W3' },
      { pos:3,  team:'Kansas Jayhawks',     w:26, l:7,  pct:'.788', streak:'L1' },
      { pos:4,  team:'Iowa Hawkeyes',       w:24, l:9,  pct:'.727', streak:'W4' },
      { pos:5,  team:'UConn Huskies',       w:22, l:11, pct:'.667', streak:'W2' },
    ],
  },
  records: [
    { val:'100',  desc:'Points in a single game',        holder:'Wilt Chamberlain, 1962',   type:'scoring'  },
    { val:'55',   desc:'Career scoring average (points)',holder:'Michael Jordan',            type:'average'  },
    { val:'38,387',desc:'Career points all-time (NBA)',  holder:'LeBron James',              type:'career'   },
    { val:'23.2', desc:'Career rebounds per game',      holder:'Wilt Chamberlain',          type:'rebounds' },
    { val:'11.2', desc:'Career assists per game',       holder:'Magic Johnson',             type:'assists'  },
    { val:'3.50', desc:'Career blocks per game',        holder:'Mark Eaton',                type:'blocks'   },
    { val:'72-10',desc:'Best regular season record',    holder:'Chicago Bulls, 1995-96',    type:'team'     },
    { val:'6',    desc:'NBA Championships (player)',    holder:'Michael Jordan',            type:'titles'   },
  ],
  risingStars: [
    { id:1,  name:'Victor Wembanyama', team:'San Antonio Spurs',    league:'NBA',   pts:21.4, note:'#1 Overall 2023' },
    { id:2,  name:'Cooper Flagg',     team:'Duke / NBA Draft 2025', league:'NCAA',  pts:18.9, note:'#1 Projected 2025' },
    { id:3,  name:'Scoot Henderson',  team:'Portland Trail Blazers',league:'NBA',   pts:19.2, note:'#3 Overall 2023' },
    { id:4,  name:'Chet Holmgren',    team:'OKC Thunder',           league:'NBA',   pts:16.5, note:'#2 Overall 2022' },
    { id:5,  name:'Paolo Banchero',   team:'Orlando Magic',         league:'NBA',   pts:22.6, note:'#1 Overall 2022' },
    { id:6,  name:'Cade Cunningham',  team:'Detroit Pistons',       league:'NBA',   pts:22.7, note:'#1 Overall 2021' },
  ],
  playoffs: [
    { round:'Round 1 — West', t1:'Denver Nuggets', s1:4, t2:'Dallas Mavericks', s2:2, done:false },
    { round:'Round 1 — West', t1:'OKC Thunder', s1:4, t2:'New Orleans Pelicans', s2:1, done:false },
    { round:'Round 1 — East', t1:'Boston Celtics', s1:4, t2:'Miami Heat', s2:1, done:false },
    { round:'Round 1 — East', t1:'Milwaukee Bucks', s1:3, t2:'Philadelphia 76ers', s2:3, done:false },
    { round:'Semi — West', t1:'Denver Nuggets', s1:3, t2:'OKC Thunder', s2:2, done:false },
    { round:'Semi — East', t1:'Boston Celtics', s1:3, t2:'Milwaukee Bucks', s2:1, done:false },
  ],
  ticker: [
    'LAL 118 — BOS 112  🏀 Final',
    'DEN 104 — OKC 99   🏀 Final',
    'GSW 121 — PHX 115  🏀 Final',
    'MIL 98  — PHI 95   🏀 OT',
    'MIA 110 — NYK 107  🏀 Final',
    'DAL 126 — SAS 118  🏀 Final',
    'IND 115 — ATL 108  🏀 Final',
    'MEM 94  — NOP 88   🏀 Final',
  ],
};

/* =====================================================
   STATE
   ===================================================== */
let adminLoggedIn = false;
let adminTab = 'dashboard';
let currentSort = { key: 'pts', dir: 'desc' };
let standingsTab = 'NBA_East';

/* =====================================================
   ROUTER
   ===================================================== */
const routes = {
  '/':            renderHome,
  '/leagues':     renderLeagues,
  '/nba':         renderNBA,
  '/euroleague':  renderEuroLeague,
  '/ncaa':        renderNCAA,
  '/playoffs':    renderPlayoffs,
  '/records':     renderRecords,
  '/rising-stars':renderRisingStars,
  '/statistics':  renderStatistics,
  '/about':       renderAbout,
  '/admin':       renderAdmin,
};

function navigate(path, push = true) {
  if (push) history.pushState({}, '', path);
  const app = document.getElementById('app');
  app.innerHTML = '';
  const render = routes[path] || renderHome;
  const wrapper = document.createElement('div');
  wrapper.className = 'page-enter';
  wrapper.innerHTML = render();
  app.appendChild(wrapper);
  setActiveNav(path);
  afterRender(path);
  window.scrollTo(0, 0);
}

window.addEventListener('popstate', () => navigate(location.pathname, false));
document.addEventListener('DOMContentLoaded', () => {
  navigate(location.pathname, false);
  initNavbar();
  initTooltips();
  initModal();
});

/* =====================================================
   NAVBAR
   ===================================================== */
function initNavbar() {
  window.addEventListener('scroll', () => {
    const nb = document.getElementById('navbar');
    if (window.scrollY > 60) nb.classList.add('shrunk');
    else nb.classList.remove('shrunk');
  });
  document.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const p = el.getAttribute('data-page');
      navigate(p === 'home' ? '/' : '/' + p);
      document.getElementById('navLinks').classList.remove('open');
    });
  });
  document.getElementById('navToggle').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });
}
function setActiveNav(path) {
  document.querySelectorAll('.nav-link').forEach(el => {
    const p = el.getAttribute('data-page');
    const match = (path === '/' && p === 'home') || ('/' + p === path);
    el.classList.toggle('active', match);
  });
}

/* =====================================================
   AFTER RENDER — bind events per page
   ===================================================== */
function afterRender(path) {
  // SPA nav for all data-page links inside page content
  document.querySelectorAll('[data-page]').forEach(el => {
    if (!el._bound) {
      el._bound = true;
      el.addEventListener('click', e => {
        e.preventDefault();
        const p = el.getAttribute('data-page');
        navigate(p === 'home' ? '/' : '/' + p);
      });
    }
  });

  if (path === '/')          initHome();
  if (path === '/statistics') initStats();
  if (path === '/about')     initAbout();
  if (path === '/admin')     initAdmin();
  if (path === '/leagues' || path === '/nba' || path === '/euroleague' || path === '/ncaa') {
    initStandings();
  }
  // Player card click → modal
  document.querySelectorAll('.player-hcard, .rising-card').forEach(card => {
    card.addEventListener('click', () => {
      const pid = parseInt(card.dataset.pid);
      if (pid) openPlayerModal(pid);
    });
  });
  // News card click
  document.querySelectorAll('.news-card').forEach(card => {
    card.addEventListener('click', () => {
      const nid = parseInt(card.dataset.nid);
      if (nid) openNewsModal(nid);
    });
  });
  // League card nav
  document.querySelectorAll('.league-card[data-goto]').forEach(card => {
    card.addEventListener('click', () => navigate('/' + card.dataset.goto));
  });
}

/* =====================================================
   TOOLTIP
   ===================================================== */
function initTooltips() {
  const tip = document.getElementById('tooltip');
  document.addEventListener('mouseover', e => {
    const el = e.target.closest('[data-tooltip]');
    if (!el) return;
    tip.textContent = el.dataset.tooltip;
    tip.classList.add('visible');
  });
  document.addEventListener('mousemove', e => {
    tip.style.left = (e.clientX + 12) + 'px';
    tip.style.top  = (e.clientY - 28) + 'px';
  });
  document.addEventListener('mouseout', e => {
    if (!e.target.closest('[data-tooltip]')) tip.classList.remove('visible');
  });
}

/* =====================================================
   MODAL
   ===================================================== */
function initModal() {
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });
  document.getElementById('modalClose').addEventListener('click', closeModal);
}
function openModal(html) {
  document.getElementById('modalContent').innerHTML = html;
  document.getElementById('modalOverlay').classList.add('open');
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}
function openPlayerModal(pid) {
  const p = Store.players.find(x => x.id === pid);
  if (!p) return;
  openModal(`
    <div style="display:flex;align-items:center;gap:20px;margin-bottom:20px;">
      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(p.name)}"
           style="width:80px;height:80px;border-radius:50%;border:3px solid var(--color-orange);" />
      <div>
        <div style="font-family:var(--font-heading);font-weight:900;font-size:26px;">${p.name}</div>
        <div style="font-size:13px;color:var(--color-muted);">${p.team} · ${p.league}</div>
        <span class="badge badge-orange">${p.pos}</span>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;">
      ${[['PTS',p.pts],['REB',p.reb],['AST',p.ast],['BLK',p.blk],['STL',p.stl],['FG%',p.fg+'%'],['3P%',p.tp+'%']].map(([k,v])=>`
        <div style="text-align:center;background:var(--color-card);border:1px solid var(--color-border);border-radius:8px;padding:14px 8px;">
          <div style="font-family:var(--font-heading);font-weight:900;font-size:26px;color:var(--color-orange);">${v}</div>
          <div style="font-size:11px;color:var(--color-muted);">${k}</div>
        </div>`).join('')}
    </div>
  `);
}
function openNewsModal(nid) {
  const n = Store.news.find(x => x.id === nid);
  if (!n) return;
  openModal(`
    <span class="badge badge-orange">${n.category}</span>
    <h2 style="font-family:var(--font-heading);font-weight:900;font-size:26px;margin:14px 0 10px;">${n.title}</h2>
    <p style="font-size:12px;color:var(--color-muted);margin-bottom:16px;">${n.date}</p>
    <p style="font-size:15px;line-height:1.7;color:rgba(255,255,255,0.85);">${n.excerpt}</p>
  `);
}

/* =====================================================
   TICKER HTML
   ===================================================== */
function tickerHTML() {
  const items = [...Store.ticker, ...Store.ticker];
  return `<div class="ticker-wrap">
    <div class="ticker-label">LIVE</div>
    <div style="overflow:hidden;flex:1;">
      <div class="ticker-track">
        ${items.map(t => `<span class="ticker-item">${t}<span class="ticker-divider">|</span></span>`).join('')}
      </div>
    </div>
  </div>`;
}

/* =====================================================
   COURT SVG BACKGROUND
   ===================================================== */
function courtSVG() {
  return `<svg viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="50" y="50" width="500" height="300" rx="8" stroke="white" stroke-width="2"/>
    <line x1="300" y1="50" x2="300" y2="350" stroke="white" stroke-width="2"/>
    <circle cx="300" cy="200" r="60" stroke="white" stroke-width="2"/>
    <rect x="50" y="120" width="140" height="160" stroke="white" stroke-width="2"/>
    <rect x="410" y="120" width="140" height="160" stroke="white" stroke-width="2"/>
    <circle cx="120" cy="200" r="25" stroke="white" stroke-width="2"/>
    <circle cx="480" cy="200" r="25" stroke="white" stroke-width="2"/>
    <path d="M 130 100 Q 300 30 470 100" stroke="white" stroke-width="2" fill="none" stroke-dasharray="8 4"/>
    <path d="M 130 300 Q 300 370 470 300" stroke="white" stroke-width="2" fill="none" stroke-dasharray="8 4"/>
  </svg>`;
}

/* =====================================================
   SECTION TITLE HELPER
   ===================================================== */
function sectionTitle(text) {
  return `<h2 class="section-title">${text}</h2><div class="section-title-bar"></div>`;
}

/* =====================================================
   HOME PAGE
   ===================================================== */
function renderHome() {
  const top5 = [...Store.players].sort((a,b) => b.pts - a.pts).slice(0, 8);
  const latestNews = Store.news.slice(0, 3);
  return `
    <div class="hero">
      <div class="hero-ticker">${tickerHTML()}</div>
      <div class="hero-body">
        <div class="hero-bg">${courtSVG()}</div>
        <div class="hero-jersey-bg">#23</div>
        <div class="hero-content">
          <div class="hero-eyebrow">🏀 Season 2024–25</div>
          <h1 class="hero-title">THE GAME<br>IS <span class="accent">ON.</span></h1>
          <p class="hero-desc">Your ultimate basketball hub. Live scores, player stats, league standings, and the latest news from NBA, EuroLeague, NCAA and beyond.</p>
          <div class="hero-actions">
            <a href="/statistics" class="btn btn-primary" data-page="statistics">View Statistics</a>
            <a href="/playoffs" class="btn btn-secondary" data-page="playoffs">Playoff Bracket</a>
          </div>
        </div>
        <div class="hero-stats">
          <div class="hero-stat-card"><div class="stat-num">30</div><div class="stat-label">NBA Teams</div></div>
          <div class="hero-stat-card"><div class="stat-num">450+</div><div class="stat-label">Active Players</div></div>
          <div class="hero-stat-card"><div class="stat-num">82</div><div class="stat-label">Season Games</div></div>
          <div class="hero-stat-card"><div class="stat-num">4</div><div class="stat-label">Leagues Covered</div></div>
        </div>
      </div>
    </div>

    <section class="players-scroll-section">
      ${sectionTitle('TOP SCORERS')}
      <div class="h-scroll-track">
        ${top5.map((p,i) => `
          <div class="player-hcard" data-pid="${p.id}" style="animation-delay:${i*0.07}s"
               data-tooltip="${p.name} — ${p.team}">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(p.name)}" alt="${p.name}" />
            <div class="p-name">${p.name}</div>
            <div class="p-team">${p.team}</div>
            <div class="p-pts">${p.pts}</div>
            <div class="p-pts-label">PPG</div>
          </div>`).join('')}
      </div>
    </section>

    <section class="chart-section">
      ${sectionTitle('SCORING LEADERS')}
      <div class="chart-bars">
        ${[...Store.players].sort((a,b)=>b.pts-a.pts).slice(0,8).map((p,i) => {
          const pct = (p.pts / 40 * 100).toFixed(1);
          return `<div class="chart-bar-row" style="animation:slideInLeft 0.4s ease ${i*0.06}s both;">
            <div class="chart-bar-name" data-tooltip="${p.team}">${p.name}</div>
            <div class="chart-bar-track">
              <div class="chart-bar-fill" style="width:${pct}%;animation-delay:${i*0.08}s;">${p.pts} PPG</div>
            </div>
            <div class="chart-bar-val">${p.pts}</div>
          </div>`;
        }).join('')}
      </div>
    </section>

    <section class="news-section">
      ${sectionTitle('LATEST NEWS')}
      <div class="news-grid">
        ${latestNews.map((n,i) => `
          <div class="news-card" data-nid="${n.id}" style="animation-delay:${i*0.1}s">
            <div class="news-meta"><span class="badge badge-orange">${n.category}</span> ${n.date}</div>
            <div class="news-title">${n.title}</div>
            <div class="news-excerpt">${n.excerpt}</div>
            <span class="news-read-more">Read More →</span>
          </div>`).join('')}
      </div>
    </section>
    ${footerHTML()}`;
}
function initHome() {}

/* =====================================================
   LEAGUES
   ===================================================== */
function renderLeagues() {
  const leagues = [
    { name:'NBA', icon:'🏀', info:'National Basketball Association', teams:30, goto:'nba' },
    { name:'EuroLeague', icon:'🌍', info:'Basketball Champions League of Europe', teams:18, goto:'euroleague' },
    { name:'NCAA', icon:'🎓', info:'National Collegiate Athletic Association', teams:358, goto:'ncaa' },
    { name:'NBL', icon:'🦘', info:'Australia\'s National Basketball League', teams:9, goto:'leagues' },
  ];
  return `<section class="leagues-section">
    ${sectionTitle('ALL LEAGUES')}
    <div class="leagues-grid">
      ${leagues.map((l,i) => `
        <div class="league-card" data-goto="${l.goto}" style="animation-delay:${i*0.1}s">
          <div class="league-icon">${l.icon}</div>
          <div class="league-name">${l.name}</div>
          <div class="league-info">${l.info}</div>
          <span class="league-teams-count">${l.teams} Teams</span>
        </div>`).join('')}
    </div>
    <br>
    ${sectionTitle('STANDINGS')}
    ${standingsHTML(['NBA_East','NBA_West','EuroLeague','NCAA'])}
    ${footerHTML()}
  </section>`;
}

/* =====================================================
   NBA PAGE
   ===================================================== */
function renderNBA() {
  const nbaPlayers = Store.players.filter(p => p.league === 'NBA');
  return `<section class="standings-section" style="padding-top:60px;">
    ${sectionTitle('NBA')}
    <p style="color:var(--color-muted);margin-bottom:28px;">National Basketball Association — 2024-25 Season</p>
    ${standingsHTML(['NBA_East','NBA_West'])}
    <br>
    ${sectionTitle('NBA PLAYERS')}
    <div class="table-wrap">
      ${playersTable(nbaPlayers)}
    </div>
    <br>
    ${sectionTitle('LATEST NBA NEWS')}
    <div class="news-grid">
      ${Store.news.filter(n=>['NBA','Records','Awards','Playoffs'].includes(n.category)).slice(0,3).map((n,i) => `
        <div class="news-card" data-nid="${n.id}" style="animation-delay:${i*0.1}s">
          <div class="news-meta"><span class="badge badge-orange">${n.category}</span> ${n.date}</div>
          <div class="news-title">${n.title}</div>
          <div class="news-excerpt">${n.excerpt}</div>
          <span class="news-read-more">Read More →</span>
        </div>`).join('')}
    </div>
    ${footerHTML()}
  </section>`;
}

/* =====================================================
   EUROLEAGUE PAGE
   ===================================================== */
function renderEuroLeague() {
  const euroPlayers = Store.players.filter(p => p.league === 'EuroLeague');
  return `<section class="standings-section" style="padding-top:60px;">
    ${sectionTitle('EUROLEAGUE')}
    <p style="color:var(--color-muted);margin-bottom:28px;">Turkish Airlines EuroLeague — 2024-25 Season</p>
    ${standingsHTML(['EuroLeague'])}
    <br>
    ${sectionTitle('EUROLEAGUE PLAYERS')}
    <div class="table-wrap">
      ${playersTable(euroPlayers)}
    </div>
    ${footerHTML()}
  </section>`;
}

/* =====================================================
   NCAA PAGE
   ===================================================== */
function renderNCAA() {
  const ncaaPlayers = Store.players.filter(p => p.league === 'NCAA');
  return `<section class="standings-section" style="padding-top:60px;">
    ${sectionTitle('NCAA')}
    <p style="color:var(--color-muted);margin-bottom:28px;">National Collegiate Athletic Association — 2024-25 Season</p>
    ${standingsHTML(['NCAA'])}
    <br>
    ${sectionTitle('NCAA PLAYERS')}
    <div class="table-wrap">
      ${playersTable(ncaaPlayers)}
    </div>
    ${footerHTML()}
  </section>`;
}

/* =====================================================
   STANDINGS COMPONENT
   ===================================================== */
function standingsHTML(keys) {
  const labels = { NBA_East:'NBA Eastern Conference', NBA_West:'NBA Western Conference', EuroLeague:'EuroLeague', NCAA:'NCAA Top 5' };
  return `<div class="standings-tabs" id="standingsTabs">
    ${keys.map(k => `<button class="tab-btn ${k===standingsTab?'active':''}" data-tab="${k}">${labels[k]||k}</button>`).join('')}
  </div>
  <div id="standingsBody" class="table-wrap">
    ${standingsTableHTML(standingsTab)}
  </div>`;
}
function standingsTableHTML(key) {
  const rows = Store.standings[key] || [];
  return `<table class="data-table">
    <thead><tr>
      <th>#</th><th>Team</th>
      <th>W</th><th>L</th><th>PCT</th><th>Streak</th>
    </tr></thead>
    <tbody>
      ${rows.map(r => `<tr>
        <td class="rank">${r.pos}</td>
        <td><strong>${r.team}</strong></td>
        <td>${r.w}</td><td>${r.l}</td><td>${r.pct}</td>
        <td><span class="badge ${r.streak.startsWith('W')?'badge-green':'badge-orange'}">${r.streak}</span></td>
      </tr>`).join('')}
    </tbody>
  </table>`;
}
function initStandings() {
  document.addEventListener('click', e => {
    const btn = e.target.closest('.tab-btn[data-tab]');
    if (!btn) return;
    standingsTab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === standingsTab));
    const body = document.getElementById('standingsBody');
    if (body) body.innerHTML = standingsTableHTML(standingsTab);
  });
}

/* =====================================================
   PLAYERS TABLE
   ===================================================== */
function playersTable(players) {
  const sorted = [...players].sort((a,b) => {
    const v = currentSort.dir === 'desc' ? b[currentSort.key] - a[currentSort.key] : a[currentSort.key] - b[currentSort.key];
    return v;
  });
  return `<table class="data-table" id="playersTable">
    <thead><tr>
      <th class="rank">#</th>
      <th>Player</th>
      <th data-sort="pts">PTS ${currentSort.key==='pts'?(currentSort.dir==='desc'?'▼':'▲'):''}</th>
      <th data-sort="reb">REB ${currentSort.key==='reb'?(currentSort.dir==='desc'?'▼':'▲'):''}</th>
      <th data-sort="ast">AST ${currentSort.key==='ast'?(currentSort.dir==='desc'?'▼':'▲'):''}</th>
      <th data-sort="blk">BLK ${currentSort.key==='blk'?(currentSort.dir==='desc'?'▼':'▲'):''}</th>
      <th data-sort="stl">STL ${currentSort.key==='stl'?(currentSort.dir==='desc'?'▼':'▲'):''}</th>
      <th data-sort="fg">FG%</th>
      <th data-sort="tp">3P%</th>
      <th>League</th>
    </tr></thead>
    <tbody>
      ${sorted.map((p,i) => `<tr>
        <td class="rank">${i+1}</td>
        <td class="player-name" data-tooltip="Click for full stats" style="cursor:pointer;" onclick="openPlayerModal(${p.id})">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(p.name)}" alt="${p.name}" />
          <span>${p.name}</span>
        </td>
        <td style="color:var(--color-orange);font-weight:700;font-family:var(--font-heading);font-size:16px;">${p.pts}</td>
        <td>${p.reb}</td><td>${p.ast}</td><td>${p.blk}</td><td>${p.stl}</td>
        <td>${p.fg}%</td><td>${p.tp}%</td>
        <td><span class="badge badge-blue">${p.league}</span></td>
      </tr>`).join('')}
    </tbody>
  </table>`;
}

/* =====================================================
   PLAYOFFS
   ===================================================== */
function renderPlayoffs() {
  return `<section class="playoffs-section">
    ${sectionTitle('2025 PLAYOFFS')}
    <p style="color:var(--color-muted);margin-bottom:28px;">NBA Playoff Bracket — Live Series</p>
    <div class="bracket-grid">
      ${Store.playoffs.map((m,i) => {
        const w1 = m.s1 > m.s2, w2 = m.s2 > m.s1;
        return `<div class="bracket-card" style="animation-delay:${i*0.1}s">
          <div class="bracket-header">${m.round}</div>
          <div class="bracket-matchup">
            <div class="bracket-team ${w1?'winner':'loser'}">
              <span>${m.t1}</span>
              <span class="bracket-score">${m.s1}</span>
            </div>
            <div class="bracket-team ${w2?'winner':'loser'}">
              <span>${m.t2}</span>
              <span class="bracket-score">${m.s2}</span>
            </div>
          </div>
        </div>`;
      }).join('')}
    </div>
    ${footerHTML()}
  </section>`;
}

/* =====================================================
   RECORDS
   ===================================================== */
function renderRecords() {
  return `<section class="records-section">
    ${sectionTitle('ALL-TIME RECORDS')}
    <p style="color:var(--color-muted);margin-bottom:8px;">The greatest individual and team achievements in basketball history.</p>
    <div class="records-grid">
      ${Store.records.map((r,i) => `
        <div class="record-card" style="animation-delay:${i*0.08}s" data-tooltip="${r.holder}">
          <div class="record-val">${r.val}</div>
          <div class="record-holder">${r.holder}</div>
          <div class="record-desc">${r.desc}</div>
        </div>`).join('')}
    </div>
    ${footerHTML()}
  </section>`;
}

/* =====================================================
   RISING STARS
   ===================================================== */
function renderRisingStars() {
  return `<section class="rising-section">
    ${sectionTitle('RISING STARS')}
    <p style="color:var(--color-muted);margin-bottom:28px;">The next generation of basketball superstars.</p>
    <div class="rising-grid">
      ${Store.risingStars.map((p,i) => `
        <div class="rising-card" data-pid="${p.id}" style="animation-delay:${i*0.09}s">
          <div class="rising-rank">★ #${i+1} PROSPECT</div>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(p.name)}" alt="${p.name}" />
          <div class="rising-name">${p.name}</div>
          <div class="rising-team">${p.team}</div>
          <div class="rising-stat">${p.pts} PPG</div>
          <span class="badge badge-orange" style="margin-top:8px;">${p.note}</span>
        </div>`).join('')}
    </div>
    ${footerHTML()}
  </section>`;
}

/* =====================================================
   STATISTICS
   ===================================================== */
function renderStatistics() {
  return `<section class="stats-section">
    ${sectionTitle('FULL STATISTICS')}
    <div class="stats-filter">
      <input type="text" id="statsSearch" placeholder="Search player..." />
      <select id="statsLeague">
        <option value="">All Leagues</option>
        <option value="NBA">NBA</option>
        <option value="EuroLeague">EuroLeague</option>
        <option value="NCAA">NCAA</option>
      </select>
      <select id="statsSort">
        <option value="pts">Sort by PTS</option>
        <option value="reb">Sort by REB</option>
        <option value="ast">Sort by AST</option>
        <option value="blk">Sort by BLK</option>
        <option value="stl">Sort by STL</option>
      </select>
    </div>
    <div class="table-wrap" id="statsTableWrap">
      ${playersTable(Store.players)}
    </div>
    ${footerHTML()}
  </section>`;
}
function initStats() {
  const search = document.getElementById('statsSearch');
  const leagueSel = document.getElementById('statsLeague');
  const sortSel = document.getElementById('statsSort');
  function refreshTable() {
    const q = search.value.toLowerCase();
    const lg = leagueSel.value;
    const sk = sortSel.value;
    currentSort = { key: sk, dir: 'desc' };
    let filtered = Store.players.filter(p => {
      return (!q || p.name.toLowerCase().includes(q) || p.team.toLowerCase().includes(q))
          && (!lg || p.league === lg);
    });
    document.getElementById('statsTableWrap').innerHTML = playersTable(filtered);
    // re-bind sort
    document.querySelectorAll('#playersTable th[data-sort]').forEach(th => {
      th.addEventListener('click', () => {
        const k = th.dataset.sort;
        if (currentSort.key === k) currentSort.dir = currentSort.dir === 'desc' ? 'asc' : 'desc';
        else { currentSort.key = k; currentSort.dir = 'desc'; }
        refreshTable();
      });
    });
    document.querySelectorAll('#playersTable .player-name').forEach(td => {
      td.addEventListener('click', () => {
        const pid = parseInt(td.closest('tr').querySelector('[onclick]').getAttribute('onclick').match(/\d+/)?.[0]);
        if (pid) openPlayerModal(pid);
      });
    });
  }
  search.addEventListener('input', refreshTable);
  leagueSel.addEventListener('change', refreshTable);
  sortSel.addEventListener('change', refreshTable);
  // Bind sort on initial table
  document.querySelectorAll('#playersTable th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const k = th.dataset.sort;
      if (currentSort.key === k) currentSort.dir = currentSort.dir === 'desc' ? 'asc' : 'desc';
      else { currentSort.key = k; currentSort.dir = 'desc'; }
      currentSort.key = k;
      sortSel.value = k;
      refreshTable();
    });
  });
}

/* =====================================================
   ABOUT PAGE
   ===================================================== */
function renderAbout() {
  return `<section class="about-section">
    <div class="about-grid">
      <div>
        ${sectionTitle('ABOUT HOOPZONE')}
        <p style="color:var(--color-muted);line-height:1.8;margin-bottom:20px;">
          HoopZone is your premier basketball data platform covering the NBA, EuroLeague, NCAA, and more.
          We aggregate real-time scores, player statistics, league standings, and breaking news — all in one place.
        </p>
        <div style="display:flex;flex-direction:column;gap:14px;">
          ${[
            ['🏀','Coverage','NBA, EuroLeague, NCAA, NBL & more'],
            ['📊','Statistics','Real-time PTS, REB, AST, BLK, STL, FG%, 3P%'],
            ['🏆','Records','Historical all-time records and milestones'],
            ['📰','News','Breaking trades, drafts, and playoff races'],
          ].map(([icon,title,desc]) => `
            <div class="card" style="display:flex;gap:14px;align-items:flex-start;">
              <span style="font-size:24px;">${icon}</span>
              <div>
                <div style="font-family:var(--font-heading);font-weight:700;font-size:15px;">${title}</div>
                <div style="font-size:13px;color:var(--color-muted);">${desc}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>
      <div>
        ${sectionTitle('CONTACT US')}
        <p style="color:var(--color-muted);margin-bottom:20px;">Have a question or want to contribute? Reach out to the HoopZone team.</p>
        <div id="contactSuccess" class="form-success">✅ Message sent! We'll get back to you soon.</div>
        <div class="contact-form" id="contactForm">
          <input type="text" id="cfName" placeholder="Your Name" />
          <input type="email" id="cfEmail" placeholder="Email Address" />
          <input type="text" id="cfSubject" placeholder="Subject" />
          <textarea id="cfMsg" placeholder="Your message..."></textarea>
          <button class="btn btn-primary" id="cfSubmit" style="width:fit-content;">Send Message</button>
        </div>
      </div>
    </div>
    ${footerHTML()}
  </section>`;
}
function initAbout() {
  document.getElementById('cfSubmit').addEventListener('click', () => {
    const name = document.getElementById('cfName').value.trim();
    const email = document.getElementById('cfEmail').value.trim();
    if (!name || !email) return;
    document.getElementById('contactForm').style.display = 'none';
    document.getElementById('contactSuccess').style.display = 'block';
  });
}

/* =====================================================
   ADMIN PANEL
   ===================================================== */
function renderAdmin() {
  if (!adminLoggedIn) {
    return `<div class="admin-login">
      <div class="login-box">
        <div class="login-title">Admin Panel</div>
        <div class="login-sub">Sign in to manage HoopZone content</div>
        <div class="login-form">
          <input type="text" id="loginUser" placeholder="Username" />
          <input type="password" id="loginPass" placeholder="Password" />
          <div id="loginErr" class="login-err">Invalid credentials. Try admin / admin123</div>
          <button class="btn btn-primary" id="loginBtn">Sign In</button>
        </div>
      </div>
    </div>`;
  }
  return `<div class="admin-layout">
    <aside class="admin-sidebar" id="adminSidebar">
      ${[
        ['📊','dashboard','Dashboard'],
        ['👤','players','Players'],
        ['📰','news','News'],
        ['🏆','leagues','Leagues'],
      ].map(([icon,tab,label]) => `
        <div class="sidebar-item ${adminTab===tab?'active':''}" data-admin-tab="${tab}">
          <span class="sidebar-icon">${icon}</span>
          <span class="sidebar-label">${label}</span>
        </div>`).join('')}
      <div class="sidebar-item" id="adminLogout" style="margin-top:auto;">
        <span class="sidebar-icon">🚪</span>
        <span class="sidebar-label">Logout</span>
      </div>
    </aside>
    <main class="admin-main" id="adminContent">
      ${renderAdminTab(adminTab)}
    </main>
  </div>`;
}

function renderAdminTab(tab) {
  switch(tab) {
    case 'dashboard': return adminDashboard();
    case 'players':   return adminPlayers();
    case 'news':      return adminNews();
    case 'leagues':   return adminLeagues();
    default:          return adminDashboard();
  }
}

function adminDashboard() {
  return `
    <div class="admin-header">
      <div class="admin-section-title">Dashboard</div>
      <span class="badge badge-green">● Live</span>
    </div>
    <div class="dash-stats">
      <div class="dash-stat"><div class="dash-stat-num">${Store.players.length}</div><div class="dash-stat-label">Players</div></div>
      <div class="dash-stat"><div class="dash-stat-num">${Store.news.length}</div><div class="dash-stat-label">News Articles</div></div>
      <div class="dash-stat"><div class="dash-stat-num">4</div><div class="dash-stat-label">Leagues</div></div>
      <div class="dash-stat"><div class="dash-stat-num">${Store.playoffs.length}</div><div class="dash-stat-label">Playoff Series</div></div>
    </div>
    <h3 style="font-family:var(--font-heading);font-weight:700;font-size:18px;margin-bottom:14px;letter-spacing:1px;">RECENT NEWS</h3>
    <div class="admin-news-list">
      ${Store.news.slice(0,4).map(n => `
        <div class="admin-news-row">
          <div class="admin-news-info">
            <div class="admin-news-title">${n.title}</div>
            <div class="admin-news-meta">${n.category} · ${n.date}</div>
          </div>
          <span class="badge badge-orange">${n.category}</span>
        </div>`).join('')}
    </div>
    <br>
    <h3 style="font-family:var(--font-heading);font-weight:700;font-size:18px;margin-bottom:14px;letter-spacing:1px;">TOP SCORERS CHART</h3>
    <div class="chart-bars">
      ${[...Store.players].sort((a,b)=>b.pts-a.pts).slice(0,5).map((p,i) => {
        const pct = (p.pts/40*100).toFixed(1);
        return `<div class="chart-bar-row">
          <div class="chart-bar-name">${p.name}</div>
          <div class="chart-bar-track"><div class="chart-bar-fill" style="width:${pct}%;animation-delay:${i*0.08}s;">${p.pts}</div></div>
          <div class="chart-bar-val">${p.pts}</div>
        </div>`;
      }).join('')}
    </div>`;
}

function adminPlayers() {
  return `
    <div class="admin-header">
      <div class="admin-section-title">Players</div>
      <button class="btn btn-primary btn-sm" id="addPlayerBtn">+ Add Player</button>
    </div>
    <div class="admin-player-list" id="adminPlayerList">
      ${Store.players.map((p,i) => adminPlayerRow(p, i+1)).join('')}
    </div>`;
}
function adminPlayerRow(p, rank) {
  return `<div class="admin-player-row" data-pid="${p.id}">
    <div class="admin-player-rank">${rank}</div>
    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(p.name)}" alt="${p.name}" />
    <div class="admin-player-info">
      <div class="admin-player-name">${p.name}</div>
      <div class="admin-player-team">${p.team} · <span class="badge badge-blue">${p.league}</span></div>
    </div>
    <div class="admin-player-stats">
      <span><b>${p.pts}</b>PTS</span>
      <span><b>${p.reb}</b>REB</span>
      <span><b>${p.ast}</b>AST</span>
    </div>
    <div class="admin-player-actions">
      <button class="btn btn-secondary btn-sm edit-player-btn" data-pid="${p.id}" data-tooltip="Edit player">✏️</button>
      <button class="btn btn-danger btn-sm delete-player-btn" data-pid="${p.id}" data-tooltip="Delete player">🗑</button>
    </div>
  </div>`;
}

function adminNews() {
  return `
    <div class="admin-header">
      <div class="admin-section-title">News</div>
      <button class="btn btn-primary btn-sm" id="addNewsBtn">+ Add Article</button>
    </div>
    <div class="admin-news-list" id="adminNewsList">
      ${Store.news.map(n => adminNewsRow(n)).join('')}
    </div>`;
}
function adminNewsRow(n) {
  return `<div class="admin-news-row" data-nid="${n.id}">
    <div class="admin-news-info">
      <div class="admin-news-title">${n.title}</div>
      <div class="admin-news-meta">${n.category} · ${n.date}</div>
    </div>
    <div class="admin-news-actions">
      <button class="btn btn-secondary btn-sm edit-news-btn" data-nid="${n.id}" data-tooltip="Edit article">✏️</button>
      <button class="btn btn-danger btn-sm delete-news-btn" data-nid="${n.id}" data-tooltip="Delete article">🗑</button>
    </div>
  </div>`;
}

function adminLeagues() {
  const leagueKeys = ['NBA_East','NBA_West','EuroLeague','NCAA'];
  const labels = { NBA_East:'NBA Eastern Conference', NBA_West:'NBA Western Conference', EuroLeague:'EuroLeague', NCAA:'NCAA' };
  return `
    <div class="admin-header">
      <div class="admin-section-title">Leagues & Standings</div>
      <span style="font-size:12px;color:var(--color-muted);">Click any cell to edit inline</span>
    </div>
    ${leagueKeys.map(key => `
      <h3 style="font-family:var(--font-heading);font-weight:700;font-size:16px;letter-spacing:1px;margin-bottom:12px;color:var(--color-orange);">${labels[key]}</h3>
      <div class="table-wrap" style="margin-bottom:28px;">
        <table class="data-table">
          <thead><tr><th>#</th><th>Team</th><th>W</th><th>L</th><th>PCT</th><th>Streak</th></tr></thead>
          <tbody>
            ${Store.standings[key].map(r => `<tr>
              <td class="rank">${r.pos}</td>
              <td><strong contenteditable="true" class="editable" data-league="${key}" data-pos="${r.pos}" data-field="team">${r.team}</strong></td>
              <td contenteditable="true" class="editable" data-league="${key}" data-pos="${r.pos}" data-field="w">${r.w}</td>
              <td contenteditable="true" class="editable" data-league="${key}" data-pos="${r.pos}" data-field="l">${r.l}</td>
              <td contenteditable="true" class="editable" data-league="${key}" data-pos="${r.pos}" data-field="pct">${r.pct}</td>
              <td contenteditable="true" class="editable" data-league="${key}" data-pos="${r.pos}" data-field="streak">${r.streak}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>`).join('')}`;
}

function initAdmin() {
  if (!adminLoggedIn) {
    document.getElementById('loginBtn').addEventListener('click', () => {
      const u = document.getElementById('loginUser').value;
      const p = document.getElementById('loginPass').value;
      if (u === 'admin' && p === 'admin123') {
        adminLoggedIn = true;
        navigate('/admin');
      } else {
        document.getElementById('loginErr').style.display = 'block';
      }
    });
    document.getElementById('loginPass').addEventListener('keydown', e => {
      if (e.key === 'Enter') document.getElementById('loginBtn').click();
    });
    return;
  }

  // Sidebar navigation
  document.querySelectorAll('[data-admin-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      adminTab = btn.dataset.adminTab;
      document.querySelectorAll('[data-admin-tab]').forEach(b => b.classList.toggle('active', b.dataset.adminTab === adminTab));
      document.getElementById('adminContent').innerHTML = renderAdminTab(adminTab);
      bindAdminTabEvents();
    });
  });

  document.getElementById('adminLogout').addEventListener('click', () => {
    adminLoggedIn = false;
    adminTab = 'dashboard';
    navigate('/admin');
  });

  bindAdminTabEvents();
}

function bindAdminTabEvents() {
  // Inline editable
  document.querySelectorAll('.editable').forEach(el => {
    el.addEventListener('blur', () => {
      const { league, pos, field } = el.dataset;
      if (league && pos && field) {
        const row = Store.standings[league].find(r => r.pos == pos);
        if (row) row[field] = el.textContent.trim();
      }
    });
  });

  // Player actions
  const addPlayerBtn = document.getElementById('addPlayerBtn');
  if (addPlayerBtn) {
    addPlayerBtn.addEventListener('click', () => openPlayerForm(null));
  }
  document.querySelectorAll('.edit-player-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = Store.players.find(x => x.id == btn.dataset.pid);
      if (p) openPlayerForm(p);
    });
  });
  document.querySelectorAll('.delete-player-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm('Delete this player?')) {
        Store.players = Store.players.filter(x => x.id != btn.dataset.pid);
        document.getElementById('adminContent').innerHTML = renderAdminTab('players');
        bindAdminTabEvents();
      }
    });
  });

  // News actions
  const addNewsBtn = document.getElementById('addNewsBtn');
  if (addNewsBtn) {
    addNewsBtn.addEventListener('click', () => openNewsForm(null));
  }
  document.querySelectorAll('.edit-news-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const n = Store.news.find(x => x.id == btn.dataset.nid);
      if (n) openNewsForm(n);
    });
  });
  document.querySelectorAll('.delete-news-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm('Delete this article?')) {
        Store.news = Store.news.filter(x => x.id != btn.dataset.nid);
        document.getElementById('adminContent').innerHTML = renderAdminTab('news');
        bindAdminTabEvents();
      }
    });
  });
}

/* Player Form */
function openPlayerForm(player) {
  const isEdit = !!player;
  openModal(`
    <h2 style="font-family:var(--font-heading);font-weight:900;font-size:24px;margin-bottom:20px;">
      ${isEdit ? 'Edit Player' : 'Add New Player'}
    </h2>
    <div class="form-row"><label>Full Name</label><input id="fpName" value="${isEdit?player.name:''}" placeholder="Player Name" /></div>
    <div class="form-2col">
      <div class="form-row"><label>Team</label><input id="fpTeam" value="${isEdit?player.team:''}" placeholder="Team" /></div>
      <div class="form-row"><label>League</label>
        <select id="fpLeague">
          ${['NBA','EuroLeague','NCAA','NBL'].map(l=>`<option value="${l}" ${isEdit&&player.league===l?'selected':''}>${l}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="form-2col">
      <div class="form-row"><label>Position</label>
        <select id="fpPos">
          ${['PG','SG','SF','PF','C'].map(p=>`<option value="${p}" ${isEdit&&player.pos===p?'selected':''}>${p}</option>`).join('')}
        </select>
      </div>
      <div class="form-row"><label>PTS</label><input id="fpPts" type="number" step="0.1" value="${isEdit?player.pts:''}" placeholder="PPG" /></div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
      <div class="form-row"><label>REB</label><input id="fpReb" type="number" step="0.1" value="${isEdit?player.reb:''}" /></div>
      <div class="form-row"><label>AST</label><input id="fpAst" type="number" step="0.1" value="${isEdit?player.ast:''}" /></div>
      <div class="form-row"><label>BLK</label><input id="fpBlk" type="number" step="0.1" value="${isEdit?player.blk:''}" /></div>
      <div class="form-row"><label>STL</label><input id="fpStl" type="number" step="0.1" value="${isEdit?player.stl:''}" /></div>
      <div class="form-row"><label>FG%</label><input id="fpFg" type="number" step="0.1" value="${isEdit?player.fg:''}" /></div>
      <div class="form-row"><label>3P%</label><input id="fpTp" type="number" step="0.1" value="${isEdit?player.tp:''}" /></div>
    </div>
    <button class="btn btn-primary" id="savePlayerBtn" style="margin-top:10px;">
      ${isEdit?'Save Changes':'Add Player'}
    </button>
  `);
  document.getElementById('savePlayerBtn').addEventListener('click', () => {
    const name = document.getElementById('fpName').value.trim();
    if (!name) return;
    const data = {
      name, team: document.getElementById('fpTeam').value.trim(),
      league: document.getElementById('fpLeague').value,
      pos: document.getElementById('fpPos').value,
      pts: parseFloat(document.getElementById('fpPts').value)||0,
      reb: parseFloat(document.getElementById('fpReb').value)||0,
      ast: parseFloat(document.getElementById('fpAst').value)||0,
      blk: parseFloat(document.getElementById('fpBlk').value)||0,
      stl: parseFloat(document.getElementById('fpStl').value)||0,
      fg:  parseFloat(document.getElementById('fpFg').value)||0,
      tp:  parseFloat(document.getElementById('fpTp').value)||0,
    };
    if (isEdit) {
      Object.assign(player, data);
    } else {
      const newId = Math.max(...Store.players.map(p=>p.id)) + 1;
      Store.players.push({ id: newId, ...data });
    }
    closeModal();
    document.getElementById('adminContent').innerHTML = renderAdminTab('players');
    bindAdminTabEvents();
  });
}

/* News Form */
function openNewsForm(article) {
  const isEdit = !!article;
  const today = new Date().toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
  openModal(`
    <h2 style="font-family:var(--font-heading);font-weight:900;font-size:24px;margin-bottom:20px;">
      ${isEdit?'Edit Article':'New Article'}
    </h2>
    <div class="form-row"><label>Title</label><input id="fnTitle" value="${isEdit?article.title:''}" placeholder="Article title" /></div>
    <div class="form-2col">
      <div class="form-row"><label>Category</label>
        <select id="fnCat">
          ${['NBA','EuroLeague','NCAA','Playoffs','Draft','Awards','Records','Trade'].map(c=>`
            <option value="${c}" ${isEdit&&article.category===c?'selected':''}>${c}</option>`).join('')}
        </select>
      </div>
      <div class="form-row"><label>Date</label><input id="fnDate" value="${isEdit?article.date:today}" /></div>
    </div>
    <div class="form-row"><label>Excerpt</label><textarea id="fnExcerpt" style="min-height:100px;">${isEdit?article.excerpt:''}</textarea></div>
    <button class="btn btn-primary" id="saveNewsBtn" style="margin-top:10px;">
      ${isEdit?'Save Changes':'Publish Article'}
    </button>
  `);
  document.getElementById('saveNewsBtn').addEventListener('click', () => {
    const title = document.getElementById('fnTitle').value.trim();
    if (!title) return;
    const data = {
      title,
      category: document.getElementById('fnCat').value,
      date: document.getElementById('fnDate').value,
      excerpt: document.getElementById('fnExcerpt').value.trim(),
    };
    if (isEdit) {
      Object.assign(article, data);
    } else {
      const newId = Math.max(...Store.news.map(n=>n.id)) + 1;
      Store.news.push({ id: newId, ...data });
    }
    closeModal();
    document.getElementById('adminContent').innerHTML = renderAdminTab('news');
    bindAdminTabEvents();
  });
}

/* =====================================================
   FOOTER
   ===================================================== */
function footerHTML() {
  return `<footer class="site-footer">
    <div class="footer-logo">HOOP<span style="color:var(--color-orange);">ZONE</span></div>
    <div class="footer-links">
      <a href="/" data-page="home">Home</a>
      <a href="/nba" data-page="nba">NBA</a>
      <a href="/statistics" data-page="statistics">Stats</a>
      <a href="/about" data-page="about">About</a>
    </div>
    <div class="footer-copy">© 2025 HoopZone. All rights reserved.</div>
  </footer>`;
}

/* Make openPlayerModal globally accessible (used in inline onclick) */
window.openPlayerModal = openPlayerModal;
