import React from 'react'
import './Login.css'
import { toast } from 'react-toastify'
import api from '../../api/axios'
import { useNavigate } from 'react-router-dom'

function Login() {
    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!email || !password) {
            toast.error('Please fill in all fields');
            return;
        }
        try {
            const res = await api.post('/auth/login', { email, password })
            const token = res?.data?.user?.accessToken || res?.data?.accessToken || res?.data?.token;
            if (token) {
                localStorage.setItem('token', token)
                window.dispatchEvent(new Event('storage'));
                api.defaults.headers.common.Authorization = `Bearer ${token}`;
                toast.success('Login Successful!')
                navigate('/users');
            } else {
                toast.error('Login Failed! Please try again.')
            }
        } catch (err) {
            console.error("Login error:", err);
            toast.error(err?.response?.data?.message || "Login failed");
        }
    }

    return (
        <div className="LoginForm">
            <h1>Login Here</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type='submit'>Login</button>
            </form>
        </div>
    )
}

export default Login