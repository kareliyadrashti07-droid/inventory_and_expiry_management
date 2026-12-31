
import React, { useState } from 'react';
import { User, Mail, Phone, Save, ShieldCheck } from 'lucide-react';

const Profile = () => {
  const [profile, setProfile] = useState({
    name: 'Rahul Patel',
    email: 'rahul@gmail.com',
    phone: '9876543210',
    role: 'Staff',
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log('Updated Profile:', profile);

    alert('Profile updated successfully! (Demo only)');
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">My Profile</h1>
      <p className="text-gray-500 mb-6">
        View and update your personal information
      </p>

      <div className="bg-white rounded-xl shadow-sm p-6 max-w-3xl">
        <div className="flex items-center gap-4 border-b pb-6 mb-6">
          <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
            <User size={32} className="text-blue-600" />
          </div>

          <div>
            <h2 className="text-xl font-bold">{profile.name}</h2>
            <p className="text-gray-500">{profile.role}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-medium mb-2">
              Full Name
            </label>

            <div className="relative">
              <User size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                className="w-full border rounded-lg pl-10 pr-4 py-2"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-2">
              Email Address
            </label>

            <div className="relative">
              <Mail size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                className="w-full border rounded-lg pl-10 pr-4 py-2"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-2">
              Phone Number
            </label>

            <div className="relative">
              <Phone size={18} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                maxLength="10"
                className="w-full border rounded-lg pl-10 pr-4 py-2"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-2">
              Role
            </label>

            <div className="relative">
              <ShieldCheck
                size={18}
                className="absolute left-3 top-3 text-gray-400"
              />
              <input
                type="text"
                value={profile.role}
                readOnly
                className="w-full border rounded-lg pl-10 pr-4 py-2 bg-gray-100"
              />
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Your role can only be changed by an Admin.
            </p>
          </div>

          <button
            type="submit"
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
          >
            <Save size={18} />
            Update Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
