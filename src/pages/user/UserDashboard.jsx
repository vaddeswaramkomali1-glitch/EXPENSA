import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { ArrowDownLeft, ArrowUpRight, ReceiptText, Wallet, Sparkles, Plus, ArrowRight } from "lucide-react";
import { getTransactions, calculateSummary } from "../../services/transactionService";
import { useAuth } from "../../context/AuthContext";

const money = value => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(value || 0);
const quotes = [
  ["A budget is telling your money where to go instead of wondering where it went.","John C. Maxwell"],
  ["Beware of little expenses; a small leak will sink a great ship.","Benjamin Franklin"],
  ["Do not save what is left after spending, but spend what is left after saving.","Warren Buffett"],
  ["The art is not in making money, but in keeping it.","Proverb"],
  ["Small disciplines repeated with consistency lead to great achievements.","John C. Maxwell"],
  ["Financial freedom is available to those who learn about it and work for it.","Robert Kiyosaki"],
  ["A journey of a thousand miles begins with a single step.","Lao Tzu"],
];
const categoryEmoji = {Food:"🍜",Travel:"✈️",Shopping:"🛍️",Education:"📚",Bills:"🧾",Health:"💊",Salary:"💼",Other:"✨"};

export default function UserDashboard() {
  const navigate = useNavigate();
  const { profile, user } = useAuth();
  const reduceMotion = useReducedMotion();
  const [transactions,setTransactions] = useState([]);
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");

  useEffect(() => {
    let active = true;
    getTransactions().then(data => { if(active) setTransactions(data); })
      .catch(err => { if(active) setError(err.message || "Unable to load your transactions."); })
      .finally(() => { if(active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const summary = calculateSummary(transactions);
  const name = profile?.full_name || user?.user_metadata?.full_name || user?.email?.split("@")[0] || "there";
  const quote = quotes[(Math.floor(Date.now()/86400000)) % quotes.length];
  const chartData = useMemo(() => [
    {name:"Income",amount:summary.income},
    {name:"Expenses",amount:summary.expenses},
  ],[summary.income,summary.expenses]);
  const recent = transactions.slice(0,5);
  const cards = [
    {label:"Available balance",value:summary.balance,icon:Wallet,tone:"balance",note:"Income minus expenses"},
    {label:"Total income",value:summary.income,icon:ArrowDownLeft,tone:"income",note:"Money received"},
    {label:"Total expenses",value:summary.expenses,icon:ArrowUpRight,tone:"expense",note:"Money spent"},
    {label:"Transactions",value:transactions.length,icon:ReceiptText,tone:"count",note:"Recorded entries",count:true},
  ];

  if(loading) return <div className="loading-panel">✨ Preparing your financial overview…</div>;

  return (
    <div className="dashboard-page">
      <motion.section className="page-intro" initial={reduceMotion?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.35}}>
        <div><span className="page-kicker">YOUR FINANCIAL SPACE</span><h2>Hello, {name.split(" ")[0]} ✨</h2><p>A little clarity today can make a big difference tomorrow.</p></div>
        <button className="primary-action" onClick={()=>navigate("/transactions")}><Plus size={16}/> Add transaction</button>
      </motion.section>

      {error && <div className="error-banner" role="alert">{error}</div>}

      <motion.section className="hero-panel" initial={reduceMotion?false:{opacity:0,scale:.985}} animate={{opacity:1,scale:1}} transition={{duration:.45}}>
        <div className="hero-copy"><span className="hero-overline"><Sparkles size={14}/> YOUR MONEY, YOUR MOMENT</span><h2>Make every rupee<br/>move with purpose.</h2><p>Track your habits, celebrate your progress, and give every goal a little more room to grow.</p></div>
        <div className="hero-balance"><span>YOUR AVAILABLE BALANCE</span><strong>{money(summary.balance)}</strong><small>✦ One thoughtful choice at a time</small></div>
      </motion.section>

      <section className="stats-grid">
        {cards.map((card,index)=>{const Icon=card.icon;return <motion.article key={card.label} className={`stat-card tone-${card.tone}`} initial={reduceMotion?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:index*.07,duration:.35}} whileHover={reduceMotion?{}:{y:-5}}>
          <div className="stat-top"><span className="stat-label">{card.label}</span><span className="stat-icon"><Icon size={17}/></span></div>
          <div className="stat-value">{card.count?card.value:money(card.value)}</div><div className="stat-note">{card.note}</div>
        </motion.article>})}
      </section>

      <section className="dashboard-grid">
        <motion.article className="surface-card" initial={reduceMotion?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.18,duration:.4}}>
          <div className="section-heading"><div><h3>Income vs expenses</h3><p>A snapshot of your money flow</p></div><span className="page-kicker">OVERVIEW</span></div>
          <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData} margin={{top:8,right:10,left:0,bottom:0}}><CartesianGrid stroke="#f0ebe7" vertical={false} strokeDasharray="4 5"/><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill:"#988d89",fontSize:11}}/><YAxis axisLine={false} tickLine={false} tick={{fill:"#a69b96",fontSize:10}} tickFormatter={v=>v>=1000?`₹${Math.round(v/1000)}k`:`₹${v}`}/><Tooltip formatter={v=>money(v)} contentStyle={{border:"1px solid #eee5e1",borderRadius:12,fontSize:12,boxShadow:"0 8px 24px #35221a12"}}/><Bar dataKey="amount" radius={[8,8,0,0]} fill="#8f5262" maxBarSize={58}/></BarChart></ResponsiveContainer></div>
        </motion.article>
        <motion.article className="quote-card" initial={reduceMotion?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.25,duration:.4}}>
          <div><Sparkles className="quote-icon" size={21}/><div className="quote-footer">A LITTLE DAILY INSPIRATION</div><blockquote>“{quote[0]}”</blockquote><cite>— {quote[1]}</cite></div>
          <div className="quote-footer">KEEP GROWING. KEEP GLOWING. 🌱</div>
        </motion.article>
      </section>

      <motion.section className="surface-card recent-card" initial={reduceMotion?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.3,duration:.4}}>
        <div className="section-heading"><div><h3>Recent activity</h3><p>Your latest income and expenses</p></div><button className="text-link" onClick={()=>navigate("/transactions")}>View all <ArrowRight size={14}/></button></div>
        {recent.length===0?<div className="empty-state"><span>🌷</span><h4>Your story starts here</h4><p>Add your first transaction and watch your financial picture come to life.</p><button className="primary-action" style={{marginTop:14}} onClick={()=>navigate("/transactions")}><Plus size={15}/> Add first transaction</button></div>:<div className="transaction-list">{recent.map(item=><div className="transaction-row" key={item.id}><div className="transaction-symbol">{categoryEmoji[item.category]||"✨"}</div><div><div className="transaction-name">{item.title}</div><div className="transaction-sub">{item.category} · {item.transaction_date}</div></div><div className={`transaction-amount ${item.type==="income"?"amount-income":"amount-expense"}`}>{item.type==="income"?"+":"−"}{money(item.amount)}</div></div>)}</div>}
      </motion.section>
    </div>
  );
}
