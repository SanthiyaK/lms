import { useEffect, useState } from 'react';
import api from '../api';

export default function Courses(){
  const [courses,setCourses]=useState([]);

  useEffect(()=>{
    api.get('/courses')
       .then(r=>setCourses(r.data))
       .catch(console.error);
  },[]);

  return (
    <div>
      <h2>Courses</h2>
      <ul>
        {courses.map(c=>(
          <li key={c._id} style={{marginBottom:8}}>
            <b>{c.title}</b> — {c.description} <br/>
            Instructor: {c.instructor?.name || '—'}
          </li>
        ))}
      </ul>
    </div>
  );
}
