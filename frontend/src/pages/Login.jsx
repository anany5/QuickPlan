import React, { useState, useContext } from 'react';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Login(){
  const [form, setForm] = useState({ email:'', password:'' });
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      nav('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-semibold mb-4">Welcome back</h1>
        <form onSubmit={submit} className="space-y-4">
          <label className="block">
            <span className="text-sm text-gray-700">Email</span>
            <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} type="email"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-teal-400"/>
          </label>
          <label className="block">
            <span className="text-sm text-gray-700">Password</span>
            <input value={form.password} onChange={e=>setForm({...form,password:e.target.value})} type="password"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-teal-400"/>
          </label>
          <button type="submit" className="w-full py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-md">Login</button>
          <p className="text-sm text-center text-gray-600">
            New? <Link to="/register" className="text-teal-600 hover:underline">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
