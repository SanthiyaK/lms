import { useState } from 'react';
import api from '../api';

export default function CreateInstructor(){
  const [form,setForm]=useState({name:'',email:''});

  const submit=async(e)=>{
    e.preventDefault();
    try{
      await api.post('/instructors', form);
      alert('Instructor created');
      window.location.href='/create-course';
    }catch(err){
      alert(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div>
      <h2>Create Instructor</h2>
      <form onSubmit={submit}>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /><br/>
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /><br/>
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
