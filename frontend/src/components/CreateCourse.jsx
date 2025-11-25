import { useEffect, useState } from 'react';
import api from '../api';

export default function CreateCourse(){
  const [form,setForm]=useState({title:'',description:'',instructor:''});
  const [instructors,setInstructors]=useState([]);

  useEffect(()=>{
    api.get('/instructors')
       .then(r=>setInstructors(r.data))
       .catch(console.error);
  },[]);

  const submit=async(e)=>{
    e.preventDefault();
    try{
      await api.post('/courses',form);
      alert('Course created');
      window.location.href='/courses';
    }catch(err){
      alert(err.response?.data?.message || 'Error');
    }
  };

  return (
    <div>
      <h2>Create Course</h2>
      <form onSubmit={submit}>
        <input placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} /><br/>
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} rows={4} style={{width:300}} /><br/>
        <select value={form.instructor} onChange={e=>setForm({...form,instructor:e.target.value})}>
          <option value="">Select Instructor</option>
          {instructors.map(i=> <option key={i._id} value={i._id}>{i.name} ({i.email})</option>)}
        </select><br/>
        <button type="submit">Create</button>
      </form>
    </div>
  );
}
