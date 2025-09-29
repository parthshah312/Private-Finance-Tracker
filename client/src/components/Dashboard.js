import React, { useState, useEffect } from 'react';
import API from '../api';
import AddTx from './AddTransaction';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function Dashboard({user, onLogout}){
  const [txs,setTxs]=useState([]); const [summary,setSummary]=useState([]);
  useEffect(()=>{ if(user){ API.defaults.headers.common['x-auth-token'] = localStorage.getItem('token') || ''; fetchTxs(); fetchSummary(); } },[user]);
  const fetchTxs = async ()=>{ const res = await API.get('/transactions'); setTxs(res.data); };
  const fetchSummary = async ()=>{ const res = await API.get('/transactions/summary'); setSummary(res.data); };
  const onAdd = tx=>{ setTxs(s=>[tx,...s]); fetchSummary(); };
  const remove = async id=>{ await API.delete('/transactions/'+id); setTxs(s=>s.filter(t=>t._id!==id)); fetchSummary(); };
  // prepare chart data: group by month-year sum of expenses
  const labels = summary.map(s=>`${s._id.year}-${String(s._id.month).padStart(2,'0')}`);
  const dataMap = {};
  summary.forEach(s=>{
    const key = `${s._id.year}-${String(s._id.month).padStart(2,'0')}-${s._id.type}`;
    dataMap[key] = s.total;
  });
  const income = labels.map(l=> dataMap[`${l}-income`] || 0);
  const expense = labels.map(l=> dataMap[`${l}-expense`] || 0);
  const data = { labels, datasets: [{ label:'Income', data: income }, { label:'Expense', data: expense }] };
  return (
    <div style={{maxWidth:900}}>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>
          <strong>{user.name}</strong><div style={{fontSize:12}}>{user.email}</div>
        </div>
        <div>
          <button onClick={onLogout}>Logout</button>
        </div>
      </div>

      <div style={{display:'flex',gap:12, marginTop:12}}>
        <div style={{flex:1}}>
          <AddTx onAdd={onAdd} />
          <h4>Transactions</h4>
          {txs.map(t=>(
            <div key={t._id} className="card" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <div>
                <div><strong>{t.type.toUpperCase()}</strong> • {t.category} • ${t.amount}</div>
                <div style={{fontSize:12}}>{new Date(t.date).toLocaleString()}</div>
              </div>
              <div>
                <button onClick={()=>remove(t._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
        <div style={{width:420}}>
          <h4>Monthly Summary</h4>
          <Bar data={data} />
        </div>
      </div>
    </div>
  );
}
