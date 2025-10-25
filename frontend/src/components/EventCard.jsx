import React from 'react';

export default function EventCard({ ev, onToggle, onDelete }) {
  return (
    <div className="bg-white p-4 rounded-md shadow-sm flex items-start justify-between">
      <div>
        <h3 className="text-lg font-medium">{ev.title}</h3>
        <p className="text-xs text-gray-600">{new Date(ev.date).toLocaleString()}</p>
        {ev.description && <p className="mt-2 text-sm">{ev.description}</p>}
      </div>

      <div className="flex flex-col items-end gap-2">
        <span className={`px-2 py-1 rounded text-sm ${ev.status === 'upcoming' ? 'bg-teal-100 text-teal-700' : 'bg-gray-100 text-gray-700'}`}>
          {ev.status}
        </span>
        <div className="flex gap-2">
          <button onClick={() => onToggle(ev._id)} className="text-sm py-1 px-2 border rounded">Toggle</button>
          <button onClick={() => onDelete(ev._id)} className="text-sm py-1 px-2 border rounded text-red-600">Delete</button>
        </div>
      </div>
    </div>
  );
}
