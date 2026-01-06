// src/pages/Profile.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:5000/api/auth/me', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        setError('Failed to load profile');
      }
    };
    fetchProfile();
  }, []);

  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!user) return <div>Loading...</div>;

  return (
    <div className="container mt-5">
      <h2>My Profile</h2>
      <div className="card p-3" style={{ maxWidth: 400 }}>
        <h4>{user.name}</h4>
        <p><strong>Email:</strong> {user.email}</p>
        {/* future: edit profile button */}
      </div>
    </div>
  );
};

export default Profile;
