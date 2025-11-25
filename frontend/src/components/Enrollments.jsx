import { useEffect, useState } from 'react';
import api from '../api';

export default function Enrollments(){
  const [data, setData] = useState([]);
  const [courses, setCourses] = useState([]);
  const [editId, setEditId] = useState(null);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [user, setUser] = useState(null);
  const [showEnrollForm, setShowEnrollForm] = useState(false);
  const [newEnrollment, setNewEnrollment] = useState({ course: "" });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const userObj = JSON.parse(userData);
      setUser(userObj);
    }

    loadEnrollments();
    loadCourses();
  }, []);

  const loadEnrollments = async () => {
    try {
      let endpoint = '/enrollments';
      
      // STUDENTS should use '/enrollments/my-enrollments'
      if (user?.role === 'student') {
        endpoint = '/enrollments/my-enrollments';
      }
      
      console.log('Loading enrollments from:', endpoint, 'for user role:', user?.role);
      const response = await api.get(endpoint);
      setData(response.data);
    } catch (err) {
      console.error('Error loading enrollments:', err);
      alert('Failed to load enrollments: ' + (err.response?.data?.message || 'Access denied'));
    }
  };

  const loadCourses = async () => {
    try {
      const response = await api.get('/courses');
      setCourses(response.data);
    } catch (err) {
      console.error('Error loading courses:', err);
      alert('Failed to load courses');
    }
  };

  const enrollInCourse = async (e) => {
    e.preventDefault();
    if (!newEnrollment.course) {
      alert('Please select a course');
      return;
    }

    try {
      await api.post('/enrollments', { course: newEnrollment.course });
      alert('Enrolled successfully!');
      setShowEnrollForm(false);
      setNewEnrollment({ course: "" });
      loadEnrollments(); // Reload the list
    } catch (err) {
      alert(err.response?.data?.message || 'Enrollment failed');
    }
  };

  const withdraw = async (id) => {
    if (!window.confirm('Are you sure you want to withdraw from this course?')) {
      return;
    }
    
    try {
      await api.delete(`/enrollments/${id}`);
      alert('Withdrawn successfully');
      loadEnrollments(); // Reload the list
    } catch (err) {
      alert(err.response?.data?.message || 'Withdrawal failed');
    }
  };

  const startEdit = (enrollment) => {
    setEditId(enrollment._id);
    setSelectedCourse(enrollment.course._id);
  };

  const submitEdit = async (id) => {
    if (!selectedCourse) {
      alert('Please select a course');
      return;
    }

    try {
      await api.patch(`/enrollments/${id}`, { course: selectedCourse });
      alert('Enrollment updated successfully');
      setEditId(null);
      setSelectedCourse("");
      loadEnrollments(); // Reload the list
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setSelectedCourse("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Enrollments</h2>

      {/* Enrollment form for students */}
      {user?.role === 'student' && (
        <div style={{ marginBottom: 20, padding: 15, border: '1px solid #ddd', borderRadius: 5 }}>
          <button 
            onClick={() => setShowEnrollForm(!showEnrollForm)}
            style={{ 
              padding: '10px 15px', 
              background: showEnrollForm ? '#6c757d' : '#007bff', 
              color: 'white', 
              border: 'none', 
              borderRadius: 5,
              cursor: 'pointer'
            }}
          >
            {showEnrollForm ? 'Cancel Enrollment' : 'Enroll in New Course'}
          </button>

          {showEnrollForm && (
            <form onSubmit={enrollInCourse} style={{ marginTop: 15 }}>
              <h4>Enroll in Course</h4>
              <select 
                value={newEnrollment.course} 
                onChange={e => setNewEnrollment({ course: e.target.value })}
                style={{ marginBottom: 10, padding: 8, width: '100%', maxWidth: 400 }}
                required
              >
                <option value="">Select Course</option>
                {courses.map(c => (
                  <option key={c._id} value={c._id}>
                    {c.title} - {c.instructor?.name} ({c.duration || 'N/A'} hours)
                  </option>
                ))}
              </select>
              <br />
              <button type="submit" style={{ padding: '8px 15px', background: '#28a745', color: 'white', border: 'none', borderRadius: 4 }}>
                Enroll
              </button>
            </form>
          )}
        </div>
      )}

      {/* Enrollments list */}
      <div>
        <h3>{user?.role === 'student' ? 'My Enrollments' : 'All Enrollments'}</h3>
        {data.length === 0 ? (
          <p>No enrollments found.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {data.map(e => (
              <li key={e._id} style={{ 
                marginBottom: 15, 
                padding: 15, 
                border: '1px solid #ddd', 
                borderRadius: 5,
                background: '#f9f9f9'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ flex: 1 }}>
                    <strong>{e.student?.name || user?.name}</strong> enrolled in{' '}
                    {editId === e._id ? (
                      <select 
                        value={selectedCourse} 
                        onChange={ev => setSelectedCourse(ev.target.value)}
                        style={{ margin: '0 10px', padding: 5 }}
                      >
                        <option value="">Select Course</option>
                        {courses.map(c => (
                          <option key={c._id} value={c._id}>{c.title}</option>
                        ))}
                      </select>
                    ) : (
                      <strong>"{e.course?.title}"</strong>
                    )}
                    <br />
                    <small style={{ color: '#666' }}>
                      Instructor: {e.course?.instructor?.name} | 
                      Enrolled: {new Date(e.enrolledAt).toLocaleDateString()}
                    </small>
                  </div>
                  
                  {(user?.role === 'student' || user?.role === 'admin') && (
                    <div>
                      {editId === e._id ? (
                        <>
                          <button 
                            onClick={() => submitEdit(e._id)}
                            style={{ 
                              marginLeft: 8, 
                              padding: '5px 10px', 
                              background: '#28a745', 
                              color: 'white', 
                              border: 'none', 
                              borderRadius: 3,
                              cursor: 'pointer'
                            }}
                          >
                            Save
                          </button>
                          <button 
                            onClick={cancelEdit}
                            style={{ 
                              marginLeft: 8, 
                              padding: '5px 10px', 
                              background: '#6c757d', 
                              color: 'white', 
                              border: 'none', 
                              borderRadius: 3,
                              cursor: 'pointer'
                            }}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button 
                            onClick={() => startEdit(e)}
                            style={{ 
                              marginLeft: 8, 
                              padding: '5px 10px', 
                              background: '#ffc107', 
                              color: 'black', 
                              border: 'none', 
                              borderRadius: 3,
                              cursor: 'pointer'
                            }}
                          >
                            Edit
                          </button>
                          <button 
                            onClick={() => withdraw(e._id)}
                            style={{ 
                              marginLeft: 8, 
                              padding: '5px 10px', 
                              background: '#dc3545', 
                              color: 'white', 
                              border: 'none', 
                              borderRadius: 3,
                              cursor: 'pointer'
                            }}
                          >
                            Withdraw
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}