import React, { useState, useContext } from 'react';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name:'', email:'', password:'' });
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/register', form);
      login(data);
      nav('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-semibold mb-4 text-gray-800">Create an account</h1>
        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Name</span>
            <input required value={form.name} onChange={e=>setForm({...form, name:e.target.value})}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-teal-400 focus:border-transparent" placeholder="Your name" />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Email</span>
            <input required type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-teal-400 focus:border-transparent" placeholder="you@example.com" />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-gray-700">Password</span>
            <input required type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-teal-400 focus:border-transparent" placeholder="Choose a strong password" />
          </label>

          <button type="submit" className="w-full py-2 px-4 bg-teal-500 hover:bg-teal-600 text-white rounded-md font-medium">
            Register
          </button>

          <p className="text-sm text-center text-gray-600">
            Already have an account? <Link to="/login" className="text-teal-600 hover:underline">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
