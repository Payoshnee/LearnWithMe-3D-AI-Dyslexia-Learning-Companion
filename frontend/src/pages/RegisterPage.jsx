import { useState } from 'react'
const API = import.meta.env.VITE_API_BASE_URL || 'https://dyslexialearn-api.onrender.com'
export default function RegisterPage() {
 const [form,setForm]=useState({name:'',email:'',password:''});const [error,setError]=useState('')
 const register=async event=>{event.preventDefault();setError('');try{const response=await fetch(`${API}/api/auth/register`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});const data=await response.json();if(!response.ok)throw Error(data.detail||'Registration failed.');localStorage.setItem('learnwithme_token',data.token);location.assign('/choose')}catch(e){setError(e.message)}}
 return <main className="auth"><form onSubmit={register}><p className="eyebrow">Parent / guardian area</p><h1>Create your family account</h1><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input type="password" minLength="8" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>{error&&<p className="error">{error}</p>}<button className="primary">Create account</button></form></main>
}
