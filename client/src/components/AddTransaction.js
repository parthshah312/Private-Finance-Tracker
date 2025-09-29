import React, { useState } from 'react';
import API from '../api';
export default function AddTransaction({onAdd}){
  const [type,setType]=useState('expense'); const [amount,setAmount]=useState(''); const [category,setCategory]=useState('General'); const [note,setNote]=useState('');
  const submit = async e => {
    e.preventDefault();
    const payload = { type, amount: Number(amount), category, note, date: new Date() };
    const res = await API.post('/transactions', payload);
    onAdd(res.data);
    setAmount(''); setNote('');
  };
  return (
    <form onSubmit={submit} className="card">
      <div style={{display:'flex',gap:8}}>
        <select value={type} onChange={e=>setType(e.target.value)}>
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <input placeholder="Amount" value={amount} onChange={e=>setAmount(e.target.value)} />
        <input placeholder="Category" value={category} onChange={e=>setCategory(e.target.value)} />
        <button type="submit">Add</button>
      </div>
      <input placeholder="Note (optional)" value={note} onChange={e=>setNote(e.target.value)} style={{width:'100%',marginTop:8}}/>
    </form>
  );
}
