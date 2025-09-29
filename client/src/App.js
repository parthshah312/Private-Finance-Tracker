import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
export default function App(){
  const [user, setUser] = useState(null);
  useEffect(()=>{ const s = localStorage.getItem('user'); if(s) setUser(JSON.parse(s)); },[]);
  return (
    <div style={{fontFamily:'Arial, sans-serif', padding:20}}>
      <h2>Personal Finance Tracker</h2>
      {user ? <Dashboard user={user} onLogout={()=>{localStorage.removeItem('user'); setUser(null);}} /> : <Login onLogin={u=>{localStorage.setItem('user', JSON.stringify(u)); setUser(u);}} />}
    </div>
  );
}
