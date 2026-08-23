import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function OthersComplaints() {
  const [othersComplaints, setOthersComplaints] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem('complaints');
    if (data) {
      const all = JSON.parse(data);
      const currentUser = localStorage.getItem('currentUser') || '';
      // Exclude current user's complaints
      const filtered = all.filter((c) => c.username.toLowerCase() !== currentUser.toLowerCase());
      setOthersComplaints(filtered);
    }
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border">
        <h1 className="text-xl font-bold text-gray-800">Others' Complaints</h1>
        <Link to="/" className="text-blue-600 hover:underline text-sm font-medium">
          ← Back to My Portal & Form
        </Link>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border text-gray-800">
        {othersComplaints.length === 0 ? (
          <p className="text-gray-500 text-center py-4">No complaints from other users found in localStorage.</p>
        ) : (
          <div className="space-y-4">
            {othersComplaints.map((item) => (
              <div key={item.id} className="border p-4 rounded shadow-sm bg-gray-50">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-semibold text-base text-gray-900">
                      {item.firstName} {item.lastName}
                    </h3>
                    <span className="text-xs text-blue-600 font-mono">@{item.username}</span>
                  </div>
                  <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">{item.location}</span>
                </div>
                <p className="text-xs text-gray-500 mb-2">Contact: {item.phone}</p>
                <p className="text-gray-700 text-sm bg-white p-3 rounded border border-gray-200">{item.complaint}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}