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
    <div>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /><br/>
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /><br/>
        <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} /><br/>
        <select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
          <option value="student">Student</option>
          <option value="instructor">Instructor</option>
          <option value="admin">Admin</option>
        </select><br/>
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
