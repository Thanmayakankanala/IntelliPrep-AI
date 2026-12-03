import { useState } from "react";
import { Brain, Sparkles, LogOut, ChevronDown, ChevronUp } from "lucide-react";
import { request } from "./api.js";

function Auth({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError("");
    try { onAuth(await request(`/auth/${mode}`, { method: "POST", body: JSON.stringify(form) })); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return <main className="auth-wrap"><section className="auth-card"><div className="logo"><Brain/></div><p className="eyebrow">YOUR PERSONAL INTERVIEW COACH</p><h1>{mode === "login" ? "Welcome back." : "Build your confidence."}</h1><p className="muted">Create focused practice sessions with AI-powered interview guidance.</p><div className="tabs"><button className={mode==="login"?"selected":""} onClick={()=>setMode("login")}>Log in</button><button className={mode==="register"?"selected":""} onClick={()=>setMode("register")}>Create account</button></div><form onSubmit={submit} className="form">
  {mode==="register" && <label>Name<input name="name" value={form.name} onChange={change} minLength="2" required placeholder="Your name"/></label>}
  <label>Email<input name="email" type="email" value={form.email} onChange={change} required placeholder="you@example.com"/></label>
  <label>Password<input name="password" type="password" value={form.password} onChange={change} minLength="8" required placeholder="At least 8 characters"/></label>
  {error && <p className="error">{error}</p>}<button className="primary" disabled={busy}>{busy?"Please wait...":mode==="login"?"Log in":"Create account"} <span>→</span></button></form><small className="muted">Passwords are hashed before storage.</small></section></main>;
}

function Question({ item, index }) {
  const [open, setOpen] = useState(false);
  return <article className="question"><div className="qmeta"><b>QUESTION {String(index+1).padStart(2,"0")}</b><span>{item.category}</span></div><h3>{item.question}</h3><p className="muted check">What it checks: {item.what_interviewer_checks}</p><button className="answer-toggle" onClick={()=>setOpen(!open)}>{open?"Hide":"Show"} answer guidance {open?<ChevronUp size={16}/>:<ChevronDown size={16}/>}</button>{open && <div className="answer"><b>Answer outline</b><ul>{(item.answer_outline||[]).map((x,i)=><li key={i}>{x}</li>)}</ul><b>Sample answer</b><p>{item.sample_answer}</p></div>}</article>;
}

function Dashboard({ session, onLogout }) {
  const [form,setForm]=useState({role:"Data Analyst",experience:"Fresher",difficulty:"Beginner",count:5,topics:"SQL, Python, statistics"});
  const [result,setResult]=useState(null), [error,setError]=useState(""), [busy,setBusy]=useState(false);
  const update=e=>setForm({...form,[e.target.name]:e.target.value});
  async function generate(e){e.preventDefault();setBusy(true);setError("");setResult(null);try{setResult(await request("/interviews/generate",{method:"POST",token:session.token,body:JSON.stringify({...form,count:Number(form.count)})}));}catch(err){setError(err.message);}finally{setBusy(false);}}
  return <div className="app"><header><a className="brand"><span className="logo mini"><Brain size={18}/></span> IntelliPrep<span>AI</span></a><div className="user">Hi, {session.user.name.split(" ")[0]} <button onClick={onLogout} title="Log out"><LogOut size={17}/></button></div></header><main className="main"><section className="hero"><div><p className="eyebrow">PREPARE WITH PURPOSE</p><h1>Turn practice into <em>progress.</em></h1><p className="muted">Generate an interview practice set tailored to the role you want.</p></div><div className="hero-symbol"><Sparkles size={34}/></div></section><div className="layout"><section className="builder"><h2>Build your practice set</h2><p className="muted">Tell us what you're preparing for.</p><form className="form" onSubmit={generate}><label>Target role<input name="role" value={form.role} onChange={update} required maxLength="100"/></label><div className="two"><label>Experience<select name="experience" value={form.experience} onChange={update}><option>Fresher</option><option>0-2 years</option><option>2-5 years</option><option>5+ years</option></select></label><label>Difficulty<select name="difficulty" value={form.difficulty} onChange={update}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label></div><label>Topics<input name="topics" value={form.topics} onChange={update} maxLength="300"/></label><label>Questions: {form.count}<input name="count" type="range" min="3" max="10" value={form.count} onChange={update}/></label>{error&&<p className="error">{error}</p>}<button className="primary" disabled={busy}>{busy?"Generating with Llama 3...":"Generate questions"} <Sparkles size={16}/></button><small className="muted">Adapt sample answers to your real experience.</small></form></section><section className="results">{result?<><div className="result-head"><div><p className="eyebrow">YOUR PRACTICE SESSION</p><h2>{result.title||"Interview questions"}</h2></div><span className="pill">{result.questions.length} questions</span></div>{result.questions.map((q,i)=><Question key={i} item={q} index={i}/>)}</>:<div className="empty"><Brain size={34}/><h2>Your practice set appears here</h2><p className="muted">Choose your role and topics, then generate questions to get started.</p></div>}</section></div></main><footer>Built for consistent practice · IntelliPrep AI</footer></div>;
}

export default function App() {
  const [session,setSession]=useState(()=>{try{return JSON.parse(localStorage.getItem("intelliprep-session"));}catch{return null;}});
  function auth(data){localStorage.setItem("intelliprep-session",JSON.stringify(data));setSession(data);}
  function logout(){localStorage.removeItem("intelliprep-session");setSession(null);}
  return session?.token?<Dashboard session={session} onLogout={logout}/>:<Auth onAuth={auth}/>;
}
