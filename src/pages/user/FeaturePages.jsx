
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Wallet, PiggyBank, ChartNoAxesCombined, Trophy, Bell,
  Sparkles, Plus, Trash2, Target, TrendingUp, IndianRupee,
  CheckCircle2, CalendarDays, ArrowUpRight, Download,
  X, CircleCheck, Clock3
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./FinanceHub.css";

const config = {
  budgets: {
    title: "Budget Management",
    subtitle: "Give every rupee a purpose.",
    icon: Wallet,
    emoji: "💰",
    quote: "A budget is telling your money where to go.",
  },
  savings: {
    title: "Savings Goals",
    subtitle: "Little steps create big achievements.",
    icon: PiggyBank,
    emoji: "🌱",
    quote: "Small savings today create bigger possibilities tomorrow.",
  },
  reports: {
    title: "Financial Reports",
    subtitle: "Understand your financial progress.",
    icon: ChartNoAxesCombined,
    emoji: "📊",
    quote: "Understanding your money is the first step towards managing it.",
  },
  achievements: {
    title: "Achievements",
    subtitle: "Celebrate your financial progress.",
    icon: Trophy,
    emoji: "🏆",
    quote: "Every positive financial habit deserves recognition.",
  },
  reminders: {
    title: "Reminders",
    subtitle: "Stay consistent with your financial goals.",
    icon: Bell,
    emoji: "🔔",
    quote: "Consistency turns small actions into lasting habits.",
  },
};

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);

function loadData(key, fallback = []) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function StatCard({ icon: Icon, label, value, note }) {
  return (
    <motion.article
      className="fh-stat-card"
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <div className="fh-stat-icon"><Icon size={21} /></div>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </motion.article>
  );
}

function EmptyState({ emoji, title, description }) {
  return (
    <div className="fh-empty">
      <span>{emoji}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

export default function FeaturePage({ type }) {
  const { user } = useAuth();
  const feature = config[type];

  const storageKey = `expensa_features_${user?.id || user?.email || "guest"}`;

  const [data, setData] = useState(() => loadData(storageKey, {
    budgets: [],
    savings: [],
    reminders: [],
  }));

  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState({});
  const [savingId, setSavingId] = useState(null);
  const [savingAmount, setSavingAmount] = useState("");

  useEffect(() => {
    setData(loadData(storageKey, {
      budgets: [],
      savings: [],
      reminders: [],
    }));
    setFormOpen(false);
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(data));
  }, [data, storageKey]);

  const budgets = data.budgets || [];
  const savings = data.savings || [];
  const reminders = data.reminders || [];

  const totalBudget = budgets.reduce(
    (sum, item) => sum + Number(item.limit || 0), 0
  );

  const totalSpent = budgets.reduce(
    (sum, item) => sum + Number(item.spent || 0), 0
  );

  const totalSaved = savings.reduce(
    (sum, item) => sum + Number(item.saved || 0), 0
  );

  const totalTarget = savings.reduce(
    (sum, item) => sum + Number(item.target || 0), 0
  );

  const achievements = [
    {
      title: "First Budget",
      description: "Create your first monthly budget.",
      emoji: "🎯",
      unlocked: budgets.length >= 1,
    },
    {
      title: "Savings Starter",
      description: "Create your first savings goal.",
      emoji: "🌱",
      unlocked: savings.length >= 1,
    },
    {
      title: "Goal Achiever",
      description: "Complete a savings goal.",
      emoji: "🏆",
      unlocked: savings.some(item => Number(item.saved) >= Number(item.target)),
    },
    {
      title: "Budget Planner",
      description: "Create three or more budgets.",
      emoji: "📊",
      unlocked: budgets.length >= 3,
    },
    {
      title: "Dream Builder",
      description: "Create three savings goals.",
      emoji: "✨",
      unlocked: savings.length >= 3,
    },
    {
      title: "Consistent Planner",
      description: "Create your first reminder.",
      emoji: "🔔",
      unlocked: reminders.length >= 1,
    },
  ];

  const unlocked = achievements.filter(item => item.unlocked).length;

  const reportRows = useMemo(() => [
    ...budgets.map(item => ({
      type: "Budget",
      name: item.name,
      planned: Number(item.limit || 0),
      actual: Number(item.spent || 0),
    })),
    ...savings.map(item => ({
      type: "Savings",
      name: item.name,
      planned: Number(item.target || 0),
      actual: Number(item.saved || 0),
    })),
  ], [budgets, savings]);

  if (!feature) return null;

  const Icon = feature.icon;

  function updateForm(field, value) {
    setForm(previous => ({ ...previous, [field]: value }));
  }

  function openForm() {
    setForm({});
    setFormOpen(true);
  }

  function addRecord(event) {
    event.preventDefault();

    if (type === "budgets") {
      if (!form.name?.trim() || Number(form.limit) <= 0) return;

      setData(previous => ({
        ...previous,
        budgets: [
          ...previous.budgets,
          {
            id: crypto.randomUUID(),
            name: form.name.trim(),
            category: form.category || "Other",
            limit: Number(form.limit),
            spent: 0,
          },
        ],
      }));
    }

    if (type === "savings") {
      if (!form.name?.trim() || Number(form.target) <= 0) return;

      setData(previous => ({
        ...previous,
        savings: [
          ...previous.savings,
          {
            id: crypto.randomUUID(),
            name: form.name.trim(),
            target: Number(form.target),
            saved: 0,
            deadline: form.deadline || "",
          },
        ],
      }));
    }

    if (type === "reminders") {
      if (!form.title?.trim() || !form.date) return;

      setData(previous => ({
        ...previous,
        reminders: [
          ...previous.reminders,
          {
            id: crypto.randomUUID(),
            title: form.title.trim(),
            date: form.date,
            category: form.category || "Personal",
          },
        ],
      }));
    }

    setForm({});
    setFormOpen(false);
  }

  function removeRecord(collection, id) {
    setData(previous => ({
      ...previous,
      [collection]: previous[collection].filter(item => item.id !== id),
    }));
  }

  function addSavings(id) {
    const amount = Number(savingAmount);
    if (!amount || amount <= 0) return;

    setData(previous => ({
      ...previous,
      savings: previous.savings.map(item =>
        item.id === id
          ? { ...item, saved: Number(item.saved) + amount }
          : item
      ),
    }));

    setSavingAmount("");
    setSavingId(null);
  }

  function exportReport() {
    const header = ["Type", "Name", "Target / Budget", "Saved / Spent"];
    const rows = reportRows.map(row => [
      row.type,
      row.name,
      row.planned,
      row.actual,
    ]);

    const csv = [header, ...rows]
      .map(row => row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "EXPENSA-financial-summary.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <motion.main
      className="fh-page"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Hero */}
      <section className="fh-hero">
        <div className="fh-hero-icon"><Icon size={26} /></div>
        <span className="fh-eyebrow">
          <Sparkles size={14} /> EXPENSA · YOUR FINANCIAL JOURNEY
        </span>
        <h2>{feature.emoji} {feature.title}</h2>
        <p>{feature.subtitle}</p>
        <div className="fh-quote">
          “{feature.quote}”
          <small>— EXPENSA daily note</small>
        </div>
      </section>

      {/* BUDGETS */}
      {type === "budgets" && (
        <>
          <div className="fh-summary-grid">
            <StatCard icon={Wallet} label="Total planned budget"
              value={money(totalBudget)} note="Across all categories" />
            <StatCard icon={TrendingUp} label="Total recorded spending"
              value={money(totalSpent)} note="Manually recorded here" />
            <StatCard icon={IndianRupee} label="Remaining budget"
              value={money(totalBudget - totalSpent)} note="Planned minus recorded" />
          </div>

          <div className="fh-section-head">
            <div><h3>Your monthly budgets</h3><p>Set limits and monitor recorded spending.</p></div>
            <button className="fh-primary" onClick={openForm}><Plus size={17}/> Add budget</button>
          </div>

          {formOpen && (
            <form className="fh-form" onSubmit={addRecord}>
              <label>Budget name<input required value={form.name || ""} onChange={e => updateForm("name", e.target.value)} placeholder="Example: Groceries"/></label>
              <label>Monthly limit (₹)<input required type="number" min="1" value={form.limit || ""} onChange={e => updateForm("limit", e.target.value)} placeholder="10000"/></label>
              <label>Category<select value={form.category || "Food"} onChange={e => updateForm("category", e.target.value)}><option>Food</option><option>Shopping</option><option>Travel</option><option>Education</option><option>Bills</option><option>Other</option></select></label>
              <div className="fh-form-actions"><button type="button" className="fh-secondary" onClick={() => setFormOpen(false)}>Cancel</button><button className="fh-primary">Save budget</button></div>
            </form>
          )}

          <div className="fh-card-grid">
            {budgets.map(item => {
              const percent = Math.min(100, item.limit ? item.spent / item.limit * 100 : 0);
              return (
                <motion.article layout className="fh-item-card" key={item.id}>
                  <div className="fh-item-top"><span className="fh-chip">{item.category}</span><button className="fh-icon-btn" onClick={() => removeRecord("budgets", item.id)} aria-label="Delete budget"><Trash2 size={17}/></button></div>
                  <h3>{item.name}</h3>
                  <strong>{money(item.spent)} <small>of {money(item.limit)}</small></strong>
                  <div className="fh-progress"><i style={{ width: `${percent}%` }}/></div>
                  <p>{Math.round(percent)}% of budget recorded · {money(Math.max(0, item.limit - item.spent))} remaining</p>
                  <form className="fh-inline-update" onSubmit={e => {
                    e.preventDefault();
                    const amount = Number(e.currentTarget.amount.value);
                    if (!amount || amount <= 0) return;
                    setData(previous => ({
                      ...previous,
                      budgets: previous.budgets.map(b => b.id === item.id ? { ...b, spent: Number(b.spent) + amount } : b),
                    }));
                    e.currentTarget.reset();
                  }}>
                    <label>Record spending<input name="amount" type="number" min="1" placeholder="Amount in ₹" required/></label>
                    <button type="submit">Add</button>
                  </form>
                </motion.article>
              );
            })}
            {budgets.length === 0 && <EmptyState emoji="💰" title="Start your first budget" description="Create a category budget to begin tracking your spending."/>}
          </div>
        </>
      )}

      {/* SAVINGS */}
      {type === "savings" && (
        <>
          <div className="fh-summary-grid">
            <StatCard icon={PiggyBank} label="Total saved" value={money(totalSaved)} note="Across your goals"/>
            <StatCard icon={Target} label="Total target" value={money(totalTarget)} note="Your savings ambitions"/>
            <StatCard icon={TrendingUp} label="Overall progress" value={`${totalTarget ? Math.round(totalSaved / totalTarget * 100) : 0}%`} note="Towards all goals"/>
          </div>

          <div className="fh-section-head">
            <div><h3>Your savings goals</h3><p>Build your dreams one contribution at a time.</p></div>
            <button className="fh-primary" onClick={openForm}><Plus size={17}/> New goal</button>
          </div>

          {formOpen && (
            <form className="fh-form" onSubmit={addRecord}>
              <label>Goal name<input required value={form.name || ""} onChange={e => updateForm("name", e.target.value)} placeholder="Example: New laptop"/></label>
              <label>Target amount (₹)<input required type="number" min="1" value={form.target || ""} onChange={e => updateForm("target", e.target.value)} placeholder="50000"/></label>
              <label>Target date<input type="date" value={form.deadline || ""} onChange={e => updateForm("deadline", e.target.value)}/></label>
              <div className="fh-form-actions"><button type="button" className="fh-secondary" onClick={() => setFormOpen(false)}>Cancel</button><button className="fh-primary">Create goal</button></div>
            </form>
          )}

          <div className="fh-card-grid">
            {savings.map(item => {
              const percent = Math.min(100, item.target ? item.saved / item.target * 100 : 0);
              return (
                <motion.article layout className="fh-item-card" key={item.id}>
                  <div className="fh-item-top"><span className="fh-chip">{percent >= 100 ? "Goal completed" : "In progress"}</span><button className="fh-icon-btn" onClick={() => removeRecord("savings", item.id)} aria-label="Delete goal"><Trash2 size={17}/></button></div>
                  <h3>{item.name}</h3>
                  <strong>{money(item.saved)} <small>of {money(item.target)}</small></strong>
                  <div className="fh-progress"><i style={{ width: `${percent}%` }}/></div>
                  <p>{Math.round(percent)}% completed {item.deadline ? `· Target ${item.deadline}` : ""}</p>
                  {savingId === item.id ? (
                    <form className="fh-inline-update" onSubmit={e => { e.preventDefault(); addSavings(item.id); }}>
                      <label>Add savings (₹)<input type="number" min="1" value={savingAmount} onChange={e => setSavingAmount(e.target.value)} required/></label>
                      <button type="submit">Save</button>
                      <button type="button" onClick={() => setSavingId(null)}>×</button>
                    </form>
                  ) : (
                    <button className="fh-secondary" onClick={() => setSavingId(item.id)}><Plus size={15}/> Add savings</button>
                  )}
                </motion.article>
              );
            })}
            {savings.length === 0 && <EmptyState emoji="🌱" title="Create your first savings goal" description="Choose something you want to save for and start building towards it."/>}
          </div>
        </>
      )}

      {/* REPORTS */}
      {type === "reports" && (
        <>
          <div className="fh-summary-grid">
            <StatCard icon={Wallet} label="Budget allocation" value={money(totalBudget)} note="Total planned budgets"/>
            <StatCard icon={TrendingUp} label="Recorded spending" value={money(totalSpent)} note="Entered in budget cards"/>
            <StatCard icon={PiggyBank} label="Savings progress" value={money(totalSaved)} note={`Of ${money(totalTarget)} target`}/>
          </div>

          <section className="fh-export-panel">
            <div><h3>Your financial overview</h3><p>Export the budget and savings records entered in EXPENSA.</p></div>
            <button className="fh-primary" onClick={exportReport}><Download size={17}/> Export CSV</button>
          </section>

          <div className="fh-section-head"><div><h3>Financial records</h3><p>Summary of your budgets and savings goals.</p></div></div>

          <div className="fh-table-wrap">
            <table>
              <thead><tr><th>Type</th><th>Name</th><th>Target / Budget</th><th>Saved / Spent</th></tr></thead>
              <tbody>
                {reportRows.map((row, index) => <tr key={`${row.type}-${index}`}><td>{row.type}</td><td>{row.name}</td><td>{money(row.planned)}</td><td>{money(row.actual)}</td></tr>)}
                {reportRows.length === 0 && <tr><td colSpan="4">Add budgets or savings goals to see your report here.</td></tr>}
              </tbody>
            </table>
          </div>
          <p className="fh-disclaimer">This report currently summarizes the budgets and savings goals saved in this feature. It is not yet a complete export of your Supabase transaction history.</p>
        </>
      )}

      {/* ACHIEVEMENTS */}
      {type === "achievements" && (
        <>
          <section className="fh-achievement-score">
            <Trophy size={34}/>
            <div><strong>{unlocked} / {achievements.length}</strong><span>Achievements unlocked</span></div>
            <div className="fh-progress"><i style={{ width: `${unlocked / achievements.length * 100}%` }}/></div>
          </section>

          <div className="fh-section-head"><div><h3>Your milestones</h3><p>Keep building positive financial habits.</p></div></div>

          <div className="fh-card-grid">
            {achievements.map(item => (
              <motion.article whileHover={{ y: -4 }} className={`fh-achievement ${item.unlocked ? "is-unlocked" : ""}`} key={item.title}>
                <span>{item.emoji}</span>
                <div><h3>{item.title}</h3><p>{item.description}</p></div>
                {item.unlocked ? <b><CheckCircle2 size={20}/></b> : <Clock3 size={19}/>}
              </motion.article>
            ))}
          </div>
        </>
      )}

      {/* REMINDERS */}
      {type === "reminders" && (
        <>
          <div className="fh-reminder-info">
            <Bell size={26}/>
            <div><strong>Keep important dates in sight</strong><p>These reminders are saved in this browser for your account. They do not send background notifications yet.</p></div>
          </div>

          <div className="fh-section-head">
            <div><h3>Your reminders</h3><p>Keep track of bills, goals and important financial dates.</p></div>
            <button className="fh-primary" onClick={openForm}><Plus size={17}/> Add reminder</button>
          </div>

          {formOpen && (
            <form className="fh-form" onSubmit={addRecord}>
              <label>Reminder title<input required value={form.title || ""} onChange={e => updateForm("title", e.target.value)} placeholder="Example: Electricity bill"/></label>
              <label>Date<input required type="date" min={new Date().toISOString().slice(0, 10)} value={form.date || ""} onChange={e => updateForm("date", e.target.value)}/></label>
              <label>Category<select value={form.category || "Bills"} onChange={e => updateForm("category", e.target.value)}><option>Bills</option><option>Savings</option><option>Budget</option><option>Personal</option></select></label>
              <div className="fh-form-actions"><button type="button" className="fh-secondary" onClick={() => setFormOpen(false)}>Cancel</button><button className="fh-primary">Save reminder</button></div>
            </form>
          )}

          <div className="fh-reminder-list">
            {reminders.slice().sort((a, b) => a.date.localeCompare(b.date)).map(item => (
              <motion.article layout className="fh-item-card fh-reminder-row" key={item.id}>
                <div className="fh-reminder-date"><CalendarDays size={20}/><strong>{item.date}</strong></div>
                <div className="fh-reminder-title"><h3>{item.title}</h3><span className="fh-chip">{item.category}</span></div>
                <button className="fh-icon-btn" onClick={() => removeRecord("reminders", item.id)} aria-label="Delete reminder"><Trash2 size={18}/></button>
              </motion.article>
            ))}
            {reminders.length === 0 && <EmptyState emoji="🔔" title="No reminders yet" description="Add an upcoming bill or savings reminder to stay organised."/>}
          </div>
        </>
      )}
    </motion.main>
  );
}
