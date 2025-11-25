import { useState } from 'react';
import api from '../api';

export default function Register(){
  const [form,setForm]=useState({name:'',email:'',password:'',role:'student'});
  const submit=async(e)=>{
    e.preventDefault();
    try{
      await api.post('/auth/register',form);
      alert('Registered – please login');
      window.location.href='/login';
    }catch(err){
      alert(err.response?.data?.message || 'Register failed');
    }
  };
  return (
    <div style={{ padding: 20 }}>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input 
          placeholder="Name" 
          value={form.name} 
          onChange={e=>setForm({...form,name:e.target.value})} 
          style={{ marginBottom: 10, padding: 8, width: 300 }}
        /><br/>
        <input 
          placeholder="Email" 
          value={form.email} 
          onChange={e=>setForm({...form,email:e.target.value})} 
          style={{ marginBottom: 10, padding: 8, width: 300 }}
        /><br/>
        <input 
          type="password" 
          placeholder="Password" 
          value={form.password} 
          onChange={e=>setForm({...form,password:e.target.value})} 
          style={{ marginBottom: 10, padding: 8, width: 300 }}
        /><br/>
        <select 
          value={form.role} 
          onChange={e=>setForm({...form,role:e.target.value})}
          style={{ marginBottom: 10, padding: 8, width: 320 }}
        >
          <option value="student">Student</option>
          <option value="instructor">Instructor</option>
          <option value="admin">Admin</option>
        </select><br/>
        <button type="submit" style={{ padding: '10px 20px' }}>Register</button>
      </form>
    </div>
  );
}