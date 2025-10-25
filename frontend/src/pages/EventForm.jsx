import React, { useState } from 'react';
import api from '../api/axiosConfig';
import { useNavigate } from 'react-router-dom';

export default function EventForm(){
  const [form, setForm] = useState({ title:'', description:'', date:'' });
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/events', form);
      nav('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create');
    }
  };

  return (
    <div className="container-max py-10">
      <div className="bg-white shadow rounded-lg p-6 max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Create Event</h2>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input required value={form.title} onChange={e=>setForm({...form, title:e.target.value})}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-teal-400" placeholder="Event title" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea value={form.description} onChange={e=>setForm({...form, description:e.target.value})}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-teal-400" rows="4" placeholder="Details" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Date & time</label>
            <input required type="datetime-local" value={form.date} onChange={e=>setForm({...form, date:e.target.value})}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:ring-2 focus:ring-teal-400" />
          </div>

          <div className="flex gap-3">
            <button type="submit" className="py-2 px-4 bg-teal-500 hover:bg-teal-600 text-white rounded-md">Create</button>
            <button type="button" onClick={() => nav('/dashboard')} className="py-2 px-4 border rounded-md">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
