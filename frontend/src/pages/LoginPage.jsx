import { useState } from 'react'

const API = import.meta.env.VITE_API_BASE_URL || 'https://dyslexialearn-api.onrender.com'
export default function LoginPage() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [error,setError]=useState('')
  const login=async event=>{event.preventDefault();setError('');try{const response=await fetch(`${API}/api/auth/login`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});const data=await response.json();if(!response.ok)throw Error(data.detail||'Sign in failed.');localStorage.setItem('learnwithme_token',data.token);location.assign('/choose')}catch(e){setError(e.message)}}
  return <main className="auth"><form onSubmit={login}><p className="eyebrow">LearnWithMe parent area</p><h1>Welcome back</h1><label>Email<input value={email} onChange={e=>setEmail(e.target.value)} type="email" required/></label><label>Password<input value={password} onChange={e=>setPassword(e.target.value)} type="password" required/></label>{error&&<p className="error">{error}</p>}<button className="primary">Sign in</button></form></main>
}
