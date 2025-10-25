import React, { useContext, useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';

export default function Dashboard(){
  const { user, logout } = useContext(AuthContext);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/events');
        setEvents(data);
      } catch (err) {
        console.error(err);
        if (err.response?.status === 401) logout();
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);

  const toggleStatus = async (id) => {
    const ev = events.find(e => e._id === id);
    await api.put(`/events/${id}`, { status: ev.status === 'upcoming' ? 'completed' : 'upcoming' });
    setEvents(events.map(e => e._id === id ? { ...e, status: e.status === 'upcoming' ? 'completed' : 'upcoming' } : e));
  };

  const remove = async (id) => {
    if (!confirm('Delete event?')) return;
    await api.delete(`/events/${id}`);
    setEvents(events.filter(e => e._1 !== id && e._id !== id));
  };

  return (
    <div className="container-max py-10">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Your events</h1>
        <div className="flex items-center gap-3">
          <Link to="/create" className="py-2 px-3 bg-teal-500 text-white rounded-md">+ New Event</Link>
          <button onClick={logout} className="py-2 px-3 border rounded-md">Logout</button>
        </div>
      </header>

      {loading ? (
        <div className="text-center text-gray-600">Loading...</div>
      ) : (
        <div className="grid gap-4">
          {events.length === 0 && <div className="text-center text-gray-600">No events yet. Create your first event!</div>}
          {events.map(ev => (
            <EventCard key={ev._id} ev={ev} onToggle={toggleStatus} onDelete={remove} />
          ))}
        </div>
      )}
    </div>
  );
}
