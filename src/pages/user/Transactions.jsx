import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Plus, Search, Pencil, Trash2, X, ArrowDownLeft, ArrowUpRight, ReceiptText, Wallet } from "lucide-react";
import { getTransactions, addTransaction, updateTransaction, deleteTransaction, calculateSummary } from "../../services/transactionService";

const blankForm=()=>({title:"",amount:"",type:"expense",category:"Food",transaction_date:new Date().toISOString().slice(0,10),notes:""});
const categories=["Food","Travel","Shopping","Education","Bills","Health","Salary","Other"];
const emoji={Food:"🍜",Travel:"✈️",Shopping:"🛍️",Education:"📚",Bills:"🧾",Health:"💊",Salary:"💼",Other:"✨"};
const money=value=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(value||0);

export default function Transactions(){
  const reduceMotion=useReducedMotion();
  const [items,setItems]=useState([]);
  const [form,setForm]=useState(blankForm);
  const [editingId,setEditingId]=useState(null);
  const [search,setSearch]=useState("");
  const [filter,setFilter]=useState("all");
  const [loading,setLoading]=useState(true);
  const [saving,setSaving]=useState(false);
  const [message,setMessage]=useState("");
  const [showForm,setShowForm]=useState(false);

  async function load(){try{setLoading(true);setItems(await getTransactions());}catch(e){setMessage(e.message||"Unable to load transactions.");}finally{setLoading(false);}}
  useEffect(()=>{load();},[]);
  const summary=calculateSummary(items);
  const filtered=useMemo(()=>items.filter(item=>{
    const q=search.toLowerCase();
    const matchesSearch=(item.title||"").toLowerCase().includes(q)||(item.category||"").toLowerCase().includes(q);
    const matchesType=filter==="all"||item.type===filter;
    return matchesSearch&&matchesType;
  }),[items,search,filter]);

  function change(e){setForm(v=>({...v,[e.target.name]:e.target.value}));}
  function startAdd(){setEditingId(null);setForm(blankForm());setMessage("");setShowForm(true);}
  function startEdit(item){setEditingId(item.id);setForm({title:item.title,amount:String(item.amount),type:item.type,category:item.category,transaction_date:item.transaction_date,notes:item.notes||""});setMessage("");setShowForm(true);window.scrollTo({top:0,behavior:"smooth"});}
  async function submit(e){e.preventDefault();if(!form.title.trim()||Number(form.amount)<=0){setMessage("Enter a title and an amount greater than zero.");return;}try{setSaving(true);setMessage("");if(editingId)await updateTransaction(editingId,form);else await addTransaction(form);setShowForm(false);setForm(blankForm());setEditingId(null);setMessage(editingId?"Transaction updated successfully.":"Transaction added successfully.");await load();}catch(err){setMessage(err.message||"Could not save transaction.");}finally{setSaving(false);}}
  async function remove(id){if(!window.confirm("Delete this transaction permanently?"))return;try{await deleteTransaction(id);setMessage("Transaction deleted.");await load();}catch(e){setMessage(e.message||"Could not delete transaction.");}}

  return <div className="transactions-page">
    <motion.div className="page-intro" initial={reduceMotion?false:{opacity:0,y:12}} animate={{opacity:1,y:0}}><div><span className="page-kicker">YOUR MONEY JOURNAL</span><h2>Transactions ✦</h2><p>Every little detail adds up. Keep your money story clear.</p></div><button className="primary-action" onClick={startAdd}><Plus size={16}/> New transaction</button></motion.div>
    {message&&<div className="transaction-message" role="status">{message}<button onClick={()=>setMessage("")} aria-label="Dismiss message"><X size={15}/></button></div>}

    <div className="txn-summary-grid">
      {[["Income",summary.income,ArrowDownLeft,"income"],["Expenses",summary.expenses,ArrowUpRight,"expense"],["Balance",summary.balance,Wallet,"balance"]].map(([label,value,Icon,tone])=><motion.div className={`txn-summary-card ${tone}`} key={label} whileHover={reduceMotion?{}:{y:-3}}><span className="txn-summary-icon"><Icon size={18}/></span><span className="txn-summary-label">{label}</span><strong>{money(value)}</strong></motion.div>)}
    </div>

    {showForm&&<motion.form className="txn-form-card" onSubmit={submit} initial={reduceMotion?false:{opacity:0,y:15,scale:.99}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-8}} transition={{duration:.25}}>
      <div className="txn-form-heading"><div><span className="page-kicker">{editingId?"UPDATE ENTRY":"NEW ENTRY"}</span><h3>{editingId?"Edit transaction":"Add a transaction"}</h3></div><button type="button" className="icon-close" onClick={()=>{setShowForm(false);setEditingId(null);setForm(blankForm());}} aria-label="Close form"><X size={18}/></button></div>
      <div className="txn-type-toggle"><button type="button" className={form.type==="expense"?"selected expense":""} onClick={()=>setForm(v=>({...v,type:"expense",category:v.category==="Salary"?"Food":v.category}))}><ArrowUpRight size={16}/> Expense</button><button type="button" className={form.type==="income"?"selected income":""} onClick={()=>setForm(v=>({...v,type:"income",category:v.category==="Food"?"Salary":v.category}))}><ArrowDownLeft size={16}/> Income</button></div>
      <div className="txn-fields">
        <label>Title<input name="title" value={form.title} onChange={change} placeholder="e.g. Monthly groceries" required/></label>
        <label>Amount (₹)<input name="amount" type="number" min="0.01" step="0.01" value={form.amount} onChange={change} placeholder="0.00" required/></label>
        <label>Category<select name="category" value={form.category} onChange={change}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
        <label>Date<input name="transaction_date" type="date" value={form.transaction_date} onChange={change} required/></label>
        <label className="txn-notes">Notes (optional)<input name="notes" value={form.notes} onChange={change} placeholder="Add a little detail…"/></label>
      </div>
      <div className="txn-form-actions"><button type="button" className="secondary-action" onClick={()=>{setShowForm(false);setEditingId(null);setForm(blankForm());}}>Cancel</button><button type="submit" className="primary-action" disabled={saving}>{saving?"Saving…":editingId?"Save changes":"Add transaction"}</button></div>
    </motion.form>}

    <section className="surface-card txn-history">
      <div className="section-heading"><div><h3>All activity</h3><p>{filtered.length} {filtered.length===1?"entry":"entries"} in your records</p></div><span className="txn-history-icon"><ReceiptText size={18}/></span></div>
      <div className="txn-toolbar"><div className="txn-search"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by title or category…"/></div><select className="txn-filter" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All types</option><option value="income">Income only</option><option value="expense">Expenses only</option></select></div>
      {loading?<div className="empty-state">Loading your entries…</div>:filtered.length===0?<div className="empty-state"><span>🪴</span><h4>No transactions found</h4><p>Try another search or add a new transaction.</p><button className="primary-action" style={{marginTop:12}} onClick={startAdd}><Plus size={15}/> Add transaction</button></div>:<div className="txn-table-wrap"><table className="txn-table"><thead><tr><th>DETAILS</th><th>CATEGORY</th><th>DATE</th><th>AMOUNT</th><th>ACTIONS</th></tr></thead><tbody>{filtered.map(item=><tr key={item.id}><td><div className="txn-table-title"><span>{emoji[item.category]||"✨"}</span><strong>{item.title}</strong></div>{item.notes&&<small className="txn-note-text">{item.notes}</small>}</td><td><span className="category-pill">{item.category}</span></td><td>{item.transaction_date}</td><td className={item.type==="income"?"amount-income":"amount-expense"}>{item.type==="income"?"+":"−"}{money(item.amount)}</td><td><div className="txn-row-actions"><button onClick={()=>startEdit(item)} aria-label={`Edit ${item.title}`} title="Edit"><Pencil size={15}/></button><button onClick={()=>remove(item.id)} aria-label={`Delete ${item.title}`} title="Delete"><Trash2 size={15}/></button></div></td></tr>)}</tbody></table></div>}
    </section>
  </div>;
}
function WalletIcon({size=18}){return <ReceiptText size={size}/>}
