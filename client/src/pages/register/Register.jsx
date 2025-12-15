import React from 'react'
import './Register.css' 
import { toast } from 'react-toastify';
import api from '../../api/axios'
import { useNavigate } from 'react-router-dom';

function Register() {
    const [data, setData] = React.useState({
        name: '',
        email: '',
        password: '',
        image: null
    });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, email, password, image } = data;
        if (!name || !email || !password || !image) {
            alert('Please fill in all fields');
            return;
        }
        try {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('email', email);
            formData.append('password', password);
            formData.append('image', image);
            const res = await api.post('/auth/register', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success('Registration Successful! Please login.');
            navigate('/login');
        } catch (err) {
            toast.error(err?.response?.data?.message || "Registration failed");
            console.error("Registration error:", err);
            return;
        }
    }

    return (
        <div className="RegisterForm">
            <h1>Register Here</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Name:</label>
                    <input
                        type='text'
                        id='text'
                        required
                        value={data.name}
                        onChange={e => setData({ ...data, name: e.target.value })}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input
                        type='email'
                        id='email'
                        required
                        value={data.email}
                        onChange={e => setData({ ...data, email: e.target.value })}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password">Password:</label>
                    <input
                        type='password'
                        id='password'
                        required
                        value={data.password}
                        onChange={e => setData({ ...data, password: e.target.value })}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="image">Image:</label>
                    <input
                        type='file'
                        id='image'
                        accept='image/*'
                        required
                        onChange={e => setData({ ...data, image: e.target.files[0] })}
                    />
                </div>

                <button type='submit'>Register</button>
            </form>
        </div>
    )
}

export default Register