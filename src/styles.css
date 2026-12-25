@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;1,500;1,600&display=swap');

:root {
  font-family: 'DM Sans', sans-serif;
  color: #40392f;
  background: #f8f5ef;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  --bg: #f8f5ef;
  --surface: #fffefa;
  --surface-soft: #f3eee5;
  --ink: #40392f;
  --muted: #81786c;
  --line: #e8e0d4;
  --accent: #8a7050;
  --accent-dark: #70583d;
  --accent-soft: #eee5d8;
  --danger: #a34d43;
  --shadow: 0 12px 34px rgba(70, 54, 34, .07);
}
* { box-sizing: border-box; }
body { margin: 0; min-width: 320px; min-height: 100vh; background: var(--bg); }
button, input, textarea, select { font: inherit; }
button { cursor: pointer; }
button:disabled { cursor: not-allowed; opacity: .48; }
input, textarea, select { color: #40392f; }
::placeholder { color: #9a9185; opacity: 1; }
.app { min-height: 100vh; background: var(--bg); color: var(--ink); }
.theme-sage { --bg:#f2f6f0; --surface:#fffefa; --surface-soft:#e8efe6; --line:#dce6da; --accent:#647c66; --accent-dark:#4e6650; --accent-soft:#e2ebe0; }
.theme-lavender { --bg:#f6f3fa; --surface:#fffefe; --surface-soft:#eee8f5; --line:#e5dced; --accent:#82709b; --accent-dark:#68567f; --accent-soft:#eee7f5; }
.theme-rose { --bg:#faf3f2; --surface:#fffdfc; --surface-soft:#f4e9e7; --line:#edddda; --accent:#a47778; --accent-dark:#855d5e; --accent-soft:#f2e5e3; }

/* Authentication */
.auth-shell { min-height:100vh; display:grid; grid-template-columns:minmax(300px, .92fr) 1.08fr; background:#fbf9f5; }
.auth-art { position:relative; overflow:hidden; display:flex; flex-direction:column; justify-content:space-between; padding:42px clamp(28px,6vw,86px); color:#fffaf1; background:#76634c; min-height:100vh; }
.brand { display:flex; align-items:center; gap:11px; font-weight:700; letter-spacing:-.4px; font-size:19px; }
.brand-mark { display:grid; place-items:center; width:34px; height:34px; border-radius:11px; background:#e8d9c4; color:#594833; font-family:'Playfair Display',serif; font-size:22px; }
.art-copy { position:relative; z-index:1; max-width:470px; margin:55px 0; }
.eyebrow { display:block; color:var(--accent); font-size:10px; font-weight:700; letter-spacing:1.65px; line-height:1.5; }
.auth-art .eyebrow { color:#e6d7c2; }
.art-copy h1 { margin:18px 0; font:500 clamp(38px,5vw,65px)/1.13 'Playfair Display',serif; letter-spacing:-1.5px; }
.art-copy h1 em { color:#ead9bd; }
.art-copy p { max-width:390px; color:#f0e8dc; font-size:14px; line-height:1.9; }
.art-note { display:flex; align-items:center; gap:9px; color:#f0e6d8; font-size:12px; }
.art-orbit { position:absolute; border:1px solid rgba(255,255,255,.13); border-radius:50%; pointer-events:none; }
.orbit-one { width:420px; height:420px; right:-180px; top:17%; }
.orbit-two { width:290px; height:290px; right:-110px; top:25%; }
.auth-panel { display:grid; place-items:center; padding:38px 24px; }
.auth-card { width:min(100%,430px); display:flex; flex-direction:column; gap:15px; }
.auth-card h2 { margin:0; font:500 34px/1.2 'Playfair Display',serif; color:#40392f; }
.muted { color:var(--muted); }
.auth-card > .muted { margin:-7px 0 5px; font-size:13px; }
label { display:flex; flex-direction:column; gap:7px; color:#51483c; font-size:12px; font-weight:600; }
input, textarea, select { width:100%; border:1px solid #e4dccf; border-radius:10px; padding:12px 13px; outline:none; background:#fffefa; color:#40392f; font-size:13px; transition:border .2s, box-shadow .2s; }
input:focus, textarea:focus, select:focus { border-color:#a58a67; box-shadow:0 0 0 3px rgba(138,112,80,.12); }
textarea { min-height:100px; resize:vertical; }
.form-error { margin:0; padding:10px 12px; border-radius:9px; background:#f8e9e6; color:#963f36; font-size:12px; }
.switch-auth { text-align:center; color:#756c61; font-size:12px; }
.switch-auth button { border:0; background:none; color:var(--accent-dark); font-weight:700; padding:0 3px; }
.auth-foot { text-align:center; color:#8a8175; font-size:10px; border-top:1px solid #eee7dc; padding-top:15px; }

/* Main layout */
.sidebar { position:fixed; inset:0 auto 0 0; z-index:20; width:250px; display:flex; flex-direction:column; padding:27px 18px 18px; background:#fffefa; border-right:1px solid var(--line); }
.side-brand { padding:0 8px 28px; color:#40392f; }
.workspace-pill { display:flex; align-items:center; gap:10px; padding:11px; margin-bottom:25px; border:1px solid var(--line); border-radius:12px; background:#faf7f1; }
.workspace-pill > div:nth-child(2) { min-width:0; flex:1; display:flex; flex-direction:column; gap:3px; }
.workspace-pill b { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:12px; }
.workspace-pill small { color:var(--muted); font-size:10px; }
.avatar { flex:none; display:grid; place-items:center; width:34px; height:34px; border-radius:50%; background:#e8ddcb; color:#67543d; font-weight:700; font-size:13px; }
.sidebar nav { display:flex; flex-direction:column; gap:4px; }
.nav-caption { margin:0 9px 7px; color:#a1988c; font-size:9px; font-weight:700; letter-spacing:1.5px; }
.nav-caption.second { margin-top:22px; }
.nav-button { position:relative; display:flex; align-items:center; gap:12px; width:100%; border:0; border-radius:9px; padding:11px 12px; background:transparent; color:#756d62; text-align:left; font-size:12px; font-weight:500; }
.nav-button:hover { background:#f7f2e9; color:#514332; }
.nav-button.active { background:#eee6d9; color:#604c34; font-weight:700; }
.nav-button.active i { position:absolute; right:9px; width:5px; height:5px; border-radius:50%; background:#987b55; }
.sidebar-bottom { margin-top:auto; }
.quote-box { padding:14px; border-radius:12px; background:#f4eee4; color:#8a7050; }
.quote-box p { margin:7px 0 0; color:#756653; font:italic 13px/1.5 'Playfair Display',serif; }
.logout { margin-top:12px; color:#8c6259; }
.main-area { min-height:100vh; margin-left:250px; }
.topbar { position:sticky; top:0; z-index:10; height:70px; display:flex; align-items:center; justify-content:space-between; gap:16px; padding:0 clamp(22px,4vw,54px); background:rgba(248,245,239,.92); border-bottom:1px solid rgba(232,224,212,.8); backdrop-filter:blur(14px); }
.breadcrumbs { color:#93897c; font-size:11px; }
.breadcrumbs span { margin:0 9px; color:#c1b7a9; }
.breadcrumbs b { color:#51483c; font-weight:600; }
.top-actions { display:flex; align-items:center; gap:17px; }
.date-chip { display:flex; align-items:center; gap:7px; color:#817668; font-size:10px; }
.small-avatar { width:31px; height:31px; font-size:12px; }
.page-content { width:min(100%,1300px); margin:0 auto; padding:42px clamp(22px,4vw,54px) 60px; }
.mobile-menu, .mobile-close { display:none !important; }
.scrim { display:none; }
.page-heading { margin-bottom:26px; }
.page-heading h1, .welcome-row h1 { margin:7px 0 8px; color:#40392f; font:500 clamp(29px,3vw,38px)/1.2 'Playfair Display',serif; letter-spacing:-.6px; }
.page-heading p, .welcome-row p { margin:0; color:#82796d; font-size:12px; line-height:1.7; }
.primary-btn, .secondary-btn, .hero-btn { display:inline-flex; align-items:center; justify-content:center; gap:8px; min-height:41px; padding:0 16px; border-radius:9px; font-size:11px; font-weight:700; transition:transform .18s, background .18s; }
.primary-btn { border:1px solid var(--accent-dark); background:var(--accent-dark); color:#fffdf8; }
.primary-btn:hover { background:#594832; transform:translateY(-1px); }
.secondary-btn { border:1px solid #e2d9cc; background:#fffefa; color:#655846; }
.secondary-btn:hover { background:#f4eee5; }
.primary-btn.full { width:100%; }
.icon-btn { display:inline-grid; place-items:center; width:34px; height:34px; border:1px solid transparent; border-radius:8px; background:transparent; color:#82786c; }
.icon-btn:hover { background:#f0e9df; }
.icon-btn.danger, .danger-text { color:var(--danger) !important; }
.text-btn { display:inline-flex; align-items:center; gap:6px; border:0; padding:5px 0; background:transparent; color:var(--accent-dark); font-size:11px; font-weight:700; }
.text-btn:hover { text-decoration:underline; }

/* Dashboard */
.welcome-row { display:flex; justify-content:space-between; align-items:center; gap:18px; margin-bottom:25px; }
.welcome-row h1 { font-size:32px; }
.wave { color:#a7895f; font-size:24px; }
.hero-card { position:relative; overflow:hidden; display:flex; align-items:center; justify-content:space-between; min-height:265px; padding:34px 42px; border-radius:17px; background:#76634c; color:#fffaf1; box-shadow:var(--shadow); }
.hero-card > div:first-child { position:relative; z-index:1; max-width:480px; }
.hero-kicker { display:flex; align-items:center; gap:7px; color:#e9d8bd; font-size:9px; font-weight:700; letter-spacing:1.5px; }
.hero-card h2 { margin:17px 0 10px; font:500 clamp(27px,3vw,39px)/1.2 'Playfair Display',serif; }
.hero-card h2 em { color:#ead9bd; }
.hero-card p { color:#eee4d6; font-size:11px; line-height:1.7; }
.hero-btn { margin-top:12px; border:1px solid rgba(255,255,255,.35); background:#e8d9c4; color:#594833; }
.hero-art { position:relative; width:245px; height:190px; flex:none; }
.sun-disc { position:absolute; width:142px; height:142px; top:4px; right:35px; border-radius:50%; background:#d9c29f; opacity:.9; }
.book-shape { position:absolute; bottom:12px; right:30px; display:flex; gap:5px; transform:rotate(-8deg); }
.book-shape div { width:52px; height:83px; border:2px solid #806a4f; border-radius:5px 10px 8px 5px; background:#f2e5d1; box-shadow:5px 7px 0 rgba(48,38,27,.16); }
.book-shape div:nth-child(2) { background:#c4a985; transform:translateY(-8px); }
.book-shape div:nth-child(3) { background:#eee1ce; transform:translateY(-2px); }
.art-star { position:absolute; color:#f0dfc3; }
.star-a { top:12px; left:20px; font-size:27px; }
.star-b { right:5px; top:80px; font-size:22px; }
.stats-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:15px; margin:18px 0; }
.stat-card, .panel, .note-card { border:1px solid var(--line); border-radius:13px; background:var(--surface); box-shadow:0 4px 15px rgba(70,54,34,.025); }
.stat-card { padding:17px 19px; }
.stat-top { display:flex; justify-content:space-between; align-items:center; color:#847a6e; font-size:10px; }
.stat-top svg { color:#a28a69; }
.stat-card strong { display:block; margin:12px 0 4px; color:#463d31; font:600 27px 'Playfair Display',serif; }
.stat-card small { color:#93897d; font-size:10px; }
.dashboard-columns { display:grid; grid-template-columns:1.5fr 1fr; gap:16px; }
.section-panel, .focus-panel { padding:20px; }
.panel-heading { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px; }
.panel-heading h3, .focus-panel h3 { margin:5px 0 0; color:#4a4034; font:500 21px 'Playfair Display',serif; }
.task-row { display:flex; align-items:center; gap:11px; min-height:54px; padding:9px 12px; border-bottom:1px solid #f0ebe3; }
.task-row:last-child { border-bottom:0; }
.task-row > span { flex:1; min-width:0; color:#51483c; font-size:12px; overflow-wrap:anywhere; }
.task-row > small { color:#9a9084; font-size:10px; }
.task-row .done { color:#a39a8e; text-decoration:line-through; }
.task-row.compact { padding:9px 0; }
.check { flex:none; display:grid; place-items:center; width:19px; height:19px; border:1px solid #cfc3b2; border-radius:6px; background:#fffefa; color:white; }
.check.checked { background:#7b8c70; border-color:#7b8c70; }
.focus-panel { background:#f0e9dd; border-color:#e8dece; }
.focus-icon { display:grid; place-items:center; width:39px; height:39px; margin-bottom:15px; border-radius:11px; background:#e2d4bf; color:#755e40; }
.focus-panel h3 { font-size:25px; }
.focus-panel p { color:#7f7363; font-size:11px; line-height:1.7; }
.empty-inline { padding:20px 0; color:#918779; font-size:11px; }

/* Tasks, calendar, timer, notes, settings */
.add-row { display:flex; gap:10px; margin-bottom:18px; }
.add-row input { flex:1; }
.task-list { padding:5px 15px; }
.empty-state { display:flex; flex-direction:column; align-items:center; gap:9px; padding:42px 15px; text-align:center; color:#9a8d7c; }
.empty-state b { color:#625747; font:500 18px 'Playfair Display',serif; }
.empty-state span { color:#93897d; font-size:11px; }
.timer-card { display:flex; flex-direction:column; align-items:center; gap:20px; padding:45px 20px; border:1px solid var(--line); border-radius:17px; background:var(--surface); }
.timer-ring { display:flex; flex-direction:column; align-items:center; justify-content:center; width:230px; height:230px; border:8px solid #e9dfd0; border-right-color:var(--accent); border-bottom-color:var(--accent); border-radius:50%; background:#fbf8f2; }
.timer-ring span { color:#4a4034; font:500 53px 'Playfair Display',serif; font-variant-numeric:tabular-nums; }
.timer-ring small { margin-top:5px; color:#8a7b68; font-size:9px; letter-spacing:1.3px; }
.timer-controls { display:flex; gap:10px; }
.timer-card > .muted { margin:0; font-size:11px; }
.calendar-panel { padding:22px; }
.calendar-head { display:flex; align-items:center; justify-content:space-between; margin-bottom:20px; }
.calendar-head h2 { color:#4c4236; font:500 23px 'Playfair Display',serif; text-transform:capitalize; }
.calendar-grid { display:grid; grid-template-columns:repeat(7,minmax(0,1fr)); gap:6px; }
.calendar-grid > b { padding:8px 2px; color:#958a7c; text-align:center; font-size:10px; }
.calendar-day { min-height:85px; padding:8px; border:1px solid #eee8df; border-radius:8px; background:#fffefa; }
.calendar-day > span { color:#665b4e; font-size:11px; }
.calendar-day.today { border-color:#a68b66; background:#f6f0e6; }
.calendar-day small { display:block; overflow:hidden; margin-top:6px; padding:3px 4px; border-radius:4px; background:#eee5d8; color:#6e583d; font-size:9px; text-overflow:ellipsis; white-space:nowrap; }
.note-compose { display:flex; flex-direction:column; align-items:flex-end; gap:10px; padding:17px; border:1px solid var(--line); border-radius:13px; background:var(--surface); }
.note-compose textarea { min-height:115px; border-color:#eee8df; }
.notes-grid { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:13px; margin-top:18px; }
.note-card { min-height:145px; padding:17px; }
.note-card p { margin:0 0 18px; color:#5e5448; font-size:12px; line-height:1.8; white-space:pre-wrap; overflow-wrap:anywhere; }
.settings-panel, .ai-panel { padding:22px; margin-bottom:16px; }
.settings-panel h3, .ai-panel h3 { margin:0 0 7px; color:#4a4034; font:500 21px 'Playfair Display',serif; }
.settings-panel > p, .ai-panel p { font-size:11px; line-height:1.8; }
.theme-options { display:flex; flex-wrap:wrap; gap:10px; margin:18px 0; }
.theme-choice { display:flex; align-items:center; gap:8px; padding:9px 12px; border:1px solid var(--line); border-radius:9px; background:#fffefa; color:#5f5549; font-size:11px; }
.theme-choice.chosen { border-color:var(--accent); box-shadow:0 0 0 2px var(--accent-soft); }
.theme-choice span { width:18px; height:18px; border-radius:50%; border:1px solid rgba(0,0,0,.08); }
.settings-note { padding-top:13px; border-top:1px solid var(--line); }
.ai-panel { background:#f4eee4; }

/* Flashcards and quizzes */
.flash-layout { display:grid; grid-template-columns:minmax(0,1.2fr) minmax(270px,.8fr); align-items:start; gap:18px; }
.flash-column, .quiz-list-column { min-width:0; }
.flash-toolbar { display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; }
.flash-toolbar .muted { font-size:10px; }
.subject-pill { padding:6px 10px; border-radius:30px; background:var(--accent-soft); color:var(--accent-dark); font-size:10px; }
.flash-card { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:18px; width:100%; min-height:290px; padding:28px; border:1px solid #e7ddce; border-radius:16px; background:#fffefa; color:#4b4033; box-shadow:var(--shadow); text-align:center; }
.flash-card > small { color:#9b8b76; font-size:9px; font-weight:700; letter-spacing:1.4px; }
.flash-card strong { max-width:100%; font:500 clamp(22px,3vw,30px)/1.45 'Playfair Display',serif; overflow-wrap:anywhere; }
.flash-card > span { color:#9a8d7c; font-size:10px; }
.flash-image { max-width:100%; max-height:130px; object-fit:contain; border-radius:8px; }
.flash-controls { display:flex; justify-content:space-between; gap:10px; margin:12px 0 5px; }
.item-actions { display:flex; justify-content:center; gap:22px; padding:5px 0 14px; }
.saved-list { padding:14px; margin-top:12px; }
.saved-list > b { display:block; margin-bottom:9px; color:#54493c; font-size:12px; }
.saved-row { display:flex; justify-content:space-between; align-items:center; gap:10px; width:100%; padding:9px 7px; border:0; border-top:1px solid #f0ebe3; background:transparent; color:#5c5145; text-align:left; }
.saved-row.current { background:#f5f0e8; }
.saved-row span { overflow:hidden; font-size:11px; text-overflow:ellipsis; white-space:nowrap; }
.saved-row small { flex:none; color:#988c7d; font-size:9px; }
.add-card-form { display:flex; flex-direction:column; gap:14px; padding:20px; }
.add-card-form h3 { margin:0 0 2px; color:#4b4135; font:500 21px 'Playfair Display',serif; }
.add-card-form textarea { min-height:85px; }
.upload-label { display:flex; flex-direction:row; align-items:center; gap:8px; padding:11px; border:1px dashed #cfc2ae; border-radius:9px; color:#796447; cursor:pointer; }
.upload-label input { display:none; }
.image-preview { display:flex; flex-direction:column; align-items:flex-start; gap:8px; }
.image-preview img { max-width:100%; max-height:130px; border-radius:8px; object-fit:contain; }
.add-card-form > .muted { font-size:10px; }
.quiz-layout { grid-template-columns:minmax(270px,.85fr) minmax(0,1.15fr); }
.quiz-list-column { display:flex; flex-direction:column; gap:11px; }
.quiz-saved { display:flex; align-items:center; gap:8px; padding:13px; }
.quiz-saved > div { flex:1; min-width:0; display:flex; flex-direction:column; gap:5px; }
.quiz-saved b { overflow:hidden; color:#514638; font-size:12px; text-overflow:ellipsis; }
.quiz-saved small { color:#94897c; font-size:10px; }
.quiz-panel { padding:22px; }
.quiz-panel h2 { color:#4b4135; font:500 25px 'Playfair Display',serif; }
.quiz-panel h3 { color:#4e4438; font:500 18px 'Playfair Display',serif; line-height:1.4; }
.quiz-option { display:flex; align-items:center; gap:11px; width:100%; margin:8px 0; padding:11px; border:1px solid #e9e1d6; border-radius:9px; background:#fffefa; color:#554b3f; text-align:left; font-size:11px; }
.quiz-option.selected { border-color:var(--accent); background:var(--accent-soft); }
.quiz-option span { display:grid; place-items:center; width:24px; height:24px; flex:none; border-radius:7px; background:#f0e9df; color:#705a3e; font-weight:700; }
.quiz-result { margin-top:18px; padding:15px; border-radius:10px; background:#f2eee5; color:#554a3b; }
.quiz-result p { font-size:11px; line-height:1.6; }

/* Responsive */
@media (max-width: 1050px) {
  .sidebar { width:220px; }
  .main-area { margin-left:220px; }
  .flash-layout, .quiz-layout { grid-template-columns:1fr; }
  .add-card-form { max-width:none; }
}
@media (max-width: 760px) {
  .auth-shell { grid-template-columns:1fr; }
  .auth-art { min-height:260px; padding:24px; }
  .auth-art .art-copy { margin:35px 0 18px; }
  .art-copy h1 { font-size:39px; }
  .art-copy p { max-width:500px; font-size:12px; }
  .art-note { display:none; }
  .auth-panel { padding:30px 20px 42px; }
  .sidebar { width:min(285px,84vw); transform:translateX(-105%); transition:transform .25s ease; box-shadow:none; }
  .sidebar.open { transform:translateX(0); box-shadow:15px 0 40px rgba(0,0,0,.12); }
  .main-area { margin-left:0; }
  .mobile-menu { display:inline-grid !important; }
  .mobile-close { display:inline-grid !important; margin-left:auto; }
  .side-brand { align-items:center; }
  .scrim { position:fixed; inset:0; z-index:15; display:block; background:rgba(42,35,27,.32); }
  .topbar { height:60px; padding:0 17px; }
  .breadcrumbs { flex:1; }
  .date-chip { display:none; }
  .page-content { padding:28px 17px 45px; }
  .welcome-row { align-items:flex-start; }
  .welcome-row h1 { font-size:27px; }
  .welcome-row > .secondary-btn { flex:none; padding:0 10px; }
  .hero-card { min-height:250px; padding:25px 23px; }
  .hero-art { position:absolute; right:-62px; bottom:0; opacity:.32; }
  .hero-card > div:first-child { max-width:100%; }
  .stats-grid { grid-template-columns:1fr; gap:9px; }
  .stat-card { padding:13px 16px; }
  .stat-card strong { margin:7px 0 2px; }
  .dashboard-columns { grid-template-columns:1fr; }
  .notes-grid { grid-template-columns:1fr; }
  .calendar-panel { padding:12px; }
  .calendar-grid { gap:3px; }
  .calendar-day { min-height:65px; padding:5px 3px; }
  .calendar-day small { font-size:8px; }
}
@media (max-width: 420px) {
  .auth-art { min-height:230px; }
  .art-copy h1 { font-size:33px; }
  .auth-card h2 { font-size:29px; }
  .welcome-row { flex-direction:column; }
  .welcome-row > .secondary-btn { align-self:flex-start; }
  .hero-card { padding:23px 19px; }
  .hero-card h2 { font-size:27px; }
  .flash-card { min-height:240px; padding:20px; }
  .timer-ring { width:205px; height:205px; }
  .timer-ring span { font-size:46px; }
  .quiz-saved { flex-wrap:wrap; }
  .quiz-saved > div { flex-basis:100%; }
}
