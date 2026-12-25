import React, { useEffect, useMemo, useState } from 'react'
import {
  BookOpen, CalendarDays, CheckSquare, Clock3, FileText, GraduationCap,
  LayoutDashboard, LogOut, Menu, Plus, Search, Settings, Sparkles,
  Target, Timer, TrendingUp, X, ChevronRight, Bell, Sun, Moon
} from 'lucide-react'

const STORE = 'studyspace-v1'
const readStore = () => { try { return JSON.parse(localStorage.getItem(STORE) || '{}') } catch { return {} } }
const saveStore = value => localStorage.setItem(STORE, JSON.stringify(value))
const todayLabel = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())

function Auth({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const submit = e => {
    e.preventDefault()
    const name = username.trim()
    if (name.length < 3 || password.length < 4) return setError('Use um nome com 3 caracteres e uma senha com pelo menos 4.')
    const data = readStore()
    const accounts = data.accounts || {}
    if (mode === 'register') {
      if (accounts[name.toLowerCase()]) return setError('Esse nome já está cadastrado neste navegador.')
      accounts[name.toLowerCase()] = { username: name, password }
      saveStore({ ...data, accounts, session: name })
      onLogin(name)
    } else {
      const account = accounts[name.toLowerCase()]
      if (!account || account.password !== password) return setError('Nome ou senha incorretos.')
      saveStore({ ...data, session: account.username })
      onLogin(account.username)
    }
  }
  return <main className="auth-shell">
    <section className="auth-art">
      <div className="brand"><span className="brand-mark">S</span><span>StudySpace</span></div>
      <div className="art-copy">
        <span className="eyebrow">SEU ESPAÇO, SEU RITMO</span>
        <h1>Um lugar para<br/><em>suas ideias</em><br/>ganharem forma.</h1>
        <p>Organize seus estudos, acompanhe seu progresso e transforme pequenos passos em grandes conquistas.</p>
      </div>
      <div className="art-note"><Sparkles size={16}/> Um dia de cada vez.</div>
        <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
    </section>
    <section className="auth-panel">
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">BEM-VINDO AO STUDYSPACE</span>
        <h2>{mode === 'login' ? 'Que bom ter você de volta.' : 'Crie seu espaço.'}</h2>
        <p className="muted">{mode === 'login' ? 'Entre para continuar de onde parou.' : 'Escolha seus dados para começar.'}</p>
        <label>Nome de usuário<input autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} placeholder="Como podemos te chamar?" /></label>
        <label>Senha<input type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Sua senha" /></label>
        {error && <p className="form-error">{error}</p>}
        <button className="primary-btn full" type="submit">{mode === 'login' ? 'Entrar na minha conta' : 'Criar minha conta'} <ChevronRight size={17}/></button>
        <p className="switch-auth">{mode === 'login' ? 'Ainda não tem uma conta?' : 'Já tem uma conta?'} <button type="button" onClick={()=>{setMode(mode==='login'?'register':'login');setError('')}}>{mode==='login'?'Criar conta':'Fazer login'}</button></p>
        <div className="auth-foot">Sem redes sociais. Apenas seu nome e senha.</div>
      </form>
    </section>
  </main>
}

const navItems = [
  { id:'home', label:'Visão geral', icon:LayoutDashboard, group:'workspace' },
  { id:'tasks', label:'Tarefas', icon:CheckSquare, group:'workspace' },
  { id:'calendar', label:'Calendário', icon:CalendarDays, group:'workspace' },
  { id:'timer', label:'Timer de foco', icon:Timer, group:'workspace' },
  { id:'flashcards', label:'Flashcards', icon:BookOpen, group:'learning' },
  { id:'quiz', label:'Quiz', icon:GraduationCap, group:'learning' },
  { id:'notes', label:'Anotações', icon:FileText, group:'learning' },
  { id:'settings', label:'Configurações', icon:Settings, group:'other' }
]
const pageTitles = { home:'Visão geral', tasks:'Minhas tarefas', calendar:'Calendário', timer:'Timer de foco', flashcards:'Flashcards', quiz:'Quiz', notes:'Anotações', settings:'Configurações' }

export function App() {
  const [user, setUser] = useState(() => readStore().session || '')
  const [page, setPage] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [tasks, setTasks] = useState(() => readStore().tasks || [])
  const [notes, setNotes] = useState(() => readStore().notes || [])
  const [newTask, setNewTask] = useState('')
  const [newNote, setNewNote] = useState('')
  const [theme, setTheme] = useState(() => readStore().theme || 'beige')
  const [seconds, setSeconds] = useState(25*60)
  const [running, setRunning] = useState(false)
  const [flashFront, setFlashFront] = useState(false)
  const [flashcards, setFlashcards] = useState(() => readStore().flashcards || [
    {front:'What does “struggling” mean?', back:'Estar com dificuldade / estar se esforçando.'},
    {front:'What does “hidden” mean?', back:'Escondido ou oculto.'}
  ])
  const [front, setFront] = useState('')
  const [back, setBack] = useState('')
  const [quizChoice, setQuizChoice] = useState('')
  const [quizDone, setQuizDone] = useState(false)

  useEffect(() => {
    const data = readStore()
    saveStore({ ...data, session:user, tasks, notes, theme, flashcards })
  }, [user, tasks, notes, theme, flashcards])
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setSeconds(s => { if (s <= 1) { setRunning(false); return 0 } return s-1 }), 1000)
    return () => clearInterval(id)
  }, [running])
  const completed = tasks.filter(t=>t.done).length
  const pending = tasks.filter(t=>!t.done)
  const percent = tasks.length ? Math.round(completed/tasks.length*100) : 0
  const timeText = `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`
  const addTask = e => { e.preventDefault(); if (!newTask.trim()) return; setTasks([...tasks,{id:Date.now(),title:newTask.trim(),done:false,date:new Date().toISOString().slice(0,10)}]); setNewTask('') }
  const addNote = e => { e.preventDefault(); if (!newNote.trim()) return; setNotes([...notes,{id:Date.now(),text:newNote.trim()}]); setNewNote('') }
  const logout = () => { const d=readStore(); saveStore({...d,session:''}); setUser('') }
  const toggleTask = id => setTasks(tasks.map(t=>t.id===id?{...t,done:!t.done}:t))
  const addCard = e => { e.preventDefault(); if(front.trim()&&back.trim()){setFlashcards([...flashcards,{front,back}]);setFront('');setBack('')} }

  if (!user) return <Auth onLogin={setUser}/>
  return <div className={`app theme-${theme}`}>
    <aside className={`sidebar ${mobileOpen?'open':''}`}>
      <div className="brand side-brand"><span className="brand-mark">S</span><span>StudySpace</span><button className="mobile-close icon-btn" onClick={()=>setMobileOpen(false)}><X size={18}/></button></div>
      <div className="workspace-pill"><div className="avatar">{user.slice(0,1).toUpperCase()}</div><div><b>{user}</b><small>Meu espaço pessoal</small></div><ChevronRight size={15}/></div>
      <nav>
        <small className="nav-caption">WORKSPACE</small>
        {navItems.filter(i=>i.group==='workspace').map(i=><NavButton key={i.id} item={i} active={page===i.id} onClick={()=>{setPage(i.id);setMobileOpen(false)}}/>)}
        <small className="nav-caption second">APRENDIZADO</small>
        {navItems.filter(i=>i.group==='learning').map(i=><NavButton key={i.id} item={i} active={page===i.id} onClick={()=>{setPage(i.id);setMobileOpen(false)}}/>)}
        <small className="nav-caption second">PREFERÊNCIAS</small>
        {navItems.filter(i=>i.group==='other').map(i=><NavButton key={i.id} item={i} active={page===i.id} onClick={()=>{setPage(i.id);setMobileOpen(false)}}/>)}
      </nav>
      <div className="sidebar-bottom"><div className="quote-box"><Sparkles size={16}/><p>Pequenos progressos também são progresso.</p></div><button className="nav-button logout" onClick={logout}><LogOut size={17}/> Sair da conta</button></div>
    </aside>
    {mobileOpen && <div className="scrim" onClick={()=>setMobileOpen(false)}/>}
    <main className="main-area">
      <header className="topbar">
        <button className="icon-btn mobile-menu" onClick={()=>setMobileOpen(true)}><Menu size={20}/></button>
        <div className="breadcrumbs">Meu espaço <span>/</span> <b>{pageTitles[page]}</b></div>
        <div className="top-actions"><span className="date-chip"><Sun size={15}/>{todayLabel}</span><button className="icon-btn" aria-label="Notificações"><Bell size={18}/></button><div className="avatar small-avatar">{user.slice(0,1).toUpperCase()}</div></div>
      </header>
      <div className="page-content">
        {page==='home' && <Dashboard user={user} tasks={tasks} pending={pending} completed={completed} percent={percent} setPage={setPage} toggleTask={toggleTask}/>}
        {page==='tasks' && <section><PageHeading eyebrow="ORGANIZE SEU DIA" title="Minhas tarefas" desc="Tire as ideias da cabeça e coloque seus planos em movimento."/><form className="add-row" onSubmit={addTask}><input value={newTask} onChange={e=>setNewTask(e.target.value)} placeholder="Ex.: Revisar matemática..." /><button className="primary-btn"><Plus size={17}/> Adicionar tarefa</button></form><TaskList tasks={tasks} toggleTask={toggleTask}/></section>}
        {page==='calendar' && <Calendar tasks={tasks}/>}
        {page==='timer' && <section><PageHeading eyebrow="TEMPO DE QUALIDADE" title="Timer de foco" desc="Um passo de cada vez. Concentre-se no que importa agora."/><div className="timer-card"><div className="timer-ring"><span>{timeText}</span><small>{running?'FOCO EM ANDAMENTO':'HORA DE CONCENTRAR'}</small></div><div className="timer-controls"><button className="primary-btn" onClick={()=>{if(seconds===0)setSeconds(25*60);setRunning(!running)}}>{running?'Pausar':'Começar foco'}</button><button className="secondary-btn" onClick={()=>{setRunning(false);setSeconds(25*60)}}>Reiniciar</button></div><p className="muted">Sessão padrão de 25 minutos · Pomodoro</p></div></section>}
        {page==='flashcards' && <section><PageHeading eyebrow="MEMORIZAÇÃO ATIVA" title="Flashcards" desc="Aprenda no seu ritmo, um cartão por vez."/><div className="flash-layout"><button className="flash-card" onClick={()=>setFlashFront(!flashFront)}><small>{flashFront?'RESPOSTA':'PERGUNTA'} · TOQUE PARA VIRAR</small><strong>{flashcards.length ? (flashFront?flashcards[0].back:flashcards[0].front) : 'Adicione seu primeiro cartão'}</strong><span>↻ Virar cartão</span></button><form className="panel add-card-form" onSubmit={addCard}><h3>Novo flashcard</h3><input value={front} onChange={e=>setFront(e.target.value)} placeholder="Frente do cartão"/><textarea value={back} onChange={e=>setBack(e.target.value)} placeholder="Verso do cartão"/><button className="primary-btn"><Plus size={16}/> Criar cartão</button><small className="muted">{flashcards.length} cartões no seu conjunto</small></form></div></section>}
        {page==='quiz' && <section><PageHeading eyebrow="TESTE SEU CONHECIMENTO" title="Quiz rápido" desc="Uma pequena revisão para fixar o que você aprendeu."/><div className="panel quiz-panel"><span className="eyebrow">INGLÊS · VOCABULÁRIO</span><h2>O que significa “hidden”?</h2>{['Escondido','Barulhento','Cansado','Orgulhoso'].map((v,i)=><button key={v} className={`quiz-option ${quizChoice===v?'selected':''}`} onClick={()=>{setQuizChoice(v);setQuizDone(false)}}><span>{String.fromCharCode(65+i)}</span>{v}</button>)}{quizChoice&&<div className={quizDone?'quiz-result':''}>{quizDone?<p>{quizChoice==='Escondido'?'Muito bem! Resposta correta.':'Quase! A resposta correta é “Escondido”.'}</p>:<button className="primary-btn" onClick={()=>setQuizDone(true)}>Conferir resposta</button>}</div>}</div></section>}
        {page==='notes' && <section><PageHeading eyebrow="SEU CANTINHO DE IDEIAS" title="Anotações" desc="Registre pensamentos, resumos e ideias importantes."/><form className="note-compose" onSubmit={addNote}><textarea value={newNote} onChange={e=>setNewNote(e.target.value)} placeholder="Comece a escrever uma anotação..."/><button className="primary-btn"><Plus size={16}/> Salvar anotação</button></form><div className="notes-grid">{notes.map(n=><article className="note-card" key={n.id}><p>{n.text}</p><button className="text-btn" onClick={()=>setNotes(notes.filter(x=>x.id!==n.id))}>Excluir</button></article>)}</div></section>}
        {page==='settings' && <section><PageHeading eyebrow="DO SEU JEITO" title="Configurações" desc="Deixe seu espaço com a sua personalidade."/><div className="panel settings-panel"><h3>Aparência</h3><p className="muted">Escolha a paleta do StudySpace.</p><div className="theme-options">{[['beige','Areia','#e8ddcb'],['sage','Sálvia','#dce7dc'],['lavender','Lavanda','#e7def4'],['rose','Rosé','#f0dfe0']].map(([id,label,color])=><button key={id} className={`theme-choice ${theme===id?'chosen':''}`} onClick={()=>setTheme(id)}><span style={{background:color}}/>{label}</button>)}</div><p className="muted settings-note">As preferências ficam salvas neste navegador.</p></div></section>}
      </div>
    </main>
  </div>
}

function NavButton({item,active,onClick}) { const Icon=item.icon; return <button className={`nav-button ${active?'active':''}`} onClick={onClick}><Icon size={18}/><span>{item.label}</span>{active&&<i/>}</button> }
function PageHeading({eyebrow,title,desc}) { return <div className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div> }
function TaskList({tasks,toggleTask}) { return <div className="task-list panel">{tasks.length===0?<div className="empty-state"><CheckSquare size={26}/><b>Nenhuma tarefa por aqui</b><span>Adicione uma tarefa para começar.</span></div>:tasks.map(t=><div className="task-row" key={t.id}><button className={`check ${t.done?'checked':''}`} onClick={()=>toggleTask(t.id)}>{t.done?'✓':''}</button><span className={t.done?'done':''}>{t.title}</span><small>{t.done?'Concluída':'Pendente'}</small></div>)}</div> }
function Dashboard({user,tasks,pending,completed,percent,setPage,toggleTask}) {
  return <section>
    <div className="welcome-row"><div><span className="eyebrow">SEXTA-FEIRA, {new Date().toLocaleDateString('pt-BR',{day:'numeric',month:'long'}).toUpperCase()}</span><h1>Bom te ver, {user} <span className="wave">✳</span></h1><p>Que tal fazer deste um dia produtivo e leve?</p></div><button className="secondary-btn" onClick={()=>setPage('tasks')}><Plus size={16}/> Nova tarefa</button></div>
    <div className="hero-card"><div><span className="hero-kicker"><Sparkles size={14}/> SEU PROGRESSO COMEÇA AQUI</span><h2>Grandes coisas<br/>começam com <em>pequenos passos.</em></h2><p>Organize suas prioridades e avance no seu próprio ritmo.</p><button className="hero-btn" onClick={()=>setPage('timer')}>Começar sessão de foco <ChevronRight size={16}/></button></div><div className="hero-art"><div className="sun-disc"/><div className="book-shape"><div/><div/><div/></div><span className="art-star star-a">✳</span><span className="art-star star-b">✦</span></div></div>
    <div className="stats-grid"><Stat icon={CheckSquare} label="Tarefas concluídas" value={completed} detail={`${pending.length} pendentes`}/><Stat icon={TrendingUp} label="Seu progresso" value={`${percent}%`} detail="Das tarefas criadas"/><Stat icon={Target} label="Meta de hoje" value={`${completed}/3`} detail="3 tarefas sugeridas"/></div>
    <div className="dashboard-columns"><div className="panel section-panel"><div className="panel-heading"><div><span className="eyebrow">NO SEU RADAR</span><h3>Próximas tarefas</h3></div><button className="text-btn" onClick={()=>setPage('tasks')}>Ver todas <ChevronRight size={15}/></button></div>{pending.length===0?<div className="empty-inline">Tudo em dia! Que tal adicionar uma tarefa?</div>:pending.slice(0,4).map(t=><div className="task-row compact" key={t.id}><button className="check" onClick={()=>toggleTask(t.id)}/><span>{t.title}</span><small>Hoje</small></div>)}</div><div className="panel focus-panel"><div className="focus-icon"><Clock3 size={20}/></div><span className="eyebrow">MOMENTO DE FOCO</span><h3>25 minutos<br/>por você.</h3><p>Uma pausa nas distrações pode mudar seu dia.</p><button className="text-btn" onClick={()=>setPage('timer')}>Abrir timer <ChevronRight size={15}/></button></div></div>
  </section>
}
function Stat({icon:Icon,label,value,detail}) { return <div className="stat-card"><div className="stat-top"><span>{label}</span><Icon size={17}/></div><strong>{value}</strong><small>{detail}</small></div> }
function Calendar({tasks}) {
  const [month,setMonth]=useState(new Date())
  const year=month.getFullYear(), m=month.getMonth()
  const first=new Date(year,m,1).getDay(), count=new Date(year,m+1,0).getDate()
  const cells=[...Array(first).fill(null),...Array.from({length:count},(_,i)=>i+1)]
  const today=new Date()
  return <section><PageHeading eyebrow="VISUALIZE SEUS PLANOS" title="Calendário" desc="Uma visão tranquila dos seus compromissos e tarefas."/><div className="panel calendar-panel"><div className="calendar-head"><button className="secondary-btn" onClick={()=>setMonth(new Date(year,m-1,1))}>←</button><h2>{month.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</h2><button className="secondary-btn" onClick={()=>setMonth(new Date(year,m+1,1))}>→</button></div><div className="calendar-grid">{['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(d=><b key={d}>{d}</b>)}{cells.map((day,i)=><div key={i} className={`calendar-day ${day===today.getDate()&&m===today.getMonth()&&year===today.getFullYear()?'today':''}`}>{day&&<><span>{day}</span>{tasks.filter(t=>Number(t.date.slice(8,10))===day&&Number(t.date.slice(5,7))===m+1&&Number(t.date.slice(0,4))===year).map(t=><small key={t.id}>{t.title}</small>)}</>}</div>)}</div></div></section>
}
