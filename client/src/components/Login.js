import React, { useState } from 'react';
import API from '../api';
export default function Login({onLogin}){
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [name,setName]=useState('');
  const [isRegister,setIsRegister]=useState(false); const [err,setErr]=useState('');
  const submit = async e => {
    e.preventDefault();
    try{
      const url = isRegister ? '/auth/register' : '/auth/login';
      const payload = isRegister ? {name,email,password} : {email,password};
      const res = await API.post(url, payload);
      API.defaults.headers.common['x-auth-token'] = res.data.token;
      onLogin(res.data.user);
    }catch(e){ setErr(e.response?.data?.msg || 'Error'); }
  };
  return (
    <div style={{maxWidth:420}}>
      <h3>{isRegister ? 'Register' : 'Login'}</h3>
      <form onSubmit={submit} className="card">
        {isRegister && <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} style={{width:'100%',marginBottom:8}}/>}
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} style={{width:'100%',marginBottom:8}}/>
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} style={{width:'100%',marginBottom:8}}/>
        <div style={{display:'flex',gap:8}}>
          <button type="submit">{isRegister ? 'Create account' : 'Login'}</button>
          <button type="button" onClick={()=>setIsRegister(s=>!s)}>{isRegister ? 'Have account?' : 'Register'}</button>
        </div>
        {err && <div style={{color:'red',marginTop:8}}>{err}</div>}
      </form>
    </div>
  );
}
