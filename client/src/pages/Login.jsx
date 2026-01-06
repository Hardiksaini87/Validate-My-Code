import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', formData);
            localStorage.setItem('token', res.data.token);
            navigate('/pen');
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed');
        }
    };

    return (
        <div className="container mt-5">
            <h2>Login</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
                <input className="form-control mb-3"  name="email" type="email" placeholder="Email" onChange={handleChange} style={{width:300}} />
                <input className="form-control mb-3" name="password" type="password" placeholder="Password" onChange={handleChange} style={{width:300}} />
                <button className="btn btn-success" type="submit">Login</button>
                <p>Don't have an account? <a href="/Signup">Signup here</a></p>
            </form>
        </div>
    );
};

export default Login;
