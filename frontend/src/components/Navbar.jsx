import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white shadow-sm">
      <div className="container-max mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold text-teal-600">
          QuickPlan
        </Link>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-gray-700 hidden sm:inline">Hi, {user.name}</span>
              <Link to="/create" className="py-1 px-3 bg-teal-500 text-white rounded-md text-sm">New Event</Link>
              <button onClick={logout} className="py-1 px-3 border rounded-md text-sm">Logout</button>
            </>
          ) : (
            <>

              <Link to='/login' className="px-3 py-1 text-sm">Login</Link>
              <Link to='/register' className="py-1 bg-teal-500 rounded-md px-3 text-sm">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
