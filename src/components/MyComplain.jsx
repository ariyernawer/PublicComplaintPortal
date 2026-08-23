import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { Link } from 'react-router-dom';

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
      setMyComplaints(all.filter((c) => c.username.toLowerCase() === currentUser.toLowerCase()));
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
      const existingUsernames = existing.map((c) => c.username.toLowerCase());

      if (!values.firstName.trim()) errors.firstName = 'First name is required';
      if (!values.lastName.trim()) errors.lastName = 'Last name is required';
      if (!values.location.trim()) errors.location = 'Location is required';

      if (!values.username.trim()) {
        errors.username = 'Username is required';
      } else if (existingUsernames.includes(values.username.toLowerCase().trim())) {
        errors.username = 'Username already exists in localStorage';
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

      alert('Complaint saved successfully!');
      resetForm();
      loadMyComplaints();
    },
  });

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-6 rounded-lg shadow-sm border border-gray-200 gap-4">
        <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Public Complaint Portal</h1>
        <Link to="/others" className="bg-blue-600 text-white px-5 py-2.5 rounded-md hover:bg-blue-700 transition text-sm font-semibold shadow-sm">
          View Others' Complaints →
        </Link>
      </div>

      {/* Form Section */}
      <div className="bg-white p-6 sm:p-8 rounded-lg shadow-sm border border-gray-200 text-gray-900">
        <h2 className="text-xl font-bold mb-6 border-b pb-3 text-gray-900">Submit a Complaint</h2>
        <form onSubmit={formik.handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700">First Name</label>
              <input
                type="text"
                className="w-full border border-gray-300 p-2.5 rounded-md mt-1 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                {...formik.getFieldProps('firstName')}
              />
              {formik.touched.firstName && formik.errors.firstName && (
                <p className="text-red-600 text-xs mt-1">{formik.errors.firstName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700">Last Name</label>
              <input
                type="text"
                className="w-full border border-gray-300 p-2.5 rounded-md mt-1 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                {...formik.getFieldProps('lastName')}
              />
              {formik.touched.lastName && formik.errors.lastName && (
                <p className="text-red-600 text-xs mt-1">{formik.errors.lastName}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">Username (Must be unique)</label>
            <input
              type="text"
              className="w-full border border-gray-300 p-2.5 rounded-md mt-1 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
              {...formik.getFieldProps('username')}
            />
            {formik.touched.username && formik.errors.username && (
              <p className="text-red-600 text-xs mt-1">{formik.errors.username}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">Location</label>
            <input
              type="text"
              className="w-full border border-gray-300 p-2.5 rounded-md mt-1 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
              {...formik.getFieldProps('location')}
            />
            {formik.touched.location && formik.errors.location && (
              <p className="text-red-600 text-xs mt-1">{formik.errors.location}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">Phone Number</label>
            <input
              type="text"
              className="w-full border border-gray-300 p-2.5 rounded-md mt-1 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
              {...formik.getFieldProps('phone')}
            />
            {formik.touched.phone && formik.errors.phone && (
              <p className="text-red-600 text-xs mt-1">{formik.errors.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700">Detailed Complaint</label>
            <textarea
              rows="4"
              className="w-full border border-gray-300 p-2.5 rounded-md mt-1 text-gray-900 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
              {...formik.getFieldProps('complaint')}
            />
            {formik.touched.complaint && formik.errors.complaint && (
              <p className="text-red-600 text-xs mt-1">{formik.errors.complaint}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition cursor-pointer shadow-sm"
          >
            Save Complaint
          </button>
        </form>
      </div>

      {/* List Section */}
      <div className="bg-white p-6 sm:p-8 rounded-lg shadow-sm border border-gray-200 text-gray-900">
        <h2 className="text-xl font-bold mb-4 border-b pb-3 text-gray-900">My Submitted Complaints</h2>
        {myComplaints.length === 0 ? (
          <p className="text-gray-500 text-sm">You haven't submitted any complaints under this active session.</p>
        ) : (
          <div className="space-y-4">
            {myComplaints.map((item) => (
              <div key={item.id} className="border border-gray-200 p-4 rounded-md bg-gray-50">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-blue-600 text-sm">@{item.username}</span>
                  <span className="text-xs font-medium bg-gray-200 text-gray-800 px-2.5 py-1 rounded-full">{item.location}</span>
                </div>
                <p className="text-gray-800 text-sm mt-1 leading-relaxed">{item.complaint}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}