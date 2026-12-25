import React, { useEffect, useMemo, useState } from 'react'
import {
  BookOpen, CalendarDays, CheckSquare, Clock3, FileText, GraduationCap,
  LayoutDashboard, LogOut, Menu, Plus, Settings, Sparkles, Target, Timer,
  TrendingUp, X, ChevronRight, Sun, Trash2, Pencil, RotateCcw, ImagePlus,
  ChevronLeft, Check, Brain, Upload, Save, CircleHelp
} from 'lucide-react'

const STORE = 'studyspace-v2'
const emptyData = { accounts: {}, session: '', tasks: [], notes: [], flashcards: [], quizzes: [], theme: 'beige', profile: {} }
const readStore = () => { try { const current = localStorage.getItem(STORE); if (current) return { ...emptyData, ...JSON.parse(current) }; const legacy = JSON.parse(localStorage.getItem('studyspace-v1') || '{}'); return { ...emptyData, ...legacy, quizzes: legacy.quizzes || [] } } catch { return emptyData } }
const saveStore = value => localStorage.setItem(STORE, JSON.stringify(value))
const today = () => new Date().toISOString().slice(0, 10)
const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
const todayLabel = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())

function Auth({ onLogin }) {
  const [mode, setMode] = useState('register')
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [goal, setGoal] = useState('Organizar meus estudos')
  const [error, setError] = useState('')
  const submit = e => {
    e.preventDefault()
    const data = readStore()
    const key = username.trim().toLowerCase()
    if (username.trim().length < 3 || password.length < 4) return setError('Use um usuário com pelo menos 3 caracteres e senha com 4 ou mais.')
    if (mode === 'register') {
      if (!name.trim() || !email.trim()) return setError('Preencha seu nome e e-mail.')
      if (password.length < 6) return setError('Para uma nova conta, use uma senha com pelo menos 6 caracteres.')
      if (password !== confirm) return setError('As senhas não coincidem.')
      if (data.accounts[key]) return setError('Esse usuário já existe neste navegador.')
      data.accounts[key] = { name: name.trim(), username: username.trim(), email: email.trim(), password, goal }
      data.session = username.trim()
      data.profile = { ...data.profile, [key]: { name: name.trim(), email: email.trim(), goal } }
      saveStore(data); onLogin(username.trim())
    } else {
      const account = data.accounts[key]
      if (!account || account.password !== password) return setError('Usuário ou senha incorretos.')
      data.session = account.username
      saveStore(data); onLogin(account.username)
    }
  }
  return <main className="auth-shell">
    <section className="auth-art">
      <div className="brand"><span className="brand-mark">S</span><span>StudySpace</span></div>
      <div className="art-copy"><span className="eyebrow">SEU ESPAÇO, SEU RITMO</span><h1>Um lugar para<br/><em>suas ideias</em><br/>ganharem forma.</h1><p>Organize seus estudos, acompanhe seu progresso e transforme pequenos passos em grandes conquistas.</p></div>
      <div className="art-note"><Sparkles size={16}/> Um dia de cada vez.</div>
      <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
    </section>
    <section className="auth-panel"><form className="auth-card" onSubmit={submit}>
      <span className="eyebrow">BEM-VINDO AO STUDYSPACE</span>
      <h2>{mode === 'login' ? 'Que bom ter você de volta.' : 'Crie seu espaço.'}</h2>
      <p className="muted">{mode === 'login' ? 'Entre para continuar de onde parou.' : 'Conte um pouco sobre seus objetivos.'}</p>
      {mode === 'register' && <>
        <label>Nome completo<input value={name} onChange={e=>setName(e.target.value)} placeholder="Seu nome"/></label>
        <label>E-mail<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="voce@email.com"/></label>
      </>}
      <label>Nome de usuário<input autoComplete="username" value={username} onChange={e=>setUsername(e.target.value)} placeholder="Escolha um usuário"/></label>
      <label>Senha<input type="password" autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder="Mínimo de 6 caracteres"/></label>
      {mode === 'register' && <>
        <label>Confirme sua senha<input type="password" value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Digite a senha novamente"/></label>
        <label>Meu objetivo principal<select value={goal} onChange={e=>setGoal(e.target.value)}><option>Organizar meus estudos</option><option>Preparar-me para provas</option><option>Aprender idiomas</option><option>Criar uma rotina de estudos</option></select></label>
      </>}
      {error && <p className="form-error">{error}</p>}
      <button className="primary-btn full" type="submit">{mode === 'login' ? 'Entrar na minha conta' : 'Criar minha conta'} <ChevronRight size={17}/></button>
      <p className="switch-auth">{mode === 'login' ? 'Ainda não tem uma conta?' : 'Já tem uma conta?'} <button type="button" onClick={()=>{setMode(mode==='login'?'register':'login');setError('')}}>{mode==='login'?'Criar conta':'Fazer login'}</button></p>
      <div className="auth-foot">Seus dados desta versão ficam salvos neste navegador.</div>
    </form></section>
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
const pageTitles = { home:'Visão geral', tasks:'Minhas tarefas', calendar:'Calendário', timer:'Timer de foco', flashcards:'Flashcards', quiz:'Meus quizzes', notes:'Anotações', settings:'Configurações' }

export function App() {
  const initial = readStore()
  const [user, setUser] = useState(initial.session || '')
  const [page, setPage] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [tasks, setTasks] = useState(initial.tasks || [])
  const [notes, setNotes] = useState(initial.notes || [])
  const [flashcards, setFlashcards] = useState(initial.flashcards || [])
  const [quizzes, setQuizzes] = useState(initial.quizzes || [])
  const [theme, setTheme] = useState(initial.theme || 'beige')
  const [seconds, setSeconds] = useState(25*60)
  const [running, setRunning] = useState(false)
  const [taskText, setTaskText] = useState('')
  const [noteText, setNoteText] = useState('')
  const [cardFront, setCardFront] = useState('')
  const [cardBack, setCardBack] = useState('')
  const [cardSubject, setCardSubject] = useState('Geral')
  const [cardImage, setCardImage] = useState('')
  const [editingCard, setEditingCard] = useState('')
  const [cardIndex, setCardIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [quizTitle, setQuizTitle] = useState('')
  const [question, setQuestion] = useState('')
  const [options, setOptions] = useState(['','','',''])
  const [correct, setCorrect] = useState('0')
  const [editingQuiz, setEditingQuiz] = useState('')
  const [activeQuiz, setActiveQuiz] = useState('')
  const [answers, setAnswers] = useState({})
  const [showScore, setShowScore] = useState(false)
  const [aiTopic, setAiTopic] = useState('')
  const [aiKind, setAiKind] = useState('flashcards')
  const [aiMaterial, setAiMaterial] = useState('')
  const [aiMessage, setAiMessage] = useState('')

  useEffect(() => { const d=readStore(); saveStore({...d,session:user,tasks,notes,flashcards,quizzes,theme}) }, [user,tasks,notes,flashcards,quizzes,theme])
  useEffect(() => { if(!running)return; const id=setInterval(()=>setSeconds(s=>{if(s<=1){setRunning(false);return 0}return s-1}),1000); return ()=>clearInterval(id) },[running])
  const completed = tasks.filter(t=>t.done).length
  const pending = tasks.filter(t=>!t.done)
  const percent = tasks.length ? Math.round(completed/tasks.length*100) : 0
  const timeText = `${String(Math.floor(seconds/60)).padStart(2,'0')}:${String(seconds%60).padStart(2,'0')}`
  const addTask = e => { e.preventDefault(); if(!taskText.trim())return; setTasks([...tasks,{id:uid(),title:taskText.trim(),done:false,date:today()}]);setTaskText('') }
  const addNote = e => { e.preventDefault();if(!noteText.trim())return;setNotes([...notes,{id:uid(),text:noteText.trim(),date:today()}]);setNoteText('') }
  const logout = () => { const d=readStore();saveStore({...d,session:''});setUser('') }
  const saveCard = e => { e.preventDefault(); if(!cardFront.trim()||!cardBack.trim())return; const item={id:editingCard||uid(),front:cardFront.trim(),back:cardBack.trim(),subject:cardSubject,image:cardImage};setFlashcards(editingCard?flashcards.map(c=>c.id===editingCard?item:c):[...flashcards,item]);setCardFront('');setCardBack('');setCardImage('');setEditingCard('');setCardIndex(0);setFlipped(false) }
  const editCard = c => { setEditingCard(c.id);setCardFront(c.front);setCardBack(c.back);setCardSubject(c.subject||'Geral');setCardImage(c.image||'') }
  const saveQuiz = e => { e.preventDefault(); if(!quizTitle.trim()||!question.trim()||options.some(o=>!o.trim()))return; const item={id:editingQuiz||uid(),title:quizTitle.trim(),questions:[{id:uid(),text:question.trim(),options,correct:Number(correct)}]};setQuizzes(editingQuiz?quizzes.map(q=>q.id===editingQuiz?item:q):[...quizzes,item]);setQuizTitle('');setQuestion('');setOptions(['','','','']);setCorrect('0');setEditingQuiz('') }
  const editQuiz = q => {const x=q.questions[0];setEditingQuiz(q.id);setQuizTitle(q.title);setQuestion(x.text);setOptions(x.options);setCorrect(String(x.correct))}
  const handleImage = e => { const file=e.target.files?.[0]; if(!file)return; if(file.size>900000) { alert('Escolha uma imagem de até 900 KB para não lotar o armazenamento local.'); return } const reader=new FileReader();reader.onload=()=>setCardImage(String(reader.result));reader.readAsDataURL(file) }
  const startQuiz = q => {setActiveQuiz(q.id);setAnswers({});setShowScore(false)}
  const currentQuiz = quizzes.find(q=>q.id===activeQuiz)
  const score = currentQuiz ? currentQuiz.questions.reduce((n,x,i)=>n+(Number(answers[i])===x.correct?1:0),0) : 0

  if(!user) return <Auth onLogin={setUser}/>
  return <div className={`app theme-${theme}`}>
    <aside className={`sidebar ${mobileOpen?'open':''}`}>
      <div className="brand side-brand"><span className="brand-mark">S</span><span>StudySpace</span><button className="mobile-close icon-btn" onClick={()=>setMobileOpen(false)}><X size={18}/></button></div>
      <div className="workspace-pill"><div className="avatar">{user.slice(0,1).toUpperCase()}</div><div><b>{user}</b><small>Meu espaço pessoal</small></div><ChevronRight size={15}/></div>
      <nav>{['workspace','learning','other'].map((g)=><React.Fragment key={g}><small className={`nav-caption ${g!=='workspace'?'second':''}`}>{g==='workspace'?'WORKSPACE':g==='learning'?'APRENDIZADO':'PREFERÊNCIAS'}</small>{navItems.filter(i=>i.group===g).map(i=><NavButton key={i.id} item={i} active={page===i.id} onClick={()=>{setPage(i.id);setMobileOpen(false)}}/>)}</React.Fragment>)}</nav>
      <div className="sidebar-bottom"><div className="quote-box"><Sparkles size={16}/><p>Pequenos progressos também são progresso.</p></div><button className="nav-button logout" onClick={logout}><LogOut size={17}/> Sair da conta</button></div>
    </aside>
    {mobileOpen&&<div className="scrim" onClick={()=>setMobileOpen(false)}/>}
    <main className="main-area">
      <header className="topbar"><button className="icon-btn mobile-menu" onClick={()=>setMobileOpen(true)}><Menu size={20}/></button><div className="breadcrumbs">Meu espaço <span>/</span> <b>{pageTitles[page]}</b></div><div className="top-actions"><span className="date-chip"><Sun size={15}/>{todayLabel}</span><div className="avatar small-avatar">{user.slice(0,1).toUpperCase()}</div></div></header>
      <div className="page-content">
        {page==='home'&&<Dashboard user={user} tasks={tasks} pending={pending} completed={completed} percent={percent} setPage={setPage} toggleTask={id=>setTasks(tasks.map(t=>t.id===id?{...t,done:!t.done}:t))}/>}
        {page==='tasks'&&<section><PageHeading eyebrow="ORGANIZE SEU DIA" title="Minhas tarefas" desc="Tire as ideias da cabeça e coloque seus planos em movimento."/><form className="add-row" onSubmit={addTask}><input value={taskText} onChange={e=>setTaskText(e.target.value)} placeholder="Ex.: Revisar matemática..."/><button className="primary-btn"><Plus size={17}/> Adicionar tarefa</button></form><div className="task-list panel">{tasks.length===0?<Empty icon={CheckSquare} title="Nenhuma tarefa por aqui" text="Adicione uma tarefa para começar."/>:tasks.map(t=><div className="task-row" key={t.id}><button className={`check ${t.done?'checked':''}`} onClick={()=>setTasks(tasks.map(x=>x.id===t.id?{...x,done:!x.done}:x))}>{t.done?'✓':''}</button><span className={t.done?'done':''}>{t.title}</span><small>{t.done?'Concluída':'Pendente'}</small><button className="icon-btn danger" title="Excluir tarefa" onClick={()=>setTasks(tasks.filter(x=>x.id!==t.id))}><Trash2 size={15}/></button></div>)}</div></section>}
        {page==='calendar'&&<Calendar tasks={tasks}/>}
        {page==='timer'&&<section><PageHeading eyebrow="TEMPO DE QUALIDADE" title="Timer de foco" desc="Uma sessão de cada vez. Concentre-se no que importa agora."/><div className="timer-card"><div className="timer-ring"><span>{timeText}</span><small>{running?'FOCO EM ANDAMENTO':'HORA DE CONCENTRAR'}</small></div><div className="timer-controls"><button className="primary-btn" onClick={()=>{if(seconds===0)setSeconds(25*60);setRunning(!running)}}>{running?'Pausar':'Começar foco'}</button><button className="secondary-btn" onClick={()=>{setRunning(false);setSeconds(25*60)}}>Reiniciar</button></div><p className="muted">Sessão padrão de 25 minutos · Pomodoro</p></div></section>}
        {page==='flashcards'&&<section><PageHeading eyebrow="MEMORIZAÇÃO ATIVA" title="Flashcards" desc="Crie, edite e revise seus próprios cartões."/>
          <div className="flash-layout">
            <div className="flash-column">
              <div className="flash-toolbar"><span className="muted">{flashcards.length?`${cardIndex+1} de ${flashcards.length} cartões`:'Seu conjunto está vazio'}</span><span className="subject-pill">{flashcards[cardIndex]?.subject||'Geral'}</span></div>
              <button className="flash-card" onClick={()=>setFlipped(!flipped)} disabled={!flashcards.length}>
                {flashcards.length?<><small>{flipped?'RESPOSTA':'PERGUNTA'} · TOQUE PARA VIRAR</small>{flashcards[cardIndex].image&&<img className="flash-image" src={flashcards[cardIndex].image} alt="Imagem do cartão"/>}<strong>{flipped?flashcards[cardIndex].back:flashcards[cardIndex].front}</strong><span>↻ Virar cartão</span></>:<><strong>Adicione seu primeiro flashcard</strong><span>Use o formulário ao lado.</span></>}
              </button>
              <div className="flash-controls"><button className="secondary-btn" disabled={!flashcards.length} onClick={()=>{setCardIndex((cardIndex-1+flashcards.length)%flashcards.length);setFlipped(false)}}><ChevronLeft size={16}/> Anterior</button><button className="secondary-btn" disabled={!flashcards.length} onClick={()=>{setCardIndex((cardIndex+1)%flashcards.length);setFlipped(false)}}>Próximo <ChevronRight size={16}/></button></div>
              {flashcards[cardIndex]&&<div className="item-actions"><button className="text-btn" onClick={()=>editCard(flashcards[cardIndex])}><Pencil size={14}/> Editar</button><button className="text-btn danger-text" onClick={()=>{setFlashcards(flashcards.filter(c=>c.id!==flashcards[cardIndex].id));setCardIndex(0);setFlipped(false)}}><Trash2 size={14}/> Excluir</button></div>}
              {flashcards.length>0&&<div className="panel saved-list"><b>Seus cartões</b>{flashcards.map((c,i)=><button key={c.id} className={`saved-row ${i===cardIndex?'current':''}`} onClick={()=>{setCardIndex(i);setFlipped(false)}}><span>{c.front}</span><small>{c.subject||'Geral'}</small></button>)}</div>}
            </div>
            <form className="panel add-card-form" onSubmit={saveCard}><h3>{editingCard?'Editar flashcard':'Novo flashcard'}</h3><label>Matéria<input value={cardSubject} onChange={e=>setCardSubject(e.target.value)} placeholder="Ex.: Inglês"/></label><label>Frente do cartão<input value={cardFront} onChange={e=>setCardFront(e.target.value)} placeholder="Pergunta ou conceito"/></label><label>Verso do cartão<textarea value={cardBack} onChange={e=>setCardBack(e.target.value)} placeholder="Resposta ou explicação"/></label><label className="upload-label"><ImagePlus size={16}/> Adicionar imagem<input type="file" accept="image/*" onChange={handleImage}/></label>{cardImage&&<div className="image-preview"><img src={cardImage} alt="Prévia"/><button type="button" className="text-btn danger-text" onClick={()=>setCardImage('')}>Remover imagem</button></div>}<button className="primary-btn"><Save size={16}/>{editingCard?'Salvar alterações':'Criar cartão'}</button>{editingCard&&<button type="button" className="secondary-btn" onClick={()=>{setEditingCard('');setCardFront('');setCardBack('');setCardImage('')}}>Cancelar edição</button>}<small className="muted">{flashcards.length} cartões salvos neste navegador.</small></form>
          </div>
        </section>}
        {page==='quiz'&&<section><PageHeading eyebrow="APRENDIZADO ATIVO" title="Meus quizzes" desc="Monte seus próprios testes e acompanhe seus resultados."/>
          <div className="flash-layout quiz-layout"><form className="panel add-card-form" onSubmit={saveQuiz}><h3>{editingQuiz?'Editar quiz':'Criar quiz'}</h3><label>Nome do quiz<input value={quizTitle} onChange={e=>setQuizTitle(e.target.value)} placeholder="Ex.: Vocabulário de inglês"/></label><label>Pergunta<input value={question} onChange={e=>setQuestion(e.target.value)} placeholder="Digite a pergunta"/></label>{options.map((o,i)=><label key={i}>Alternativa {String.fromCharCode(65+i)}<input value={o} onChange={e=>setOptions(options.map((x,j)=>j===i?e.target.value:x))} placeholder={`Opção ${String.fromCharCode(65+i)}`}/></label>)}<label>Resposta correta<select value={correct} onChange={e=>setCorrect(e.target.value)}>{options.map((o,i)=><option key={i} value={i}>{String.fromCharCode(65+i)} {o?`— ${o}`:''}</option>)}</select></label><button className="primary-btn"><Plus size={16}/>{editingQuiz?'Salvar alterações':'Salvar quiz'}</button>{editingQuiz&&<button type="button" className="secondary-btn" onClick={()=>{setEditingQuiz('');setQuizTitle('');setQuestion('');setOptions(['','','',''])}}>Cancelar edição</button>}<small className="muted">Nesta versão, cada quiz tem uma pergunta de múltipla escolha. Vamos ampliar isso nas próximas etapas.</small></form>
            <div className="quiz-list-column">{currentQuiz?<div className="panel quiz-panel"><button className="text-btn" onClick={()=>setActiveQuiz('')}>← Voltar aos quizzes</button><span className="eyebrow">QUIZ</span><h2>{currentQuiz.title}</h2>{currentQuiz.questions.map((q,i)=><div key={q.id}><h3>{q.text}</h3>{q.options.map((o,j)=><button key={j} className={`quiz-option ${String(answers[i])===String(j)?'selected':''}`} onClick={()=>setAnswers({...answers,[i]:j})}><span>{String.fromCharCode(65+j)}</span>{o}</button>)}</div>)}{showScore?<div className="quiz-result"><b>Resultado: {score}/{currentQuiz.questions.length}</b><p>{score===currentQuiz.questions.length?'Excelente! Você acertou tudo.':'Revise o conteúdo e tente novamente.'}</p><button className="secondary-btn" onClick={()=>startQuiz(currentQuiz)}>Tentar novamente</button></div>:<button className="primary-btn" disabled={Object.keys(answers).length!==currentQuiz.questions.length} onClick={()=>setShowScore(true)}>Conferir resultado</button>}</div>:quizzes.length===0?<div className="panel"><Empty icon={GraduationCap} title="Nenhum quiz criado" text="Use o formulário para montar seu primeiro quiz."/></div>:quizzes.map(q=><article className="panel quiz-saved" key={q.id}><div><b>{q.title}</b><small>{q.questions.length} pergunta(s)</small></div><button className="primary-btn" onClick={()=>startQuiz(q)}>Responder</button><button className="icon-btn" title="Editar" onClick={()=>editQuiz(q)}><Pencil size={15}/></button><button className="icon-btn danger" title="Excluir" onClick={()=>setQuizzes(quizzes.filter(x=>x.id!==q.id))}><Trash2 size={15}/></button></article>)}</div>
          </div>
        </section>}
        {page==='notes'&&<section><PageHeading eyebrow="SEU CANTINHO DE IDEIAS" title="Anotações" desc="Registre pensamentos, resumos e ideias importantes."/><form className="note-compose" onSubmit={addNote}><textarea value={noteText} onChange={e=>setNoteText(e.target.value)} placeholder="Comece a escrever uma anotação..."/><button className="primary-btn"><Plus size={16}/> Salvar anotação</button></form><div className="notes-grid">{notes.map(n=><article className="note-card" key={n.id}><p>{n.text}</p><button className="text-btn danger-text" onClick={()=>setNotes(notes.filter(x=>x.id!==n.id))}>Excluir</button></article>)}</div></section>}
        {page==='settings'&&<section><PageHeading eyebrow="DO SEU JEITO" title="Configurações" desc="Deixe seu espaço com a sua personalidade."/><div className="panel settings-panel"><h3>Aparência</h3><p className="muted">Escolha a paleta do StudySpace.</p><div className="theme-options">{[['beige','Areia','#e8ddcb'],['sage','Sálvia','#dce7dc'],['lavender','Lavanda','#e7def4'],['rose','Rosé','#f0dfe0']].map(([id,label,color])=><button key={id} className={`theme-choice ${theme===id?'chosen':''}`} onClick={()=>setTheme(id)}><span style={{background:color}}/>{label}</button>)}</div><p className="muted settings-note">As preferências ficam salvas neste navegador.</p></div><div className="panel ai-panel"><span className="eyebrow">PRIVACIDADE</span><h3>Sobre seus dados</h3><p>Esta versão guarda informações no armazenamento local do navegador. Cadastro e senha ainda não são uma conta segura na nuvem e não sincronizam automaticamente entre aparelhos. Não use uma senha que você utiliza em outros serviços.</p></div></section>}
      </div>
    </main>
  </div>
}

function NavButton({item,active,onClick}) { const Icon=item.icon; return <button className={`nav-button ${active?'active':''}`} onClick={onClick}><Icon size={18}/><span>{item.label}</span>{active&&<i/>}</button> }
function PageHeading({eyebrow,title,desc}) { return <div className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{desc}</p></div> }
function Empty({icon:Icon,title,text}) { return <div className="empty-state"><Icon size={26}/><b>{title}</b><span>{text}</span></div> }
function Dashboard({user,tasks,pending,completed,percent,setPage,toggleTask}) {
  return <section><div className="welcome-row"><div><span className="eyebrow">{todayLabel.toUpperCase()}</span><h1>Bom te ver, {user} <span className="wave">✳</span></h1><p>Que tal fazer deste um dia produtivo e leve?</p></div><button className="secondary-btn" onClick={()=>setPage('tasks')}><Plus size={16}/> Nova tarefa</button></div>
    <div className="hero-card"><div><span className="hero-kicker"><Sparkles size={14}/> SEU PROGRESSO COMEÇA AQUI</span><h2>Grandes coisas<br/>começam com <em>pequenos passos.</em></h2><p>Organize suas prioridades e avance no seu próprio ritmo.</p><button className="hero-btn" onClick={()=>setPage('timer')}>Começar sessão de foco <ChevronRight size={16}/></button></div><div className="hero-art"><div className="sun-disc"/><div className="book-shape"><div/><div/><div/></div><span className="art-star star-a">✳</span><span className="art-star star-b">✦</span></div></div>
    <div className="stats-grid"><Stat icon={CheckSquare} label="Tarefas concluídas" value={completed} detail={`${pending.length} pendentes`}/><Stat icon={TrendingUp} label="Seu progresso" value={`${percent}%`} detail="Das tarefas criadas"/><Stat icon={Target} label="Meta de hoje" value={`${completed}/3`} detail="3 tarefas sugeridas"/></div>
    <div className="dashboard-columns"><div className="panel section-panel"><div className="panel-heading"><div><span className="eyebrow">NO SEU RADAR</span><h3>Próximas tarefas</h3></div><button className="text-btn" onClick={()=>setPage('tasks')}>Ver todas <ChevronRight size={15}/></button></div>{pending.length===0?<div className="empty-inline">Tudo em dia! Que tal adicionar uma tarefa?</div>:pending.slice(0,4).map(t=><div className="task-row compact" key={t.id}><button className="check" onClick={()=>toggleTask(t.id)}/><span>{t.title}</span><small>Hoje</small></div>)}</div><div className="panel focus-panel"><div className="focus-icon"><Clock3 size={20}/></div><span className="eyebrow">MOMENTO DE FOCO</span><h3>25 minutos<br/>por você.</h3><p>Uma pausa nas distrações pode mudar seu dia.</p><button className="text-btn" onClick={()=>setPage('timer')}>Abrir timer <ChevronRight size={15}/></button></div></div>
  </section>
}
function Stat({icon:Icon,label,value,detail}) { return <div className="stat-card"><div className="stat-top"><span>{label}</span><Icon size={17}/></div><strong>{value}</strong><small>{detail}</small></div> }
function Calendar({tasks}) {
  const [month,setMonth]=useState(new Date())
  const year=month.getFullYear(),m=month.getMonth(),first=new Date(year,m,1).getDay(),count=new Date(year,m+1,0).getDate()
  const cells=[...Array(first).fill(null),...Array.from({length:count},(_,i)=>i+1)]
  const now=new Date()
  return <section><PageHeading eyebrow="VISUALIZE SEUS PLANOS" title="Calendário" desc="Uma visão tranquila das suas tarefas."/><div className="panel calendar-panel"><div className="calendar-head"><button className="secondary-btn" onClick={()=>setMonth(new Date(year,m-1,1))}>←</button><h2>{month.toLocaleDateString('pt-BR',{month:'long',year:'numeric'})}</h2><button className="secondary-btn" onClick={()=>setMonth(new Date(year,m+1,1))}>→</button></div><div className="calendar-grid">{['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(d=><b key={d}>{d}</b>)}{cells.map((day,i)=><div key={i} className={`calendar-day ${day===now.getDate()&&m===now.getMonth()&&year===now.getFullYear()?'today':''}`}>{day&&<><span>{day}</span>{tasks.filter(t=>t.date===`${year}-${String(m+1).padStart(2,'0')}-${String(day).padStart(2,'0')}`).map(t=><small key={t.id}>{t.title}</small>)}</>}</div>)}</div></div></section>
}
