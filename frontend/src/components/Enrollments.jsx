import { useEffect, useState } from 'react';
import api from '../api';

export default function Enrollments(){
  const [data,setData]=useState([]);
  useEffect(()=>{ api.get('/enrollments').then(r=>setData(r.data)).catch(console.error); },[]);
  return (
    <div>
      <h2>Enrollments</h2>
      <ul>
        {data.map(e=>(
          <li key={e._id}>{e.student?.name} enrolled in {e.course?.title}</li>
        ))}
      </ul>
    </div>
  );
}
