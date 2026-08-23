import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { Link } from 'react-router-dom';
import { MapPin, AlertCircle } from 'lucide-react';

export default function MyComplain() {
  const [myComplaints, setMyComplaints] = useState([]);

  const getStoredComplaints = () => {
    const data = localStorage.getItem('complaints');
    return data ? JSON.parse(data) : [];
  };

  const loadMyComplaints = () => {
    const all = getStoredComplaints();
    const currentUser = localStorage.getItem('currentUser') || '';
    if (currentUser) {
      setMyComplaints(all.filter((c) => c.username?.toLowerCase() === currentUser.toLowerCase()));
    }
  };

  useEffect(() => {
    loadMyComplaints();
  }, []);

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      username: '',
      location: '',
      phone: '',
      complaint: '',
    },
    validate: (values) => {
      const errors = {};
      const existing = getStoredComplaints();
      const existingUsernames = existing.map((c) => c.username?.toLowerCase());

      if (!values.firstName.trim()) errors.firstName = 'First name is required';
      if (!values.lastName.trim()) errors.lastName = 'Last name is required';
      if (!values.location.trim()) errors.location = 'Location is required';

      if (!values.username.trim()) {
        errors.username = 'Username is required';
      } else if (existingUsernames.includes(values.username.toLowerCase().trim())) {
        errors.username = 'Username already exists';
      }

      if (!values.phone.trim()) {
        errors.phone = 'Phone number is required';
      } else if (!/^\d+$/.test(values.phone)) {
        errors.phone = 'Phone number must contain only digits';
      } else if (values.phone.length < 10 || values.phone.length > 15) {
        errors.phone = 'Phone number must be between 10 and 15 digits';
      }

      if (!values.complaint.trim()) {
        errors.complaint = 'Detailed complaint is required';
      } else if (values.complaint.trim().length < 20) {
        errors.complaint = 'Complaint must be at least 20 characters long';
      }

      return errors;
    },
    onSubmit: (values, { resetForm }) => {
      const existing = getStoredComplaints();
      const newEntry = { ...values, id: Date.now() };
      const updated = [...existing, newEntry];

      localStorage.setItem('complaints', JSON.stringify(updated));
      localStorage.setItem('currentUser', values.username);

      alert('Complaint submitted successfully!');
      resetForm();
      loadMyComplaints();
    },
  });

  const handleSubmitWithScroll = (e) => {
    e.preventDefault();
    formik.handleSubmit(e);
    
    setTimeout(() => {
      const firstErrorKey = Object.keys(formik.errors)[0];
      if (firstErrorKey) {
        const errorElement = document.getElementById(firstErrorKey);
        if (errorElement) {
          errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          errorElement.focus();
        }
      }
    }, 100);
  };

  const isInvalid = (field) => formik.touched[field] && formik.errors[field];

  return (
    <div className="w-full min-h-screen bg-[#0d1520] text-[#D5B893] pb-16">
      {/* Sticky Header Navbar */}
      <header className="sticky top-0 z-50 bg-[#121e2d]/95 backdrop-blur-md border-b border-[#25344F] px-4 sm:px-8 py-3 sm:py-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-1 h-5 sm:h-6 bg-[#632024] shrink-0" />
            <h1 className="font-serif-heading text-lg sm:text-2xl font-semibold text-[#D5B893] tracking-wide leading-tight">
              Public Complaint Portal
            </h1>
          </div>
          <Link
            to="/others"
            className="w-full sm:w-auto text-center border border-[#617891]/40 text-[#D5B893] hover:border-[#D5B893] hover:bg-[#25344F]/60 px-3.5 py-1.5 sm:py-2 rounded text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-200 shadow-sm shrink-0"
          >
            View Others' Complaints →
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-3 sm:px-8 pt-6 sm:pt-8 space-y-8">
        <div className="text-center py-2 border-b border-[#25344F]">
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#617891]">Submit a Record</span>
        </div>

        {/* Form Box */}
        <div className="bg-[#121e2d] border border-[#25344F] rounded-lg p-4 sm:p-10 shadow-2xl">
          <h2 className="font-serif-heading text-xl sm:text-3xl text-[#D5B893] mb-6 sm:mb-8 font-semibold">
            Submit a Complaint
          </h2>

          <form onSubmit={handleSubmitWithScroll} className="space-y-5 sm:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {/* First Name */}
              <div>
                <label className="block text-[11px] sm:text-xs uppercase tracking-wider font-medium text-[#617891] mb-1.5 sm:mb-2">
                  First Name <span className="text-[#632024]">*</span>
                </label>
                <input
                  id="firstName"
                  type="text"
                  className={`w-full bg-[#182739] text-[#D5B893] border ${
                    isInvalid('firstName') ? 'border-red-500 ring-1 ring-red-500' : 'border-[#25344F] focus:border-[#D5B893]'
                  } rounded p-2.5 sm:p-3 text-xs sm:text-sm outline-none transition-all`}
                  {...formik.getFieldProps('firstName')}
                />
                {isInvalid('firstName') && (
                  <p className="text-red-400 text-[11px] sm:text-xs mt-1.5 flex items-center gap-1">
                    <AlertCircle size={13} /> {formik.errors.firstName}
                  </p>
                )}
              </div>

              {/* Last Name */}
              <div>
                <label className="block text-[11px] sm:text-xs uppercase tracking-wider font-medium text-[#617891] mb-1.5 sm:mb-2">
                  Last Name <span className="text-[#632024]">*</span>
                </label>
                <input
                  id="lastName"
                  type="text"
                  className={`w-full bg-[#182739] text-[#D5B893] border ${
                    isInvalid('lastName') ? 'border-red-500 ring-1 ring-red-500' : 'border-[#25344F] focus:border-[#D5B893]'
                  } rounded p-2.5 sm:p-3 text-xs sm:text-sm outline-none transition-all`}
                  {...formik.getFieldProps('lastName')}
                />
                {isInvalid('lastName') && (
                  <p className="text-red-400 text-[11px] sm:text-xs mt-1.5 flex items-center gap-1">
                    <AlertCircle size={13} /> {formik.errors.lastName}
                  </p>
                )}
              </div>
            </div>

            {/* Username */}
            <div>
              <label className="block text-[11px] sm:text-xs uppercase tracking-wider font-medium text-[#617891] mb-1.5 sm:mb-2">
                Username (Must be unique) <span className="text-[#632024]">*</span>
              </label>
              <input
                id="username"
                type="text"
                className={`w-full bg-[#182739] text-[#D5B893] border ${
                  isInvalid('username') ? 'border-red-500 ring-1 ring-red-500' : 'border-[#25344F] focus:border-[#D5B893]'
                } rounded p-2.5 sm:p-3 text-xs sm:text-sm outline-none transition-all`}
                {...formik.getFieldProps('username')}
              />
              {isInvalid('username') && (
                <p className="text-red-400 text-[11px] sm:text-xs mt-1.5 flex items-center gap-1">
                  <AlertCircle size={13} /> {formik.errors.username}
                </p>
              )}
            </div>

            {/* Location */}
            <div>
              <label className="block text-[11px] sm:text-xs uppercase tracking-wider font-medium text-[#617891] mb-1.5 sm:mb-2">
                Location <span className="text-[#632024]">*</span>
              </label>
              <input
                id="location"
                type="text"
                className={`w-full bg-[#182739] text-[#D5B893] border ${
                  isInvalid('location') ? 'border-red-500 ring-1 ring-red-500' : 'border-[#25344F] focus:border-[#D5B893]'
                } rounded p-2.5 sm:p-3 text-xs sm:text-sm outline-none transition-all`}
                {...formik.getFieldProps('location')}
              />
              {isInvalid('location') && (
                <p className="text-red-400 text-[11px] sm:text-xs mt-1.5 flex items-center gap-1">
                  <AlertCircle size={13} /> {formik.errors.location}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-[11px] sm:text-xs uppercase tracking-wider font-medium text-[#617891] mb-1.5 sm:mb-2">
                Phone Number <span className="text-[#632024]">*</span>
              </label>
              <input
                id="phone"
                type="text"
                className={`w-full bg-[#182739] text-[#D5B893] border ${
                  isInvalid('phone') ? 'border-red-500 ring-1 ring-red-500' : 'border-[#25344F] focus:border-[#D5B893]'
                } rounded p-2.5 sm:p-3 text-xs sm:text-sm outline-none transition-all`}
                {...formik.getFieldProps('phone')}
              />
              {isInvalid('phone') && (
                <p className="text-red-400 text-[11px] sm:text-xs mt-1.5 flex items-center gap-1">
                  <AlertCircle size={13} /> {formik.errors.phone}
                </p>
              )}
            </div>

            {/* Detailed Complaint */}
            <div>
              <label className="block text-[11px] sm:text-xs uppercase tracking-wider font-medium text-[#617891] mb-1.5 sm:mb-2">
                Detailed Complaint <span className="text-[#632024]">*</span>
              </label>
              <textarea
                id="complaint"
                rows="4"
                className={`w-full bg-[#182739] text-[#D5B893] border ${
                  isInvalid('complaint') ? 'border-red-500 ring-1 ring-red-500' : 'border-[#25344F] focus:border-[#D5B893]'
                } rounded p-2.5 sm:p-3 text-xs sm:text-sm outline-none transition-all resize-y`}
                {...formik.getFieldProps('complaint')}
              />
              {isInvalid('complaint') && (
                <p className="text-red-400 text-[11px] sm:text-xs mt-1.5 flex items-center gap-1">
                  <AlertCircle size={13} /> {formik.errors.complaint}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-[#25344F] hover:bg-[#2e3f60] text-[#D5B893] border border-[#617891]/30 font-semibold py-3 sm:py-3.5 rounded text-[11px] sm:text-xs uppercase tracking-widest transition-all cursor-pointer shadow-md mt-2 hover:border-[#D5B893]"
            >
              Save Complaint
            </button>
          </form>
        </div>

        {/* My Records List */}
        <div className="bg-[#121e2d] border border-[#25344F] rounded-lg p-4 sm:p-8">
          <h2 className="font-serif-heading text-lg sm:text-xl text-[#D5B893] mb-4 pb-3 border-b border-[#25344F]">
            My Submitted Complaints
          </h2>
          {myComplaints.length === 0 ? (
            <p className="text-[#617891] text-xs sm:text-sm italic">No complaints submitted in this active session.</p>
          ) : (
            <div className="space-y-4">
              {myComplaints.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#182739] border border-[#25344F] hover:border-[#D5B893]/60 hover:bg-[#203147] transition-all duration-200 p-3.5 sm:p-5 rounded space-y-2 cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-0.5"
                >
                  <div className="flex justify-between items-center text-[11px] sm:text-xs">
                    <span className="text-[#D5B893] font-mono font-medium">@{item.username}</span>
                    <span className="flex items-center gap-1 text-[#617891] bg-[#121e2d] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded border border-[#25344F]">
                      <MapPin size={11} className="text-[#D5B893]" />
                      {item.location}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#e8d4b8] leading-relaxed break-words">{item.complaint}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}