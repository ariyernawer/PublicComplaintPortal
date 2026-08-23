import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';

export default function OtherComplain() {
  const [othersComplaints, setOthersComplaints] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem('complaints');
    if (data) {
      const all = JSON.parse(data);
      const currentUser = localStorage.getItem('currentUser') || '';
      
      const filtered = currentUser 
        ? all.filter((c) => c.username?.toLowerCase() !== currentUser.toLowerCase())
        : all;
        
      setOthersComplaints(filtered);
    }
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#0d1520] text-[#D5B893] pb-16">
      {/* Sticky Header Navbar */}
      <header className="sticky top-0 z-50 bg-[#121e2d]/95 backdrop-blur-md border-b border-[#25344F] px-4 sm:px-8 py-3 sm:py-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-1 h-5 sm:h-6 bg-[#632024] shrink-0" />
            <h1 className="font-serif-heading text-lg sm:text-2xl font-semibold text-[#D5B893] tracking-wide leading-tight">
              Others' Complaints
            </h1>
          </div>
          <Link
            to="/"
            className="w-full sm:w-auto text-center border border-[#617891]/40 text-[#D5B893] hover:border-[#D5B893] hover:bg-[#25344F]/60 px-3.5 py-1.5 sm:py-2 rounded text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-200 shadow-sm shrink-0"
          >
            ← Back to My Portal & Form
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-3 sm:px-8 pt-6 sm:pt-8 space-y-6">
        <div className="text-center py-2 border-b border-[#25344F]">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#617891]">
            {othersComplaints.length} Records Filed
          </span>
        </div>

        <div className="bg-[#121e2d] border border-[#25344F] rounded-lg p-3.5 sm:p-8">
          {othersComplaints.length === 0 ? (
            <p className="text-[#617891] text-center py-8 text-xs sm:text-sm italic">
              No complaints from other users found in localStorage.
            </p>
          ) : (
            <div className="space-y-4">
              {othersComplaints.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#182739] border border-[#25344F] hover:border-[#D5B893]/60 hover:bg-[#203147] transition-all duration-200 p-3.5 sm:p-5 rounded space-y-3 cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-0.5"
                >
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2">
                    <div className="min-w-0">
                      <h3 className="font-serif-heading text-sm sm:text-base text-[#D5B893] font-medium leading-snug break-words">
                        {item.firstName} {item.lastName}{' '}
                        <span className="text-[11px] sm:text-xs font-mono text-[#617891] block sm:inline">@{item.username}</span>
                      </h3>
                      
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] sm:text-xs text-[#617891] mt-1.5">
                        <span className="flex items-center gap-1 min-w-0">
                          <MapPin size={12} className="text-[#D5B893] shrink-0" />
                          <span className="truncate">{item.location}</span>
                        </span>
                        <span className="flex items-center gap-1 shrink-0">
                          <Phone size={12} className="text-[#D5B893] shrink-0" />
                          <span>{item.phone}</span>
                        </span>
                      </div>
                    </div>

                    <span className="self-start text-[10px] sm:text-xs bg-[#121e2d] border border-[#25344F] text-[#D5B893] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded shrink-0">
                      {item.location}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#e8d4b8] bg-[#0d1520]/60 p-2.5 sm:p-3 rounded border border-[#25344F]/50 leading-relaxed break-words">
                    {item.complaint}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}