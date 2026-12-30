"use client";
import {useEffect,useState} from "react";
type Transaction={id:string;type:"expense"|"income";amount_cents:number;transaction_date:string;category:string;notes:string|null};
type Dashboard={income:number;expenses:number;balance:number;recent:Transaction[]};
const expenseCategories=["Groceries","Rent","Utilities","Transport","Dining","Shopping","Health","Other"];
const incomeCategories=["Salary","Freelance","Gift","Other"];
const money=(n:number)=>`$${(n/100).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}`;
export default function Dashboard(){
 const[d,setD]=useState<Dashboard|null>(null);
 const[error,setError]=useState("");
 const[type,setType]=useState<"expense"|"income">("expense");
 const[category,setCategory]=useState(expenseCategories[0]);
 const[loading,setLoading]=useState(false);
 async function load(){const r=await fetch("/api/dashboard");const x=await r.json();if(!r.ok)setError(x.error||"Unable to load");else setD(x);}
 useEffect(()=>{load()},[]);
 function changeType(v:"expense"|"income"){setType(v);setCategory(v==="expense"?expenseCategories[0]:incomeCategories[0]);}
 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();setLoading(true);setError("");
  const f=new FormData(e.currentTarget);
  const amount=Number(f.get("amount"));
  const body={type,amount_cents:Math.round(amount*100),transaction_date:String(f.get("date")),category:String(f.get("category")),notes:String(f.get("notes")||"")||null};
  const r=await fetch("/api/transactions",{method:"POST",headers:{contentType:"application/json"},body:JSON.stringify(body)});
  if(!r.ok)setError((await r.json()).error||"Unable to save");else{e.currentTarget.reset();await load();}
  setLoading(false);
 }
 async function remove(id:string){if(!confirm("Delete this transaction?"))return;const r=await fetch(`/api/transactions/${id}`,{method:"DELETE"});if(r.ok)await load();else setError("Unable to delete");}
 if(!d&&!error)return <p className="text-slate-500">Loading...</p>;
 return <div className="space-y-8">
  <div><h1 className="text-2xl font-bold">My money</h1><p className="mt-1 text-sm text-slate-500">A simple view of what came in and what went out.</p></div>
  {error&&<p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
  <div className="grid gap-3 sm:grid-cols-3">
   <div className="card"><p className="text-sm text-slate-500">Balance</p><p className="mt-2 text-2xl font-bold">{money(d?.balance||0)}</p></div>
   <div className="card"><p className="text-sm text-slate-500">Income</p><p className="mt-2 text-2xl font-bold text-emerald-600">{money(d?.income||0)}</p></div>
   <div className="card"><p className="text-sm text-slate-500">Expenses</p><p className="mt-2 text-2xl font-bold text-red-600">{money(d?.expenses||0)}</p></div>
  </div>
  <form onSubmit={submit} className="card space-y-4">
   <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
    <button type="button" onClick={()=>changeType("expense")} className={`rounded-lg py-2 text-sm font-semibold ${type==="expense"?"bg-white shadow dark:bg-slate-700":"text-slate-500"}`}>Expense</button>
    <button type="button" onClick={()=>changeType("income")} className={`rounded-lg py-2 text-sm font-semibold ${type==="income"?"bg-white shadow dark:bg-slate-700":"text-slate-500"}`}>Income</button>
   </div>
   <div className="grid gap-3 sm:grid-cols-2"><div><label className="label">Amount</label><input className="input" name="amount" type="number" step=".01" min=".01" required placeholder="0.00"/></div><div><label className="label">Date</label><input className="input" name="date" type="date" defaultValue={new Date().toISOString().slice(0,10)} required/></div></div>
   <div><label className="label">Category</label><select className="input" name="category" value={category} onChange={e=>setCategory(e.target.value)}>{(type==="expense"?expenseCategories:incomeCategories).map(x=><option key={x}>{x}</option>)}</select></div>
   <div><label className="label">Notes <span className="text-slate-400">(optional)</span></label><input className="input" name="notes" placeholder="e.g. weekly groceries"/></div>
   <button disabled={loading} className="btn-primary w-full">{loading?"Saving...":`Add ${type}`}</button>
  </form>
  <section><h2 className="mb-3 text-lg font-semibold">Recent</h2><div className="card divide-y p-0">{!d?.recent.length?<p className="p-5 text-sm text-slate-500">No transactions yet.</p>:d.recent.map(x=><div key={x.id} className="flex items-center justify-between gap-3 p-4"><div><p className="font-medium">{x.category}</p><p className="text-xs text-slate-500">{x.transaction_date}{x.notes?` · ${x.notes}`:""}</p></div><div className="flex items-center gap-4"><span className={`font-semibold ${x.type==="income"?"text-emerald-600":"text-red-600"}`}>{x.type==="income"?"+":"−"}{money(x.amount_cents)}</span><button onClick={()=>remove(x.id)} className="text-xs text-slate-400 hover:text-red-600">Delete</button></div></div>)}</div></section>
 </div>
}
